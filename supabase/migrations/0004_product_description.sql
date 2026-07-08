-- Replace structured material/size/meaning columns with a single free-form
-- "description" column (Markdown), editable directly in the Table Editor.

alter table products add column description text;

-- Backfill existing rows so no data is lost.
update products
set description = concat_ws(
  E'\n\n',
  '**Chất liệu:** ' || material,
  case when size is not null then '**Kích thước:** ' || size else null end,
  meaning
);

alter table products drop column material;
alter table products drop column size;
alter table products drop column meaning;
