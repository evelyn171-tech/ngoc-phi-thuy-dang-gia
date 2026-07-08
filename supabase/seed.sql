-- Sample seed data for local/dev review.
-- Run AFTER all migrations, in Supabase Dashboard -> SQL Editor.
-- Safe to re-run on a fresh (empty) database only -- it does not upsert.

-- ---------------------------------------------------------------------------
-- categories
-- ---------------------------------------------------------------------------
insert into categories (name, slug, display_order) values
  ('Trang sức ngọc/bạc', 'trangsuc', 1),
  ('Vật phẩm phong thủy / Quà tặng', 'phongthuy', 2);

-- ---------------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------------
insert into products
  (category_id, name, slug, price, description, is_featured, display_order)
values
  (
    (select id from categories where slug = 'trangsuc'),
    'Vòng tay ngọc phỉ thúy tự nhiên',
    'vong-tay-ngoc-pho-thuy-tu-nhien',
    2800000,
    E'**Chất liệu:** Ngọc phỉ thúy tự nhiên\n\n**Kích thước:** 16-18cm\n\nMang ý nghĩa bình an, cân bằng năng lượng cho người đeo.',
    true,
    1
  ),
  (
    (select id from categories where slug = 'trangsuc'),
    'Dây chuyền mặt ngọc bích',
    'day-chuyen-mat-ngoc-bich',
    3500000,
    E'**Chất liệu:** Ngọc bích tự nhiên, dây bạc 925\n\n**Kích thước:** Mặt 2.2cm, dây 45cm\n\nBiểu tượng của sự trường tồn và may mắn trong văn hóa Á Đông.',
    true,
    2
  ),
  (
    (select id from categories where slug = 'trangsuc'),
    'Nhẫn bạc đính ngọc',
    'nhan-bac-dinh-ngoc',
    1200000,
    E'**Chất liệu:** Bạc 925, ngọc phỉ thúy\n\n**Kích thước:** Size 6-9 (điều chỉnh)\n\nMón quà nhỏ mang giá trị tinh tế, phù hợp mọi lứa tuổi.',
    true,
    3
  ),
  (
    (select id from categories where slug = 'trangsuc'),
    'Vòng cổ tay bạc trơn',
    'vong-co-tay-bac-tron',
    890000,
    E'**Chất liệu:** Bạc 925\n\n**Kích thước:** 16cm\n\nThiết kế tối giản, dễ phối cùng trang sức đá quý khác.',
    false,
    4
  ),
  (
    (select id from categories where slug = 'phongthuy'),
    'Tỳ hưu phong thủy để bàn',
    'ty-huu-phong-thuy-de-ban',
    4200000,
    E'**Chất liệu:** Ngọc bích tự nhiên\n\n**Kích thước:** Cao 8cm\n\nVật phẩm chiêu tài, trấn trạch, thường đặt tại bàn làm việc.',
    false,
    5
  ),
  (
    (select id from categories where slug = 'trangsuc'),
    'Vòng tay trang sức phối ngọc',
    'vong-tay-trang-suc-phoi-ngoc',
    2100000,
    E'**Chất liệu:** Ngọc phỉ thúy, hạt bạc\n\n**Kích thước:** 17cm\n\nKết hợp giữa nét hiện đại và giá trị truyền thống.',
    false,
    6
  ),
  (
    (select id from categories where slug = 'trangsuc'),
    'Bông tai ngọc phỉ thúy',
    'bong-tai-ngoc-pho-thuy',
    1650000,
    E'**Chất liệu:** Ngọc phỉ thúy tự nhiên, bạc 925\n\n**Kích thước:** 1.2cm\n\nThiết kế nhỏ gọn, tôn lên nét thanh lịch nhẹ nhàng.',
    false,
    7
  ),
  (
    (select id from categories where slug = 'trangsuc'),
    'Lắc tay ngọc bích khắc hoa sen',
    'lac-tay-ngoc-bich-khac-hoa-sen',
    3900000,
    E'**Chất liệu:** Ngọc bích tự nhiên\n\n**Kích thước:** 15-17cm\n\nHoa văn hoa sen tượng trưng cho sự thanh khiết, an nhiên.',
    false,
    8
  ),
  (
    (select id from categories where slug = 'trangsuc'),
    'Dây chuyền bạc mặt trơn',
    'day-chuyen-bac-mat-tron',
    1050000,
    E'**Chất liệu:** Bạc 925\n\n**Kích thước:** Dây 42cm\n\nKiểu dáng cổ điển, dễ phối trong mọi trang phục.',
    false,
    9
  ),
  (
    (select id from categories where slug = 'phongthuy'),
    'Vòng tay hồ ly phong thủy',
    'vong-tay-ho-ly-phong-thuy',
    2450000,
    E'**Chất liệu:** Ngọc phỉ thúy tự nhiên, hạt bạc\n\n**Kích thước:** 16cm\n\nBiểu tượng may mắn, chiêu tài theo quan niệm phong thủy.',
    false,
    10
  ),
  (
    (select id from categories where slug = 'phongthuy'),
    'Tượng Phật Di Lặc để bàn',
    'tuong-phat-di-lac-de-ban',
    5200000,
    E'**Chất liệu:** Ngọc bích tự nhiên\n\n**Kích thước:** Cao 10cm\n\nVật phẩm mang lại bình an, hoan hỷ cho gia chủ.',
    false,
    11
  ),
  (
    (select id from categories where slug = 'trangsuc'),
    'Vòng tay bạc đính đá phong thủy',
    'vong-tay-bac-dinh-da-phong-thuy',
    1890000,
    E'**Chất liệu:** Bạc 925, đá phong thủy\n\n**Kích thước:** 16-18cm\n\nKết hợp trang sức và ý nghĩa phong thủy trong một thiết kế.',
    false,
    12
  );

-- ---------------------------------------------------------------------------
-- settings
-- ---------------------------------------------------------------------------
insert into settings (key, value) values
  (
    'hero_quote',
    '{"text": "Mỗi viên ngọc mang trong mình một câu chuyện của tự nhiên"}'
  ),
  (
    'store_locations',
    '[
      {"label": "Cơ sở 1", "address": "Gian hàng GC Đường Tràng An, Phố cổ Hoa Lư, Ninh Bình"},
      {"label": "Cơ sở 2", "address": "Số 1A688 Nguyễn Công Trứ, Nam Hoa Lư, Ninh Bình"}
    ]'
  ),
  (
    'hotlines',
    '["0982 745 118", "0982 572 027"]'
  ),
  (
    'seo_defaults',
    '{
      "title": "Ngọc Phỉ Thúy Đặng Gia",
      "description": "Ngọc phỉ thúy, ngọc bích, bạc và vật phẩm phong thủy tự nhiên - tuyển chọn kỹ lưỡng, chế tác tinh tế.",
      "ogImage": null
    }'
  );
