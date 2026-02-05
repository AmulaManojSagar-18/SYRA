-- SYRA E-Commerce - Product Seed Data
-- Men's and Women's Collections with Gender and Category

USE syra_db;

-- Disable foreign key checks to allow truncate
SET FOREIGN_KEY_CHECKS = 0;

-- Clear existing products
TRUNCATE TABLE products;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- ========================================
-- MEN'S COLLECTION
-- ========================================

-- Men's Hoodies
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Performance Red Hoodie',
    'SYRA',
    2999.00,
    3499.00,
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    '[\"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500\"]',
    'BESTSELLER',
    'Red',
    '[\"S\", \"M\", \"L\", \"XL\", \"XXL\"]',
    'Premium performance hoodie with moisture-wicking technology. Perfect for training and casual wear.',
    '{\"fabric\": \"Performance Fleece\", \"gsm\": \"320 GSM\", \"fit\": \"Athletic\"}',
    'performance',
    TRUE,
    'Men',
    'Hoodies'
),
(
    'Apex Seamless Hoodie',
    'SYRA',
    3299.00,
    NULL,
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500',
    '[\"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500\"]',
    'NEW',
    'Black',
    '[\"S\", \"M\", \"L\", \"XL\"]',
    'Seamless construction hoodie for maximum comfort. Zero-distraction fit.',
    '{\"fabric\": \"Seamless Knit\", \"gsm\": \"280 GSM\", \"fit\": \"Fitted\"}',
    'performance',
    TRUE,
    'Men',
    'Hoodies'
);

-- Men's Tees
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Essential Training Tee',
    'SYRA',
    1299.00,
    1599.00,
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    '[\"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500\"]',
    'BESTSELLER',
    'White',
    '[\"S\", \"M\", \"L\", \"XL\", \"XXL\"]',
    'Lightweight training tee with breathable fabric. Your workout essential.',
    '{\"fabric\": \"Performance Cotton\", \"gsm\": \"180 GSM\", \"fit\": \"Regular\"}',
    'basics',
    FALSE,
    'Men',
    'Tees'
),
(
    'Graphic Print Tee - Urban',
    'SYRA',
    1499.00,
    1799.00,
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500',
    '[\"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500\"]',
    'LIMITED',
    'Navy',
    '[\"S\", \"M\", \"L\", \"XL\"]',
    'Bold graphic print on premium cotton. Stand out from the crowd.',
    '{\"fabric\": \"100% Cotton\", \"gsm\": \"200 GSM\", \"fit\": \"Regular\"}',
    'graphics',
    TRUE,
    'Men',
    'Tees'
),
(
    'Oversized Fit Tee',
    'SYRA',
    1399.00,
    NULL,
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500',
    '[\"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500\"]',
    NULL,
    'Beige',
    '[\"S\", \"M\", \"L\", \"XL\"]',
    'Relaxed oversized tee for ultimate comfort. Dropped shoulders and extended length.',
    '{\"fabric\": \"Heavy Cotton\", \"gsm\": \"220 GSM\", \"fit\": \"Oversized\"}',
    'basics',
    FALSE,
    'Men',
    'Tees'
);

-- Men's Bottoms
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Training Joggers',
    'SYRA',
    2199.00,
    2599.00,
    'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500',
    '[\"https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500\"]',
    'TRENDING',
    'Grey',
    '[\"S\", \"M\", \"L\", \"XL\"]',
    'Performance joggers with tapered fit. Zippered pockets for secure storage.',
    '{\"fabric\": \"Tech Fleece\", \"gsm\": \"300 GSM\", \"fit\": \"Tapered\"}',
    'performance',
    TRUE,
    'Men',
    'Bottoms'
),
(
    'Cargo Utility Pants',
    'SYRA',
    2499.00,
    NULL,
    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500',
    '[\"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500\"]',
    'NEW',
    'Khaki',
    '[\"S\", \"M\", \"L\", \"XL\"]',
    'Multi-pocket cargo pants for urban exploration. Durable and functional.',
    '{\"fabric\": \"Cotton Twill\", \"gsm\": \"280 GSM\", \"fit\": \"Relaxed\"}',
    'streetwear',
    TRUE,
    'Men',
    'Bottoms'
);

-- Men's Outerwear
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Acid Wash Denim Jacket',
    'SYRA',
    3499.00,
    3999.00,
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    '[\"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500\"]',
    'EXCLUSIVE',
    'Blue',
    '[\"S\", \"M\", \"L\", \"XL\"]',
    'Vintage-inspired acid wash denim jacket. Statement outerwear piece.',
    '{\"fabric\": \"100% Denim\", \"gsm\": \"400 GSM\", \"fit\": \"Regular\"}',
    'outerwear',
    FALSE,
    'Men',
    'Outerwear'
),
(
    'Puffer Jacket - Black',
    'SYRA',
    4999.00,
    5999.00,
    'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500',
    '[\"https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500\"]',
    'BESTSELLER',
    'Black',
    '[\"S\", \"M\", \"L\", \"XL\"]',
    'Insulated puffer jacket for cold weather. Water-resistant finish.',
    '{\"fabric\": \"Nylon Shell\", \"insulation\": \"Synthetic Down\", \"fit\": \"Regular\"}',
    'outerwear',
    TRUE,
    'Men',
    'Outerwear'
);

