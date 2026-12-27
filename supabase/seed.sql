-- ==============================================================================
-- HomePlate - Seed & Development Sample Data
-- "FRESH • FLAVORFUL • ORGANIC"
-- ==============================================================================

-- 1. INSERT CATEGORIES (Authentic Homemade Food Categories)
insert into public.categories (id, name, slug, description, image_url, icon) values
  ('c1111111-1111-1111-1111-111111111111', 'Traditional Homemade Snacks', 'traditional-snacks', 'Crispy hand-rolled murukku, chakli, chekkalu, chekodilu, and savoury mixture made with cold-pressed oils', '/images/categories/traditional-snacks.jpg', 'Utensils'),
  ('c2222222-2222-2222-2222-222222222222', 'Homemade Sweets', 'homemade-sweets', 'Pure country cow ghee sunnundalu, roasted besan laddus, and festive jaggery sweets crafted by homemakers', '/images/categories/homemade-sweets.jpg', 'Cake'),
  ('c3333333-3333-3333-3333-333333333333', 'Pickles', 'pickles', 'Sun-cured Andhra avakaya, spicy tangy gongura pachadi, and heritage pickles aged with stone-ground spices', '/images/categories/homemade-pickles.jpg', 'Package'),
  ('c4444444-4444-4444-4444-444444444444', 'Podis', 'podis', 'Aromatic coarse spice podis: kandi podi, karivepaku podi, and roasted lentil blends for hot rice & ghee', '/images/categories/homemade-podis.jpg', 'Sparkles'),
  ('c5555555-5555-5555-5555-555555555555', 'Healthy Snacks', 'healthy-snacks', 'Wholesome roasted millet mixtures, high-protein lentil nibbles, and low-oil traditional snack blends', '/images/categories/healthy-snacks.jpg', 'Salad'),
  ('c6666666-6666-6666-6666-666666666666', 'Regional Specialities', 'regional-specialities', 'Authentic regional delicacies: Atreyapuram Pootharekulu, Telangana Sakinalu, and heirloom festive treats', '/images/categories/regional-specialities.jpg', 'Crown')
on conflict (slug) do nothing;

