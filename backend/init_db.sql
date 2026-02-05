-- ============================================================================
-- SYRA E-Commerce Complete Database Initialization
-- Run this file to recreate all tables and seed with comprehensive data
-- ============================================================================

CREATE DATABASE IF NOT EXISTS syra_db;
USE syra_db;

-- ============================================================================
-- CLEANUP - Drop all existing tables
-- ============================================================================
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS wishlist_items;
DROP TABLE IF EXISTS wishlists;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS carts;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================================
-- USERS TABLE
-- ============================================================================
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_users_email (email)
);

-- ============================================================================
-- PRODUCTS TABLE
-- ============================================================================
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(100) DEFAULT 'SYRA',
    price DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2),
    image VARCHAR(500) NOT NULL,
    images JSON,
    badge VARCHAR(50),
    color VARCHAR(50),
    sizes JSON,
    description TEXT,
    details JSON,
    size_and_fit TEXT,
    composition_care TEXT,
    delivery_returns TEXT,
    coins INT DEFAULT 0,
    collection VARCHAR(100),
    is_new BOOLEAN DEFAULT FALSE,
    gender ENUM('Men', 'Women') DEFAULT 'Men',
    category ENUM('Hoodies', 'Tees', 'Bottoms', 'Outerwear', 'Accessories') DEFAULT 'Tees',
    mode_tag ENUM('essentials', 'luxury', 'layers', 'workmode') DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_products_collection (collection),
    INDEX idx_products_name (name),
    INDEX idx_products_gender (gender),
    INDEX idx_products_category (category),
    INDEX idx_products_mode_tag (mode_tag)
);

-- ============================================================================
-- CARTS TABLE
-- ============================================================================
CREATE TABLE carts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================================
-- CART ITEMS TABLE
-- ============================================================================
CREATE TABLE cart_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cart_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    size VARCHAR(10) DEFAULT 'M',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_cart_product_size (cart_id, product_id, size),
    INDEX idx_cart_items_cart (cart_id)
);

-- ============================================================================
-- WISHLISTS TABLE
-- ============================================================================
CREATE TABLE wishlists (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- WISHLIST ITEMS TABLE
-- ============================================================================
CREATE TABLE wishlist_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    wishlist_id INT NOT NULL,
    product_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (wishlist_id) REFERENCES wishlists(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_wishlist_product (wishlist_id, product_id),
    INDEX idx_wishlist_items_wishlist (wishlist_id)
);

-- ============================================================================
-- MEN'S PRODUCTS (20 Products)
-- ============================================================================
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category, mode_tag, coins) VALUES

-- Men's Hoodies (4)
('SYRA Apex Stealth Hoodie', 'SYRA', 3499.00, 4299.00, 
'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800', 
'["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800", "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=800"]',
'BESTSELLER', 'Black', '["S", "M", "L", "XL", "XXL"]',
'Premium heavyweight hoodie crafted from ultra-soft 400 GSM French terry. Features a minimal aesthetic with hidden kangaroo pocket and reinforced ribbed cuffs. The ultimate expression of understated luxury.',
'{"fabric": "100% Premium Cotton French Terry", "gsm": "400 GSM", "fit": "Relaxed Oversized"}',
'hoodies', TRUE, 'Men', 'Hoodies', 'luxury', 175),

('SYRA Titan Pullover', 'SYRA', 2999.00, 3599.00,
'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800',
'["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800"]',
'TRENDING', 'Olive', '["S", "M", "L", "XL"]',
'Engineered for performance and style. This pullover features moisture-wicking technology wrapped in a classic silhouette. Ideal for transitional weather and layered looks.',
'{"fabric": "Cotton-Poly Blend", "gsm": "350 GSM", "fit": "Athletic"}',
'hoodies', TRUE, 'Men', 'Hoodies', 'layers', 150),

('SYRA Midnight Zip-Up', 'SYRA', 3299.00, NULL,
'https://images.unsplash.com/photo-1542406775-ade58c52d2e4?w=800',
'["https://images.unsplash.com/photo-1542406775-ade58c52d2e4?w=800"]',
'NEW', 'Navy', '["S", "M", "L", "XL"]',
'Full-zip hoodie with premium YKK hardware and double-lined hood. The brushed interior provides exceptional warmth while the structured shoulders maintain a sharp silhouette.',
'{"fabric": "Heavy Cotton Fleece", "gsm": "380 GSM", "fit": "Regular"}',
'hoodies', TRUE, 'Men', 'Hoodies', 'essentials', 165),

