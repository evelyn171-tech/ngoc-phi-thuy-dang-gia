-- Auto-generate products.slug from products.name whenever the name is
-- edited (including directly in the Table Editor), so the shop owner
-- never has to hand-edit the slug to keep it in sync.
-- Run this once in Supabase Dashboard -> SQL Editor -> New query -> Run.

create extension if not exists unaccent;

-- Vietnamese-aware slugify: strips accents (via unaccent), maps đ/Đ to d
-- (unaccent's dictionary does not cover it), lowercases, replaces any run
-- of non alphanumeric characters with a single hyphen, and trims hyphens
-- from both ends.
create or replace function slugify(value text)
returns text
language sql
immutable
as $$
  select trim(both '-' from
    regexp_replace(
      unaccent(lower(replace(replace(value, 'Đ', 'D'), 'đ', 'd'))),
      '[^a-z0-9]+', '-', 'g'
    )
  );
$$;

create or replace function set_product_slug()
returns trigger
language plpgsql
as $$
declare
  base_slug text;
  candidate text;
  suffix integer := 1;
begin
  -- UPDATE OF name still fires even if the new value equals the old one
  -- (e.g. re-saving the same row in Table Editor); skip regenerating then.
  if TG_OP = 'UPDATE' and NEW.name = OLD.name then
    return NEW;
  end if;

  base_slug := slugify(NEW.name);
  candidate := base_slug;

  -- products.slug is unique -- disambiguate collisions with -2, -3, ...
  while exists (
    select 1 from products
    where slug = candidate
      and id is distinct from NEW.id
  ) loop
    suffix := suffix + 1;
    candidate := base_slug || '-' || suffix;
  end loop;

  NEW.slug := candidate;
  return NEW;
end;
$$;

drop trigger if exists products_set_slug on products;

create trigger products_set_slug
  before insert or update of name on products
  for each row execute function set_product_slug();
