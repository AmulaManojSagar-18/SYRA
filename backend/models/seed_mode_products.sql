-- SYRA E-Commerce - Mode-Specific Product Seed Data
-- Additional products with mode_tag for the "Match the Mode" feature

USE syra_db;

-- First, let's add the mode_tag column if it doesn't exist
-- Using a procedure to handle the IF NOT EXISTS logic for MySQL
-- If column already exists, this will be silently ignored

DELIMITER //
CREATE PROCEDURE add_mode_tag_column()
BEGIN
    DECLARE column_exists INT;
    
    SELECT COUNT(*) INTO column_exists 
    FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_SCHEMA = 'syra_db' 
      AND TABLE_NAME = 'products' 
      AND COLUMN_NAME = 'mode_tag';
    
    IF column_exists = 0 THEN
        ALTER TABLE products 
        ADD COLUMN mode_tag ENUM('essentials', 'luxury', 'layers', 'workmode') DEFAULT NULL;
        
        CREATE INDEX idx_products_mode_tag ON products(mode_tag);
    END IF;
END //
DELIMITER ;

CALL add_mode_tag_column();
DROP PROCEDURE add_mode_tag_column;

-- ========================================
-- ELEVATED ESSENTIALS MODE PRODUCTS
-- Basic tees, casual wear, wardrobe staples
-- ========================================

INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category, mode_tag) VALUES
(
    'Everyday Essential Tee',
    'SYRA',
    1199.00,
    1499.00,
    'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=500',
    '["https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=500"]',
    'BESTSELLER',
    'White',
    '["S", "M", "L", "XL"]',
    'The perfect everyday essential. Soft cotton blend with a relaxed fit.',
    '{"fabric": "Organic Cotton", "gsm": "180 GSM", "fit": "Regular"}',
    'essentials',
    FALSE,
    'Men',
    'Tees',
    'essentials'
),
(
    'Classic Crew Neck',
    'SYRA',
    1099.00,
    NULL,
    'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500',
    '["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500"]',
    NULL,
    'Black',
    '["S", "M", "L", "XL", "XXL"]',
    'Timeless crew neck tee. A wardrobe staple that goes with everything.',
    '{"fabric": "Premium Cotton", "gsm": "200 GSM", "fit": "Regular"}',
    'basics',
    FALSE,
    'Men',
    'Tees',
    'essentials'
),
(
    'Minimal V-Neck Tee',
    'SYRA',
    1299.00,
    NULL,
    'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500',
    '["https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500"]',
    'NEW',
    'Navy',
    '["S", "M", "L", "XL"]',
    'Clean V-neck design for a refined casual look.',
    '{"fabric": "Pima Cotton", "gsm": "190 GSM", "fit": "Slim"}',
    'basics',
    TRUE,
    'Men',
    'Tees',
    'essentials'
),
(
    'Soft Touch Essential Tee',
    'SYRA',
    1149.00,
    1399.00,
    'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=500',
    '["https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=500"]',
    NULL,
    'Heather Grey',
    '["XS", "S", "M", "L"]',
    'Ultra-soft fabric for all-day comfort. Your perfect daily essential.',
    '{"fabric": "Modal Blend", "gsm": "170 GSM", "fit": "Relaxed"}',
    'essentials',
    FALSE,
    'Women',
    'Tees',
    'essentials'
);

-- ========================================
-- QUIET LUXURY MODE PRODUCTS
-- Premium, sophisticated pieces
-- ========================================

INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category, mode_tag) VALUES
(
    'Cashmere Blend Sweater',
    'SYRA',
    5999.00,
    6999.00,
    'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500',
    '["https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500"]',
    'EXCLUSIVE',
    'Camel',
    '["S", "M", "L", "XL"]',
    'Luxurious cashmere blend sweater. Understated elegance for the discerning gentleman.',
    '{"fabric": "Cashmere Blend", "gsm": "280 GSM", "fit": "Relaxed"}',
    'luxury',
    TRUE,
    'Men',
    'Outerwear',
    'luxury'
),
(
    'Premium Merino Polo',
    'SYRA',
    3499.00,
    4299.00,
    'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500',
    '["https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500"]',
    'LIMITED',
    'Burgundy',
    '["S", "M", "L", "XL"]',
    'Refined merino wool polo. Quiet sophistication for the modern man.',
    '{"fabric": "100% Merino Wool", "gsm": "220 GSM", "fit": "Slim"}',
    'premium',
    FALSE,
    'Men',
    'Tees',
    'luxury'
),
(
    'Silk Touch Blouse',
    'SYRA',
    4299.00,
    4999.00,
    'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500',
    '["https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500"]',
    'EXCLUSIVE',
    'Cream',
    '["XS", "S", "M", "L"]',
    'Luxurious silk-blend blouse. Effortless elegance for any occasion.',
    '{"fabric": "Silk Blend", "gsm": "120 GSM", "fit": "Relaxed"}',
    'luxury',
    TRUE,
    'Women',
    'Tees',
    'luxury'
),
(
    'Tailored Wool Trousers',
    'SYRA',
    4999.00,
    5999.00,
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500',
    '["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500"]',
    'LIMITED',
    'Charcoal',
    '["S", "M", "L", "XL"]',
    'Impeccably tailored wool trousers. Quiet luxury at its finest.',
    '{"fabric": "Italian Wool", "gsm": "340 GSM", "fit": "Tailored"}',
    'premium',
    FALSE,
    'Men',
    'Bottoms',
    'luxury'
);