('SYRA Urban Phantom Hoodie', 'SYRA', 2799.00, 3299.00,
'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=800',
'["https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=800"]',
'LIMITED', 'Charcoal', '["M", "L", "XL"]',
'Limited edition release featuring exclusive washed fabric treatment. Each piece develops a unique patina over time, making it truly one-of-a-kind. Dropped shoulders and extended length for maximum street cred.',
'{"fabric": "Garment-Dyed Cotton", "gsm": "360 GSM", "fit": "Oversized"}',
'hoodies', FALSE, 'Men', 'Hoodies', 'luxury', 140),

-- Men's Tees (5)
('SYRA Essential Crew Tee', 'SYRA', 1299.00, 1599.00,
'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
'["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800", "https://images.unsplash.com/photo-1622445275576-721325763afe?w=800"]',
'BESTSELLER', 'White', '["S", "M", "L", "XL", "XXL"]',
'The foundation of every wardrobe. Cut from premium long-staple cotton for unmatched softness and durability. Pre-shrunk and designed to maintain its perfect fit wash after wash.',
'{"fabric": "100% Long-Staple Cotton", "gsm": "220 GSM", "fit": "Regular"}',
'tees', FALSE, 'Men', 'Tees', 'essentials', 65),

('SYRA Graphite Oversized Tee', 'SYRA', 1499.00, 1799.00,
'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800',
'["https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800"]',
'TRENDING', 'Graphite', '["S", "M", "L", "XL"]',
'Our best-selling oversized silhouette in a sophisticated graphite tone. Features dropped shoulders and an extended hem for effortless layering. The perfect canvas for minimalist styling.',
'{"fabric": "Premium Cotton Jersey", "gsm": "240 GSM", "fit": "Oversized"}',
'tees', TRUE, 'Men', 'Tees', 'layers', 75),

('SYRA Velocity Pro Tee', 'SYRA', 1699.00, NULL,
'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800',
'["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800"]',
'NEW', 'Sand', '["S", "M", "L", "XL"]',
'Performance meets premium aesthetics. This technical tee features four-way stretch and quick-dry technology wrapped in a refined, everyday silhouette. From gym to street seamlessly.',
'{"fabric": "Cotton-Elastane Blend", "gsm": "200 GSM", "fit": "Athletic"}',
'tees', TRUE, 'Men', 'Tees', 'workmode', 85),

('SYRA Noir Statement Tee', 'SYRA', 1899.00, 2299.00,
'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800',
'["https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800"]',
'EXCLUSIVE', 'Black', '["M", "L", "XL"]',
'A bold statement in premium black. Features subtle tonal SYRA embroidery on the chest and a heavyweight construction that drapes beautifully. For those who speak through their style.',
'{"fabric": "100% Egyptian Cotton", "gsm": "260 GSM", "fit": "Relaxed"}',
'tees', FALSE, 'Men', 'Tees', 'luxury', 95),

('SYRA Dawn Pocket Tee', 'SYRA', 1399.00, NULL,
'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800',
'["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800"]',
NULL, 'Cream', '["S", "M", "L", "XL"]',
'Classic pocket tee elevated with premium details. The single chest pocket features reinforced stitching and the perfect depth for essentials. A timeless piece for the conscious dresser.',
'{"fabric": "Organic Cotton", "gsm": "210 GSM", "fit": "Regular"}',
'tees', FALSE, 'Men', 'Tees', 'essentials', 70),

-- Men's Bottoms (4)
('SYRA Cargo Command Pants', 'SYRA', 2899.00, 3499.00,
'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800',
'["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800"]',
'TRENDING', 'Khaki', '["S", "M", "L", "XL"]',
'Utility-inspired cargo pants with a refined SYRA twist. Features six functional pockets, adjustable ankle cuffs, and a relaxed tapered fit. Military precision meets streetwear elegance.',
'{"fabric": "Cotton Twill", "gsm": "280 GSM", "fit": "Relaxed Tapered"}',
'bottoms', TRUE, 'Men', 'Bottoms', 'layers', 145),

