-- SYRA E-Commerce Database Schema
-- Run this file to create all required tables

CREATE DATABASE IF NOT EXISTS syra_db;
USE syra_db;

-- ========================================
-- CLEANUP (Allows rerunning the script)
-- ========================================
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS wishlist_items;
DROP TABLE IF EXISTS wishlists;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS carts;
DROP TABLE IF EXISTS products;
SET FOREIGN_KEY_CHECKS = 1;

-- ========================================
-- PRODUCTS TABLE
-- ========================================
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
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_products_collection (collection),
    INDEX idx_products_name (name),
    INDEX idx_products_gender (gender),
    INDEX idx_products_category (category)
);

-- ========================================
-- CARTS TABLE
-- ========================================
CREATE TABLE carts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ========================================
-- CART ITEMS TABLE
-- ========================================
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

-- ========================================
-- WISHLISTS TABLE
-- ========================================
CREATE TABLE wishlists (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- WISHLIST ITEMS TABLE
-- ========================================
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

-- ========================================
-- SAMPLE PRODUCTS DATA
-- ========================================
INSERT INTO products (name, brand, price, original_price, image, images, badge, color, sizes, description, details, collection, is_new) VALUES
(
    'Classic Oversized Tee',
    'SYRA',
    1299.00,
    1599.00,
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    '["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", "https://images.unsplash.com/photo-1622445275576-721325763afe?w=500"]',
    'BESTSELLER',
    'White',
    '["S", "M", "L", "XL", "XXL"]',
    'Premium cotton oversized tee with a relaxed fit. Perfect for everyday wear.',
    '{"fabric": "100% Premium Cotton", "gsm": "220 GSM", "fit": "Oversized"}',
    'basics',
    TRUE
),
(
    'Midnight Black Hoodie',
    'SYRA',
    2499.00,
    2999.00,
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    '["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"]',
    'NEW',
    'Black',
    '["S", "M", "L", "XL"]',
    'Ultra-soft fleece hoodie with kangaroo pocket. Your go-to comfort piece.',
    '{"fabric": "Cotton Blend Fleece", "gsm": "320 GSM", "fit": "Regular"}',
    'hoodies',
    TRUE
),
(
    'Vintage Wash Joggers',
    'SYRA',
    1899.00,
    NULL,
    'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500',
    '["https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500"]',
    NULL,
    'Grey',
    '["S", "M", "L", "XL"]',
    'Comfortable joggers with vintage wash finish. Elastic waist with drawstring.',
    '{"fabric": "French Terry", "gsm": "280 GSM", "fit": "Relaxed"}',
    'bottoms',
    FALSE
),
(
    'Graphic Print Tee - Urban',
    'SYRA',
    1499.00,
    1799.00,
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500',
    '["https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500"]',
    'LIMITED',
    'Navy',
    '["S", "M", "L", "XL"]',
    'Bold graphic print on premium cotton. Stand out from the crowd.',
    '{"fabric": "100% Cotton", "gsm": "200 GSM", "fit": "Regular"}',
    'graphics',
    TRUE
),
(
    'Essential Crew Neck',
    'SYRA',
    999.00,
    NULL,
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500',
    '["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500"]',
    NULL,
    'Beige',
    '["S", "M", "L", "XL", "XXL"]',
    'Everyday essential crew neck tee. Soft and breathable.',
    '{"fabric": "Cotton Jersey", "gsm": "180 GSM", "fit": "Regular"}',
    'basics',
    FALSE
),
(
    'Premium Zip Hoodie',
    'SYRA',
    2799.00,
    3299.00,
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500',
    '["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"]',
    'TRENDING',
    'Olive',
    '["S", "M", "L", "XL"]',
    'Full-zip hoodie with metal hardware. Premium quality construction.',
    '{"fabric": "Heavy Cotton Fleece", "gsm": "350 GSM", "fit": "Regular"}',
    'hoodies',
    TRUE
),
(
    'Relaxed Cargo Pants',
    'SYRA',
    2199.00,
    NULL,
    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500',
    '["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"]',
    'NEW',
    'Khaki',
    '["S", "M", "L", "XL"]',
    'Utility cargo pants with multiple pockets. Functional street style.',
    '{"fabric": "Cotton Twill", "gsm": "260 GSM", "fit": "Relaxed"}',
    'bottoms',
    TRUE
),
(
    'Acid Wash Denim Jacket',
    'SYRA',
    3499.00,
    3999.00,
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    '["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"]',
    'EXCLUSIVE',
    'Blue',
    '["S", "M", "L", "XL"]',
    'Vintage-inspired acid wash denim jacket. Statement outerwear piece.',
    '{"fabric": "100% Denim", "gsm": "400 GSM", "fit": "Regular"}',
    'outerwear',
    FALSE
);