-- 2. INSERT PROFILES FOR SELLERS & ADMIN
insert into public.profiles (id, email, full_name, phone, role, avatar_url) values
  ('a0000000-0000-0000-0000-000000000001', 'admin@homeplate.app', 'HomePlate Admin', '+91 98765 00001', 'admin', '/images/homeplate-logo.png'),
  ('s0000000-0000-0000-0000-000000000001', 'lakshmi@ammamma.com', 'Lakshmi Devi', '+91 98765 11001', 'seller', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80'),
  ('s0000000-0000-0000-0000-000000000002', 'gayatri@milletkitchen.com', 'Gayatri Sharma', '+91 98765 11002', 'seller', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80'),
  ('s0000000-0000-0000-0000-000000000003', 'godavari@heritage.com', 'Godavari Heritage Team', '+91 98765 11003', 'seller', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'),
  ('u0000000-0000-0000-0000-000000000001', 'customer@homeplate.app', 'Rahul Sharma', '+91 98765 22001', 'customer', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80')
on conflict (id) do nothing;

-- 3. INSERT SELLERS
insert into public.sellers (id, user_id, kitchen_name, description, address, city, state, pincode, phone, latitude, longitude, fssai_number, rating, total_ratings, status, is_verified, banner_url, logo_url) values
  (
    '11111111-aaaa-1111-aaaa-111111111111',
    's0000000-0000-0000-0000-000000000001',
    'Ammamma''s Traditional Kitchen',
    'Homemaker Lakshmi Devi prepares heirloom Godavari-style pickles, stone-ground podis, and pure cow ghee sunnundalu passed down over 3 generations.',
    'Flat 302, Green Meadows, Madhapur',
    'Hyderabad', 'Telangana', '500081', '+91 98765 11001', 17.4483, 78.3915,
    '23621001000452', 4.9, 184, 'approved', true,
    '/images/foods/kandi-podi.jpg',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80'
  ),
  (
    '22222222-bbbb-2222-bbbb-222222222222',
    's0000000-0000-0000-0000-000000000002',
    'Gayatri''s Millet & Healthy Kitchen',
    'Certified nutritionist and passionate home cook crafting guilt-free roasted millet mixtures, organic jaggery laddus, and aromatic curry-leaf podis.',
    'Villa 12, Palm Springs, Jubilee Hills',
    'Hyderabad', 'Telangana', '500033', '+91 98765 11002', 17.4319, 78.4073,
    '23621001000891', 4.8, 128, 'approved', true,
    '/images/foods/millet-mixture.jpg',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80'
  ),
  (
    '33333333-cccc-3333-cccc-333333333333',
    's0000000-0000-0000-0000-000000000003',
    'Godavari Heritage Delicacies',
    'Authentic regional culinary treasures including paper-thin Atreyapuram Pootharekulu, crispy Murukku & Chekkalu, Telangana Sakinalu, and Gongura Nilva Pachadi.',
    'Plot 45, Srinagar Colony, Banjara Hills',
    'Hyderabad', 'Telangana', '500034', '+91 98765 11003', 17.4156, 78.4350,
    '23621001000129', 4.95, 210, 'approved', true,
    '/images/foods/chekodilu-murukulu.jpg',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
  )
on conflict (id) do nothing;

-- 4. INSERT 8 AUTHENTIC HOMEMADE FOOD PRODUCTS
insert into public.foods (
  id, seller_id, category_id, name, slug, description, price, original_price,
  is_veg, is_available, prep_time_minutes, ingredients, allergens, serving_info,
  rating, total_reviews, is_featured, image_url
) values
  (
    'f0000001-0000-0000-0000-000000000001',
    '11111111-aaaa-1111-aaaa-111111111111',
    'c3333333-3333-3333-3333-333333333333',
    'Sun-Cured Andhra Avakaya Mango Pickle',
    'andhra-avakaya-mango-pickle',
    'Handcrafted sour raw mangoes cured in cold-pressed gingelly oil, stone-ground Guntur red chili powder, mustard seeds, and sea salt.',
    249.00, 299.00, true, true, 15,
    ARRAY['Raw Mango', 'Cold-Pressed Gingelly Oil', 'Guntur Red Chili', 'Mustard Powder', 'Fenugreek', 'Garlic', 'Sea Salt'],
    ARRAY['Mustard'], 'Ceramic Jar (500g Net Weight)', 4.9, 142, true,
    '/images/foods/avakaya-pickle.jpg'
  ),
  (
    'f0000002-0000-0000-0000-000000000002',
    '11111111-aaaa-1111-aaaa-111111111111',
    'c4444444-4444-4444-4444-444444444444',
    'Grandmother Special Kandi Podi (Gunpowder)',
    'grandmothers-kandi-podi',
    'Roasted toor dal, chana dal, cumin, hing, and dried red chilies hand-pounded to perfection. Mix with hot rice and pure cow ghee.',
    180.00, 220.00, true, true, 10,
    ARRAY['Toor Dal', 'Chana Dal', 'Moong Dal', 'Dry Red Chilies', 'Cumin', 'Asafoetida (Hing)', 'Rock Salt'],
    ARRAY[]::text[], 'Kraft Pouch (250g Net Weight)', 4.95, 98, true,
    '/images/foods/kandi-podi.jpg'
  ),
  (
    'f0000003-0000-0000-0000-000000000003',
    '11111111-aaaa-1111-aaaa-111111111111',
    'c2222222-2222-2222-2222-222222222222',
    'Pure Cow Ghee Bellam Sunnundalu (Laddu)',
    'pure-cow-ghee-bellam-sunnundalu',
    'Roasted black gram (urad dal) sweetened with organic unrefined palm jaggery and bound with pure desi cow ghee.',
    299.00, 350.00, true, true, 20,
    ARRAY['Roasted Whole Urad Dal', 'Organic Bellam (Jaggery)', 'Desi Cow Ghee', 'Cardamom'],
    ARRAY['Dairy'], 'Box of 10 Laddus (400g)', 4.88, 64, true,
    '/images/foods/bellam-sunnundalu.jpg'
  ),
  (
    'f0000004-0000-0000-0000-000000000004',
    '33333333-cccc-3333-cccc-333333333333',
    'c1111111-1111-1111-1111-111111111111',
    'Traditional Crunchy Murukku & Chekodilu',
    'traditional-chekodilu-murukulu',
    'Golden spiral murukku coils and rice flour chekodilu rings kneaded with toasted cumin, ajwain, sesame seeds, and butter.',
    160.00, 190.00, true, true, 15,
    ARRAY['Rice Flour', 'Sesame Seeds', 'Ajwain', 'Cumin', 'Butter', 'Cold-Pressed Groundnut Oil'],
    ARRAY['Dairy', 'Sesame'], 'Pack (300g Net Weight)', 4.82, 73, true,
    '/images/foods/chekodilu-murukulu.jpg'
  ),
  (
    'f0000005-0000-0000-0000-000000000005',
    '22222222-bbbb-2222-bbbb-222222222222',
    'c5555555-5555-5555-5555-555555555555',
    'Multi-Millet Roasted Mixture with Curry Leaves',
    'multi-millet-roasted-mixture',
    'Lightly roasted foxtail, ragi, and jowar flakes tossed with roasted peanuts, curry leaves, crushed pepper, and turmeric.',
    199.00, 240.00, true, true, 10,
    ARRAY['Foxtail Millet Flakes', 'Ragi Flakes', 'Jowar Flakes', 'Roasted Peanuts', 'Curry Leaves', 'Turmeric'],
    ARRAY['Peanuts'], 'Pouch (350g Net Weight)', 4.9, 51, true,
    '/images/foods/millet-mixture.jpg'
  ),
  (
    'f0000006-0000-0000-0000-000000000006',
    '33333333-cccc-3333-cccc-333333333333',
    'c6666666-6666-6666-6666-666666666666',
    'Atreyapuram Bellam Dry Fruit Pootharekulu',
    'atreyapuram-bellam-pootharekulu',
    'Wafer-thin rice starch edible paper sheets stuffed with organic jaggery powder, pure melted ghee, crushed cashews, and almonds.',
    349.00, 399.00, true, true, 20,
    ARRAY['Rice Starch Paper', 'Organic Jaggery', 'Pure Cow Ghee', 'Cashews', 'Almonds', 'Cardamom'],
    ARRAY['Dairy', 'Tree Nuts'], 'Box of 10 Rolls (350g)', 5.0, 114, true,
    '/images/foods/pootharekulu.jpg'
  ),
  (
    'f0000007-0000-0000-0000-000000000007',
    '33333333-cccc-3333-cccc-333333333333',
    'c1111111-1111-1111-1111-111111111111',
    'Crispy Andhra Pappu Chekkalu (Rice Crackers)',
    'crispy-andhra-chekkalu',
    'Hand-flattened crunchy rice flour crackers studded with soaked chana dal, fresh curry leaves, ginger, green chilies, and sesame seeds.',
    165.00, 195.00, true, true, 15,
    ARRAY['Rice Flour', 'Chana Dal', 'Sesame Seeds', 'Fresh Curry Leaves', 'Green Chili', 'Cumin'],
    ARRAY['Dairy', 'Sesame'], 'Pack (300g Net Weight)', 4.86, 82, true,
    '/images/foods/andhra-chekkalu.jpg'
  ),
  (
    'f0000008-0000-0000-0000-000000000008',
    '22222222-bbbb-2222-bbbb-222222222222',
    'c2222222-2222-2222-2222-222222222222',
    'Homemade Pure Ghee Besan Laddu',
    'homemade-besan-laddu',
    'Slow-roasted coarse gram flour stirred in pure desi cow ghee with cardamom and raw sugar, topped with roasted almonds and pistachios.',
    279.00, 320.00, true, true, 20,
    ARRAY['Coarse Besan', 'Pure Desi Cow Ghee', 'Organic Raw Sugar', 'Cardamom', 'Almonds', 'Pistachios'],
    ARRAY['Dairy', 'Tree Nuts'], 'Box of 10 Laddus (400g)', 4.92, 91, true,
    '/images/foods/besan-laddu.jpg'
  )
on conflict (id) do nothing;

-- 5. INSERT PROMO COUPONS
insert into public.coupons (id, code, description, discount_type, discount_value, min_order_amount, max_discount_amount, is_active) values
  ('b1111111-0000-0000-0000-000000000001', 'WELCOME50', 'Flat ₹50 off on your first homemade order', 'fixed', 50.00, 200.00, 50.00, true),
  ('b2222222-0000-0000-0000-000000000002', 'HOMEPLATE10', '10% discount on orders above ₹300', 'percentage', 10.00, 300.00, 100.00, true),
  ('b3333333-0000-0000-0000-000000000003', 'FREESHIP', 'Free delivery on orders above ₹400', 'fixed', 40.00, 400.00, 40.00, true)
on conflict (code) do nothing;