('SYRA Stealth Joggers', 'SYRA', 2499.00, NULL,
'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800',
'["https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800"]',
'BESTSELLER', 'Grey', '["S", "M", "L", "XL"]',
'Premium French terry joggers with a tailored cut that transitions from lounge to street. Features zippered pockets and an elastic waistband with woven drawcord. Elevated comfort redefined.',
'{"fabric": "French Terry", "gsm": "320 GSM", "fit": "Slim Tapered"}',
'bottoms', FALSE, 'Men', 'Bottoms', 'essentials', 125),

('SYRA Executive Chinos', 'SYRA', 2699.00, 3199.00,
'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
'["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800"]',
'NEW', 'Navy', '["30", "32", "34", "36"]',
'Professional chinos engineered for the modern workplace. Wrinkle-resistant fabric with subtle stretch ensures all-day comfort. Tailored for a clean, sharp silhouette that commands respect.',
'{"fabric": "Cotton-Stretch Blend", "gsm": "260 GSM", "fit": "Tailored Slim"}',
'bottoms', TRUE, 'Men', 'Bottoms', 'workmode', 135),

('SYRA Shadow Track Pants', 'SYRA', 2299.00, NULL,
'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800',
'["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800"]',
NULL, 'Black', '["S", "M", "L", "XL"]',
'Sleek track pants with tonal side striping and a streamlined fit. Perfect for athleisure looks or dressed up with sneakers and a blazer. Versatility at its finest.',
'{"fabric": "Performance Poly-Blend", "gsm": "240 GSM", "fit": "Regular"}',
'bottoms', FALSE, 'Men', 'Bottoms', 'layers', 115),

-- Men's Outerwear (4)
('SYRA Apex Bomber Jacket', 'SYRA', 4999.00, 5999.00,
'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
'["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800"]',
'EXCLUSIVE', 'Black', '["S", "M", "L", "XL"]',
'Premium bomber jacket with satin lining and ribbed collar, cuffs, and hem. Features subtle embossed SYRA logo on the chest and zippered utility pockets. A statement piece for the bold.',
'{"fabric": "Nylon Outer, Satin Lining", "gsm": "N/A", "fit": "Regular"}',
'outerwear', FALSE, 'Men', 'Outerwear', 'luxury', 250),

('SYRA Windrunner Pro', 'SYRA', 3499.00, 4199.00,
'https://images.unsplash.com/photo-1544923246-77307dd628b8?w=800',
'["https://images.unsplash.com/photo-1544923246-77307dd628b8?w=800"]',
'NEW', 'Olive', '["S", "M", "L", "XL"]',
'Lightweight windbreaker with water-resistant coating and packable design. Features adjustable hood and ventilation panels for optimal airflow. Your essential companion for unpredictable weather.',
'{"fabric": "Ripstop Nylon", "gsm": "N/A", "fit": "Athletic"}',
'outerwear', TRUE, 'Men', 'Outerwear', 'layers', 175),

('SYRA Denim Heritage Jacket', 'SYRA', 4499.00, NULL,
'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800',
'["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800"]',
'LIMITED', 'Indigo', '["S", "M", "L", "XL"]',
'Japanese selvedge denim jacket with classic trucker silhouette. Features copper hardware and signature red tab detailing. Pre-washed for immediate comfort with room to develop character.',
'{"fabric": "14oz Japanese Selvedge Denim", "gsm": "N/A", "fit": "Regular"}',
'outerwear', FALSE, 'Men', 'Outerwear', 'essentials', 225),

('SYRA Tech Blazer', 'SYRA', 5499.00, 6499.00,
'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800',
'["https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800"]',
'TRENDING', 'Charcoal', '["S", "M", "L", "XL"]',
'Modern blazer constructed from technical stretch fabric. Features unstructured shoulders for contemporary ease and hidden interior pockets for functionality. Business meets innovation.',
'{"fabric": "Technical Wool Blend", "gsm": "N/A", "fit": "Slim"}',
'outerwear', TRUE, 'Men', 'Outerwear', 'workmode', 275),

