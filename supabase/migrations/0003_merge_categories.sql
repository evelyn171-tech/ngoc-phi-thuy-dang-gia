-- Collapse 4 categories down to 2, per updated scope:
-- "Trang sức ngọc/bạc" (merges trangsuc + phithuy + bac) and
-- "Vật phẩm phong thủy / Quà tặng" (unchanged).

-- Reassign every product currently under phithuy/bac into trangsuc.
update products
set category_id = (select id from categories where slug = 'trangsuc')
where category_id in (select id from categories where slug in ('phithuy', 'bac'));

-- Rename the surviving category to reflect the merge.
update categories
set name = 'Trang sức ngọc/bạc', display_order = 1
where slug = 'trangsuc';

update categories
set display_order = 2
where slug = 'phongthuy';

-- Drop the now-empty categories.
delete from categories where slug in ('phithuy', 'bac');