-- Men's Accessories
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Performance Cap',
    'SYRA',
    799.00,
    NULL,
    'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500',
    '[\"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500\"]',
    NULL,
    'Black',
    '[\"One Size\"]',
    'Breathable performance cap with adjustable strap. SYRA embroidered logo.',
    '{\"material\": \"Polyester Mesh\", \"closure\": \"Adjustable\"}',
    'accessories',
    FALSE,
    'Men',
    'Accessories'
);

-- ========================================
-- WOMEN'S COLLECTION
-- ========================================

-- Women's Hoodies
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Seamless Crop Hoodie',
    'SYRA',
    2799.00,
    3299.00,
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    '[\"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500\"]',
    'BESTSELLER',
    'Pink',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'Cropped seamless hoodie with thumbholes. Perfect for training and athleisure.',
    '{\"fabric\": \"Seamless Knit\", \"gsm\": \"260 GSM\", \"fit\": \"Fitted\"}',
    'performance',
    TRUE,
    'Women',
    'Hoodies'
),
(
    'Oversized Comfort Hoodie',
    'SYRA',
    2999.00,
    NULL,
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500',
    '[\"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500\"]',
    'NEW',
    'Lavender',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'Ultra-soft oversized hoodie for maximum comfort. Relaxed fit with dropped shoulders.',
    '{\"fabric\": \"Premium Fleece\", \"gsm\": \"320 GSM\", \"fit\": \"Oversized\"}',
    'lifestyle',
    TRUE,
    'Women',
    'Hoodies'
);

-- Women's Tees
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Essential Crop Tee',
    'SYRA',
    1199.00,
    1499.00,
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    '[\"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500\"]',
    'BESTSELLER',
    'White',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'Cropped training tee with breathable fabric. Perfect for workouts.',
    '{\"fabric\": \"Performance Cotton\", \"gsm\": \"160 GSM\", \"fit\": \"Fitted\"}',
    'basics',
    FALSE,
    'Women',
    'Tees'
),
(
    'Graphic Print Tee - Bloom',
    'SYRA',
    1399.00,
    1699.00,
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500',
    '[\"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500\"]',
    'LIMITED',
    'Rose',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'Feminine graphic print tee with soft cotton blend. Stylish and comfortable.',
    '{\"fabric\": \"Cotton Blend\", \"gsm\": \"180 GSM\", \"fit\": \"Regular\"}',
    'graphics',
    TRUE,
    'Women',
    'Tees'
),
(
    'Relaxed Fit Tee',
    'SYRA',
    1299.00,
    NULL,
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500',
    '[\"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500\"]',
    NULL,
    'Sage',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'Relaxed fit tee for everyday wear. Soft and breathable.',
    '{\"fabric\": \"Organic Cotton\", \"gsm\": \"190 GSM\", \"fit\": \"Relaxed\"}',
    'basics',
    FALSE,
    'Women',
    'Tees'
);

-- Women's Bottoms
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'High-Waist Leggings',
    'SYRA',
    2299.00,
    2799.00,
    'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500',
    '[\"https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500\"]',
    'TRENDING',
    'Black',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'High-waisted performance leggings with compression fit. Squat-proof fabric.',
    '{\"fabric\": \"Performance Lycra\", \"compression\": \"Medium\", \"fit\": \"Fitted\"}',
    'performance',
    TRUE,
    'Women',
    'Bottoms'
),
(
    'Joggers - Tapered Fit',
    'SYRA',
    2199.00,
    NULL,
    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500',
    '[\"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500\"]',
    'NEW',
    'Grey',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'Tapered joggers with elastic waist. Perfect for training and lounging.',
    '{\"fabric\": \"French Terry\", \"gsm\": \"280 GSM\", \"fit\": \"Tapered\"}',
    'lifestyle',
    TRUE,
    'Women',
    'Bottoms'
);

-- Women's Outerwear
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Cropped Puffer Jacket',
    'SYRA',
    4499.00,
    5499.00,
    'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500',
    '[\"https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500\"]',
    'EXCLUSIVE',
    'Cream',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'Cropped puffer jacket with quilted design. Lightweight warmth.',
    '{\"fabric\": \"Nylon Shell\", \"insulation\": \"Synthetic Down\", \"fit\": \"Cropped\"}',
    'outerwear',
    FALSE,
    'Women',
    'Outerwear'
),
(
    'Windbreaker Jacket',
    'SYRA',
    3299.00,
    3999.00,
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    '[\"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500\"]',
    'BESTSELLER',
    'Mint',
    '[\"XS\", \"S\", \"M\", \"L\"]',
    'Lightweight windbreaker for outdoor activities. Water-resistant finish.',
    '{\"fabric\": \"Ripstop Nylon\", \"features\": \"Packable\", \"fit\": \"Regular\"}',
    'outerwear',
    TRUE,
    'Women',
    'Outerwear'
);

-- Women's Accessories
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category) VALUES
(
    'Gym Bag - Rose Gold',
    'SYRA',
    1999.00,
    NULL,
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    '[\"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500\"]',
    NULL,
    'Rose Gold',
    '[\"One Size\"]',
    'Spacious gym bag with multiple compartments. Water-resistant material.',
    '{\"material\": \"Polyester\", \"capacity\": \"30L\"}',
    'accessories',
    FALSE,
    'Women',
    'Accessories'
);