-- Men's Accessories (3)
('SYRA Signature Cap', 'SYRA', 999.00, NULL,
'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800',
'["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800"]',
'BESTSELLER', 'Black', '["One Size"]',
'Structured six-panel cap with embroidered SYRA logo. Features adjustable strap closure and pre-curved brim. The finishing touch for any outfit.',
'{"fabric": "Cotton Twill", "gsm": "N/A", "fit": "Adjustable"}',
'accessories', FALSE, 'Men', 'Accessories', 'essentials', 50),

('SYRA Leather Cardholder', 'SYRA', 1499.00, 1799.00,
'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800',
'["https://images.unsplash.com/photo-1627123424574-724758594e93?w=800"]',
'NEW', 'Black', '["One Size"]',
'Slim cardholder crafted from full-grain Italian leather. Features four card slots and a center pocket for cash. Develops a beautiful patina with use.',
'{"fabric": "Full-Grain Leather", "gsm": "N/A", "fit": "N/A"}',
'accessories', TRUE, 'Men', 'Accessories', 'luxury', 75),

('SYRA Canvas Tote', 'SYRA', 1999.00, NULL,
'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800',
'["https://images.unsplash.com/photo-1544816155-12df9643f363?w=800"]',
NULL, 'Natural', '["One Size"]',
'Heavy-duty canvas tote with reinforced base and interior laptop sleeve. Leather handles and subtle SYRA branding. The modern professional essential.',
'{"fabric": "18oz Canvas", "gsm": "N/A", "fit": "N/A"}',
'accessories', FALSE, 'Men', 'Accessories', 'workmode', 100);

-- ============================================================================
-- WOMEN'S PRODUCTS (20 Products)
-- ============================================================================
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category, mode_tag, coins) VALUES

-- Women's Hoodies (4)
('SYRA Luna Cropped Hoodie', 'SYRA', 2999.00, 3599.00,
'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
'["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800"]',
'BESTSELLER', 'Blush', '["XS", "S", "M", "L"]',
'Feminine cropped hoodie in soft blush pink. Features flattering dropped shoulders and adjustable drawstring hood. Perfect length for high-waisted styling.',
'{"fabric": "Super Soft Cotton Blend", "gsm": "320 GSM", "fit": "Cropped"}',
'hoodies', TRUE, 'Women', 'Hoodies', 'essentials', 150),

('SYRA Aurora Zip Hoodie', 'SYRA', 3299.00, NULL,
'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800',
'["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800"]',
'TRENDING', 'Cream', '["XS", "S", "M", "L"]',
'Luxurious full-zip hoodie with gold hardware accents. Premium heavyweight fleece with silk-lined hood for ultimate comfort. Elevated loungewear at its finest.',
'{"fabric": "Premium French Terry", "gsm": "380 GSM", "fit": "Relaxed"}',
'hoodies', TRUE, 'Women', 'Hoodies', 'luxury', 165),

('SYRA Ember Oversized Hoodie', 'SYRA', 2799.00, 3299.00,
'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800',
'["https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800"]',
'NEW', 'Burgundy', '["S", "M", "L"]',
'Bold burgundy oversized hoodie with vintage wash finish. Extended length provides dress-like versatility. Statement piece for the fashion-forward.',
'{"fabric": "Garment-Dyed Cotton", "gsm": "360 GSM", "fit": "Oversized"}',
'hoodies', TRUE, 'Women', 'Hoodies', 'layers', 140),

('SYRA Frost Quarter-Zip', 'SYRA', 2599.00, NULL,
'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800',
'["https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800"]',
NULL, 'Ice Blue', '["XS", "S", "M", "L"]',
'Elegant quarter-zip in ethereal ice blue. Features mock neck collar and slim-fit silhouette. Perfect layering piece for sophisticated casual looks.',
'{"fabric": "Cotton-Modal Blend", "gsm": "300 GSM", "fit": "Slim"}',
'hoodies', FALSE, 'Women', 'Hoodies', 'workmode', 130),

-- Women's Tees (5)
('SYRA Silk Touch Tee', 'SYRA', 1499.00, 1799.00,
'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800',
'["https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800"]',
'BESTSELLER', 'White', '["XS", "S", "M", "L"]',
'Ultra-soft tee with silk-like finish. Flattering crew neckline and slightly cropped length. The elevated basic every wardrobe deserves.',
'{"fabric": "Pima Cotton", "gsm": "180 GSM", "fit": "Slim Crop"}',
'tees', FALSE, 'Women', 'Tees', 'essentials', 75),