-- ========================================
-- SMART LAYERS MODE PRODUCTS
-- Layering pieces, jackets, outerwear
-- ========================================

INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category, mode_tag) VALUES
(
    'Lightweight Layer Jacket',
    'SYRA',
    3299.00,
    3999.00,
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500',
    '["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500"]',
    'TRENDING',
    'Olive',
    '["S", "M", "L", "XL"]',
    'The perfect layering piece. Lightweight yet functional for transitional weather.',
    '{"fabric": "Nylon Blend", "gsm": "180 GSM", "fit": "Regular"}',
    'layers',
    TRUE,
    'Men',
    'Outerwear',
    'layers'
),
(
    'Quilted Bomber Jacket',
    'SYRA',
    4499.00,
    5299.00,
    'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500',
    '["https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500"]',
    'BESTSELLER',
    'Black',
    '["S", "M", "L", "XL"]',
    'Classic bomber with quilted lining. Versatile layering for any outfit.',
    '{"fabric": "Shell: Nylon, Lining: Quilted", "insulation": "Light", "fit": "Regular"}',
    'outerwear',
    FALSE,
    'Men',
    'Outerwear',
    'layers'
),
(
    'Cropped Layer Hoodie',
    'SYRA',
    2799.00,
    NULL,
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500',
    '["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500"]',
    'NEW',
    'Moss Green',
    '["XS", "S", "M", "L"]',
    'Cropped hoodie perfect for layering. Street-smart style meets comfort.',
    '{"fabric": "French Terry", "gsm": "300 GSM", "fit": "Cropped"}',
    'layers',
    TRUE,
    'Women',
    'Hoodies',
    'layers'
),
(
    'Utility Overshirt',
    'SYRA',
    2999.00,
    3499.00,
    'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=500',
    '["https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=500"]',
    'TRENDING',
    'Brown',
    '["S", "M", "L", "XL"]',
    'Versatile overshirt that works as a jacket or shirt. Smart layering solution.',
    '{"fabric": "Cotton Twill", "gsm": "260 GSM", "fit": "Relaxed"}',
    'layers',
    FALSE,
    'Men',
    'Outerwear',
    'layers'
);

-- ========================================
-- WORK MODE PRODUCTS
-- Professional, office-appropriate attire
-- ========================================

INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category, mode_tag) VALUES
(
    'Tailored Chinos',
    'SYRA',
    2499.00,
    2999.00,
    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500',
    '["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"]',
    'BESTSELLER',
    'Navy',
    '["S", "M", "L", "XL"]',
    'Sharp tailored chinos for the modern professional. Office-ready style.',
    '{"fabric": "Cotton Twill", "gsm": "280 GSM", "fit": "Tailored"}',
    'workwear',
    FALSE,
    'Men',
    'Bottoms',
    'workmode'
),
(
    'Performance Dress Shirt',
    'SYRA',
    2299.00,
    NULL,
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500',
    '["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500"]',
    'NEW',
    'Light Blue',
    '["S", "M", "L", "XL"]',
    'Breathable dress shirt with stretch. From boardroom to after-work drinks.',
    '{"fabric": "Performance Cotton", "gsm": "140 GSM", "fit": "Slim"}',
    'workwear',
    TRUE,
    'Men',
    'Tees',
    'workmode'
),
(
    'Structured Blazer',
    'SYRA',
    5499.00,
    6499.00,
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500',
    '["https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500"]',
    'EXCLUSIVE',
    'Charcoal',
    '["S", "M", "L", "XL"]',
    'Impeccably structured blazer. Command attention in any meeting.',
    '{"fabric": "Wool Blend", "gsm": "320 GSM", "fit": "Tailored"}',
    'workwear',
    FALSE,
    'Men',
    'Outerwear',
    'workmode'
),
(
    'Professional Trousers',
    'SYRA',
    2799.00,
    3299.00,
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500',
    '["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500"]',
    'TRENDING',
    'Black',
    '["XS", "S", "M", "L"]',
    'Sleek professional trousers. Polished look for the modern woman.',
    '{"fabric": "Stretch Wool", "gsm": "300 GSM", "fit": "Tailored"}',
    'workwear',
    TRUE,
    'Women',
    'Bottoms',
    'workmode'
);

-- Update existing products with mode tags
UPDATE products SET mode_tag = 'essentials' WHERE mode_tag IS NULL AND (category = 'Tees' OR collection = 'basics');
UPDATE products SET mode_tag = 'layers' WHERE mode_tag IS NULL AND (category IN ('Hoodies', 'Outerwear'));
UPDATE products SET mode_tag = 'workmode' WHERE mode_tag IS NULL AND category = 'Bottoms';
UPDATE products SET mode_tag = 'luxury' WHERE mode_tag IS NULL AND (badge = 'EXCLUSIVE' OR badge = 'LIMITED');
UPDATE products SET mode_tag = 'essentials' WHERE mode_tag IS NULL;

SELECT 'Mode products seeded successfully!' AS status;
SELECT mode_tag, COUNT(*) as count FROM products GROUP BY mode_tag;
