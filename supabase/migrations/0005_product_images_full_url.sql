-- Simplify product_images to store a full image URL directly, instead of a
-- relative storage path that had to be reconstructed. This lets the shop
-- owner either paste the public URL copied from Supabase Storage after
-- uploading a file from their computer, or paste any external image URL.

alter table product_images rename column storage_path to image_url;

-- Backfill existing rows (previously relative paths like "test/foo.jpg")
-- into full public URLs so nothing breaks.
update product_images
set image_url = 'https://codlcbwcsxpznmidszfm.supabase.co/storage/v1/object/public/products/' || image_url
where image_url not like 'http%';