('SYRA Ribbed Muscle Tee', 'SYRA', 1299.00, NULL,
'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
'["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800"]',
'TRENDING', 'Stone', '["XS", "S", "M", "L"]',
'Ribbed muscle tee with elongated armholes and fitted body. Perfect under blazers or solo. Versatility meets effortless cool.',
'{"fabric": "Ribbed Cotton", "gsm": "200 GSM", "fit": "Fitted"}',
'tees', TRUE, 'Women', 'Tees', 'layers', 65),

('SYRA Vintage Wash Scoop Tee', 'SYRA', 1399.00, 1699.00,
'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800',
'["https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800"]',
'NEW', 'Faded Black', '["XS", "S", "M", "L"]',
'Vintage-inspired tee with scoop neckline and relaxed fit. Each piece uniquely washed for one-of-a-kind character. Lived-in luxury from day one.',
'{"fabric": "Organic Cotton", "gsm": "220 GSM", "fit": "Relaxed"}',
'tees', TRUE, 'Women', 'Tees', 'luxury', 70),

('SYRA Office Essential Blouse Tee', 'SYRA', 1699.00, NULL,
'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800',
'["https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800"]',
NULL, 'Ivory', '["XS", "S", "M", "L"]',
'Refined tee with subtle drape perfect for professional settings. Features elegant neckline and slightly longer back hem. Boardroom-ready basics.',
'{"fabric": "Cotton-Modal", "gsm": "190 GSM", "fit": "Tailored"}',
'tees', FALSE, 'Women', 'Tees', 'workmode', 85),

('SYRA Cropped Baby Tee', 'SYRA', 999.00, 1299.00,
'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=800',
'["https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=800"]',
'LIMITED', 'Lavender', '["XS", "S", "M", "L"]',
'Y2K-inspired baby tee in dreamy lavender. Fitted crop silhouette with cap sleeves. Nostalgic style meets modern quality.',
'{"fabric": "Stretch Cotton", "gsm": "180 GSM", "fit": "Cropped Fitted"}',
'tees', FALSE, 'Women', 'Tees', 'essentials', 50),

-- Women's Bottoms (4)
('SYRA High-Rise Wide Leg', 'SYRA', 2999.00, 3599.00,
'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=800',
'["https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=800"]',
'BESTSELLER', 'Black', '["XS", "S", "M", "L"]',
'Elegant high-rise wide leg pants with flowing silhouette. Flattering waistband with hidden closure. From office to evening with effortless grace.',
'{"fabric": "Stretch Wool Blend", "gsm": "280 GSM", "fit": "Wide Leg"}',
'bottoms', TRUE, 'Women', 'Bottoms', 'workmode', 150),

('SYRA Velvet Joggers', 'SYRA', 2499.00, NULL,
'https://images.unsplash.com/photo-1542574271-7f3b92e6c821?w=800',
'["https://images.unsplash.com/photo-1542574271-7f3b92e6c821?w=800"]',
'TRENDING', 'Emerald', '["XS", "S", "M", "L"]',
'Luxurious velvet joggers in rich emerald. Features tapered leg and elasticated waist. Elevates loungewear to new heights.',
'{"fabric": "Stretch Velvet", "gsm": "320 GSM", "fit": "Tapered"}',
'bottoms', TRUE, 'Women', 'Bottoms', 'luxury', 125),

('SYRA Sculpt Leggings', 'SYRA', 2299.00, 2799.00,
'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800',
'["https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800"]',
'NEW', 'Charcoal', '["XS", "S", "M", "L"]',
'High-performance sculpting leggings with smoothing waistband. Four-way stretch and quick-dry technology. Studio to street seamlessly.',
'{"fabric": "Performance Compression", "gsm": "260 GSM", "fit": "High-Rise Sculpt"}',
'bottoms', TRUE, 'Women', 'Bottoms', 'layers', 115),

('SYRA Linen Wide Pants', 'SYRA', 2799.00, NULL,
'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800',
'["https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800"]',
NULL, 'Natural', '["XS", "S", "M", "L"]',
'Breezy linen-blend wide pants perfect for warmer days. Relaxed fit with side pockets. Effortless elegance for every occasion.',
'{"fabric": "Linen-Cotton Blend", "gsm": "220 GSM", "fit": "Relaxed Wide"}',
'bottoms', FALSE, 'Women', 'Bottoms', 'essentials', 140),

