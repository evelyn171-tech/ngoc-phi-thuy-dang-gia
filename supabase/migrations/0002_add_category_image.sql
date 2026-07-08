-- Adds a cover image for category tiles on the Home page grid.
-- Stored in the same public "products" bucket, under a "categories/" prefix.
alter table categories add column image_path text;