-- Women's Outerwear (4)
('SYRA Cropped Puffer', 'SYRA', 4499.00, 5299.00,
'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800',
'["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800"]',
'EXCLUSIVE', 'Nude', '["XS", "S", "M", "L"]',
'Chic cropped puffer in understated nude. Filled with responsibly-sourced down for exceptional warmth. Fashion-forward functionality.',
'{"fabric": "Water-Resistant Nylon", "gsm": "N/A", "fit": "Cropped"}',
'outerwear', FALSE, 'Women', 'Outerwear', 'layers', 225),

('SYRA Oversized Blazer', 'SYRA', 5299.00, NULL,
'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
'["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800"]',
'TRENDING', 'Black', '["XS", "S", "M", "L"]',
'Statement oversized blazer with padded shoulders. Premium wool blend with silk lining. Power dressing redefined for the modern woman.',
'{"fabric": "Wool Blend", "gsm": "N/A", "fit": "Oversized"}',
'outerwear', TRUE, 'Women', 'Outerwear', 'workmode', 265),

('SYRA Trench Coat', 'SYRA', 5999.00, 6999.00,
'https://images.unsplash.com/photo-1525450824786-227cbef70703?w=800',
'["https://images.unsplash.com/photo-1525450824786-227cbef70703?w=800"]',
'LIMITED', 'Camel', '["XS", "S", "M", "L"]',
'Classic trench reimagined with modern proportions. Water-resistant gabardine with signature belt. Timeless investment piece.',
'{"fabric": "Cotton Gabardine", "gsm": "N/A", "fit": "Regular"}',
'outerwear', FALSE, 'Women', 'Outerwear', 'luxury', 300),

('SYRA Shacket', 'SYRA', 3299.00, 3899.00,
'https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=800',
'["https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=800"]',
'NEW', 'Plaid', '["XS", "S", "M", "L"]',
'Versatile shirt-jacket in heritage plaid. Perfect weight for layering. Transitional essential with timeless appeal.',
'{"fabric": "Brushed Cotton", "gsm": "340 GSM", "fit": "Relaxed"}',
'outerwear', TRUE, 'Women', 'Outerwear', 'essentials', 165),

-- Women's Accessories (3)
('SYRA Silk Scarf', 'SYRA', 1999.00, NULL,
'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800',
'["https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800"]',
'BESTSELLER', 'Multicolor', '["One Size"]',
'Luxurious silk scarf with exclusive SYRA print. Versatile styling from neck to handbag. Finishing touch of sophistication.',
'{"fabric": "100% Mulberry Silk", "gsm": "N/A", "fit": "N/A"}',
'accessories', FALSE, 'Women', 'Accessories', 'luxury', 100),

('SYRA Chain Belt', 'SYRA', 1499.00, 1799.00,
'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800',
'["https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800"]',
'NEW', 'Gold', '["One Size"]',
'Delicate chain belt in gold-tone metal. Adjustable length for versatile styling. Subtle elegance for elevated looks.',
'{"fabric": "Gold-Plated Metal", "gsm": "N/A", "fit": "Adjustable"}',
'accessories', TRUE, 'Women', 'Accessories', 'workmode', 75),

('SYRA Mini Crossbody', 'SYRA', 2999.00, 3499.00,
'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800',
'["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800"]',
'TRENDING', 'Tan', '["One Size"]',
'Compact crossbody bag in buttery soft leather. Perfect size for essentials. Adjustable strap for comfortable wear.',
'{"fabric": "Italian Leather", "gsm": "N/A", "fit": "N/A"}',
'accessories', FALSE, 'Women', 'Accessories', 'essentials', 150);

-- ============================================================================
-- Additional products to ensure 20 per mode
-- Adding more products for mode balance
-- ============================================================================
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new, gender, category, mode_tag, coins) VALUES

-- Additional Essentials Mode Products
('SYRA Classic V-Neck Tee', 'SYRA', 1199.00, NULL,
'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800',
'["https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800"]',
NULL, 'Navy', '["S", "M", "L", "XL"]',
'Timeless V-neck in premium cotton. Clean lines and perfect fit. The everyday essential that never goes out of style.',
'{"fabric": "100% Cotton", "gsm": "200 GSM", "fit": "Classic"}',
'tees', FALSE, 'Men', 'Tees', 'essentials', 60),

('SYRA Weekend Shorts', 'SYRA', 1799.00, 2199.00,
'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800',
'["https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800"]',
NULL, 'Olive', '["S", "M", "L", "XL"]',
'Relaxed weekend shorts in soft cotton twill. Elastic waistband with drawstring. Essential summer comfort.',
'{"fabric": "Cotton Twill", "gsm": "240 GSM", "fit": "Relaxed"}',
'bottoms', FALSE, 'Men', 'Bottoms', 'essentials', 90),

('SYRA Everyday Zip Hoodie', 'SYRA', 2699.00, NULL,
'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800',
'["https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800"]',
NULL, 'Heather Grey', '["S", "M", "L", "XL"]',
'Your go-to zip hoodie for any occasion. Premium fleece with lasting comfort. Reliable style for everyday life.',
'{"fabric": "Cotton Fleece", "gsm": "320 GSM", "fit": "Regular"}',
'hoodies', FALSE, 'Men', 'Hoodies', 'essentials', 135),

('SYRA Core Tank', 'SYRA', 899.00, NULL,
'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800',
'["https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800"]',
NULL, 'White', '["XS", "S", "M", "L"]',
'Essential tank top in breathable cotton. Perfect layering piece. Simple, clean, versatile.',
'{"fabric": "Organic Cotton", "gsm": "160 GSM", "fit": "Relaxed"}',
'tees', FALSE, 'Women', 'Tees', 'essentials', 45),

-- Additional Luxury Mode Products
('SYRA Cashmere Blend Sweater', 'SYRA', 5999.00, 6999.00,
'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800',
'["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800"]',
'EXCLUSIVE', 'Camel', '["S", "M", "L", "XL"]',
'Luxurious cashmere-blend sweater with fine ribbed detailing. Exceptionally soft with elegant drape. Investment piece for years of wear.',
'{"fabric": "Cashmere-Wool Blend", "gsm": "280 GSM", "fit": "Relaxed"}',
'hoodies', FALSE, 'Men', 'Hoodies', 'luxury', 300),

('SYRA Premium Leather Belt', 'SYRA', 2499.00, NULL,
'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
'["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"]',
'NEW', 'Cognac', '["32", "34", "36", "38"]',
'Hand-crafted leather belt in rich cognac. Solid brass buckle with subtle SYRA engraving. Timeless accessory for the discerning gentleman.',
'{"fabric": "Full-Grain Leather", "gsm": "N/A", "fit": "N/A"}',
'accessories', TRUE, 'Men', 'Accessories', 'luxury', 125),

('SYRA Silk Camisole', 'SYRA', 2299.00, 2799.00,
'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800',
'["https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800"]',
'LIMITED', 'Champagne', '["XS", "S", "M", "L"]',
'Delicate silk camisole with lace trim. Perfect for layering or as a statement piece. Effortless feminine luxury.',
'{"fabric": "100% Mulberry Silk", "gsm": "N/A", "fit": "Slim"}',
'tees', FALSE, 'Women', 'Tees', 'luxury', 115),

('SYRA Suede Loafers', 'SYRA', 4999.00, NULL,
'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=800',
'["https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=800"]',
'EXCLUSIVE', 'Navy', '["7", "8", "9", "10", "11"]',
'Italian suede loafers with leather sole. Hand-stitched construction. Quiet luxury for sophisticated style.',
'{"fabric": "Italian Suede", "gsm": "N/A", "fit": "N/A"}',
'accessories', FALSE, 'Men', 'Accessories', 'luxury', 250),

-- Additional Layers Mode Products
('SYRA Longline Cardigan', 'SYRA', 2999.00, 3599.00,
'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800',
'["https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800"]',
'TRENDING', 'Oatmeal', '["S", "M", "L", "XL"]',
'Oversized longline cardigan perfect for layering. Open front design with dropped shoulders. Transitional season essential.',
'{"fabric": "Cotton-Wool Blend", "gsm": "320 GSM", "fit": "Oversized"}',
'outerwear', TRUE, 'Men', 'Outerwear', 'layers', 150),

('SYRA Thermal Henley', 'SYRA', 1799.00, NULL,
'https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=800',
'["https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=800"]',
NULL, 'Charcoal', '["S", "M", "L", "XL"]',
'Waffle-knit thermal henley for superior warmth. Classic button placket. Perfect base layer for cooler months.',
'{"fabric": "Waffle Cotton", "gsm": "260 GSM", "fit": "Regular"}',
'tees', FALSE, 'Men', 'Tees', 'layers', 90),

('SYRA Sleeveless Vest', 'SYRA', 2499.00, 2999.00,
'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
'["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800"]',
'NEW', 'Black', '["XS", "S", "M", "L"]',
'Tailored vest for sophisticated layering. Sleek silhouette with button front. Adds dimension to any outfit.',
'{"fabric": "Wool Blend", "gsm": "N/A", "fit": "Tailored"}',
'outerwear', TRUE, 'Women', 'Outerwear', 'layers', 125),

('SYRA Turtleneck Base', 'SYRA', 1899.00, NULL,
'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800',
'["https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800"]',
NULL, 'Cream', '["XS", "S", "M", "L"]',
'Slim-fit turtleneck in soft stretch fabric. Essential layering piece. Pairs perfectly under blazers and cardigans.',
'{"fabric": "Cotton-Stretch", "gsm": "220 GSM", "fit": "Slim"}',
'tees', FALSE, 'Women', 'Tees', 'layers', 95),

-- Additional Workmode Products
('SYRA Slim Dress Shirt', 'SYRA', 2499.00, 2999.00,
'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800',
'["https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800"]',
'NEW', 'White', '["S", "M", "L", "XL"]',
'Wrinkle-resistant dress shirt with modern slim fit. Spread collar and barrel cuffs. Boardroom-ready with minimal maintenance.',
'{"fabric": "Cotton Poplin", "gsm": "120 GSM", "fit": "Slim"}',
'tees', TRUE, 'Men', 'Tees', 'workmode', 125),

('SYRA Tailored Polo', 'SYRA', 1899.00, NULL,
'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?w=800',
'["https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?w=800"]',
NULL, 'Navy', '["S", "M", "L", "XL"]',
'Performance polo with tailored silhouette. Moisture-wicking fabric keeps you cool. Business casual elevated.',
'{"fabric": "Pique Cotton", "gsm": "200 GSM", "fit": "Tailored"}',
'tees', FALSE, 'Men', 'Tees', 'workmode', 95),

('SYRA Pencil Skirt', 'SYRA', 2299.00, 2799.00,
'https://images.unsplash.com/photo-1583496661160-fb5886a0eeaa?w=800',
'["https://images.unsplash.com/photo-1583496661160-fb5886a0eeaa?w=800"]',
'TRENDING', 'Black', '["XS", "S", "M", "L"]',
'Classic pencil skirt with modern stretch. Flattering fit with back slit. Professional polish for every meeting.',
'{"fabric": "Stretch Wool", "gsm": "260 GSM", "fit": "Pencil"}',
'bottoms', TRUE, 'Women', 'Bottoms', 'workmode', 115),

('SYRA Silk Blouse', 'SYRA', 2999.00, 3499.00,
'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800',
'["https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800"]',
'LIMITED', 'Powder Blue', '["XS", "S", "M", "L"]',
'Elegant silk blouse with subtle sheen. Relaxed fit with buttoned cuffs. Sophisticated style for the modern professional.',
'{"fabric": "100% Silk", "gsm": "N/A", "fit": "Relaxed"}',
'tees', FALSE, 'Women', 'Tees', 'workmode', 150);

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================
-- Run these to verify the data:
-- SELECT gender, COUNT(*) FROM products GROUP BY gender;
-- SELECT mode_tag, COUNT(*) FROM products GROUP BY mode_tag;
-- SELECT category, COUNT(*) FROM products GROUP BY category;

SELECT 'Database initialization complete!' AS status;
SELECT 'Products by Gender:' AS info;
SELECT gender, COUNT(*) as count FROM products GROUP BY gender;
SELECT 'Products by Mode:' AS info;
SELECT mode_tag, COUNT(*) as count FROM products GROUP BY mode_tag;
SELECT 'Products by Category:' AS info;
SELECT category, COUNT(*) as count FROM products GROUP BY category;
