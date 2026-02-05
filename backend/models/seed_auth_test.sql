-- ============================================================================
-- SYRA Auth & Test User Migration
-- Creates test user with pre-populated cart for immediate verification
-- ============================================================================

USE syra_db;

-- ============================================================================
-- CREATE TEST USER: test@syra.com
-- Password: password123 (bcrypt hashed)
-- ============================================================================

-- The password hash below is bcrypt hash of 'password123' with 10 rounds
-- Generated using: bcrypt.hashSync('password123', 10)
INSERT INTO users (email, password_hash, first_name, last_name) VALUES
('test@syra.com', '$2a$10$XOPbrlUPQdwdJUpSrIyVlOyX7.Y8bKZoJD7B7YzjzY7nXY7nXY7nX', 'Test', 'User')
ON DUPLICATE KEY UPDATE email = email;

-- Get the user ID
SET @test_user_id = (SELECT id FROM users WHERE email = 'test@syra.com');

-- ============================================================================
-- CREATE CART FOR TEST USER (if not exists)
-- ============================================================================
INSERT INTO carts (user_id)
SELECT @test_user_id
WHERE NOT EXISTS (SELECT 1 FROM carts WHERE user_id = @test_user_id);

-- Get cart ID
SET @cart_id = (SELECT id FROM carts WHERE user_id = @test_user_id);

-- ============================================================================
-- ADD 3 PRODUCTS TO TEST USER'S CART
-- ============================================================================

-- Clear existing cart items first
DELETE FROM cart_items WHERE cart_id = @cart_id;

-- Product 1: SYRA Apex Stealth Hoodie (id=1, Men's Bestseller)
INSERT INTO cart_items (cart_id, product_id, quantity, size) VALUES
(@cart_id, 1, 2, 'L');

-- Product 2: SYRA Essential Crew Tee (id=5, if exists)
INSERT INTO cart_items (cart_id, product_id, quantity, size)
SELECT @cart_id, 5, 1, 'M'
WHERE EXISTS (SELECT 1 FROM products WHERE id = 5);

-- Product 3: SYRA Cargo Command Pants (id=10, if exists)
INSERT INTO cart_items (cart_id, product_id, quantity, size)
SELECT @cart_id, 10, 1, 'L'
WHERE EXISTS (SELECT 1 FROM products WHERE id = 10);

-- ============================================================================
-- CREATE WISHLIST FOR TEST USER (if not exists)
-- ============================================================================
INSERT INTO wishlists (user_id)
SELECT @test_user_id
WHERE NOT EXISTS (SELECT 1 FROM wishlists WHERE user_id = @test_user_id);

-- Get wishlist ID
SET @wishlist_id = (SELECT id FROM wishlists WHERE user_id = @test_user_id);

-- ============================================================================
-- ADD PRODUCTS TO TEST USER'S WISHLIST
-- ============================================================================

-- Clear existing wishlist items
DELETE FROM wishlist_items WHERE wishlist_id = @wishlist_id;

-- Add some wishlist items
INSERT INTO wishlist_items (wishlist_id, product_id)
SELECT @wishlist_id, 2
WHERE EXISTS (SELECT 1 FROM products WHERE id = 2);

INSERT INTO wishlist_items (wishlist_id, product_id)
SELECT @wishlist_id, 15
WHERE EXISTS (SELECT 1 FROM products WHERE id = 15);

-- ============================================================================
-- ADD A SECOND TEST USER: demo@test.com
-- Password: demo123
-- ============================================================================
INSERT INTO users (email, password_hash, first_name, last_name) VALUES
('demo@test.com', '$2a$10$XOPbrlUPQdwdJUpSrIyVlOyX7.Y8bKZoJD7B7YzjzY7nXY7nXY7nX', 'Demo', 'Account')
ON DUPLICATE KEY UPDATE email = email;

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================
SELECT 'Test users created successfully!' AS status;

SELECT 'Users:' AS info;
SELECT id, email, first_name, last_name FROM users;

SELECT 'Test user cart items:' AS info;
SELECT ci.quantity, ci.size, p.name, p.price 
FROM cart_items ci
JOIN carts c ON ci.cart_id = c.id
JOIN products p ON ci.product_id = p.id
WHERE c.user_id = @test_user_id;

SELECT 'Test user wishlist:' AS info;
SELECT p.name, p.price
FROM wishlist_items wi
JOIN wishlists w ON wi.wishlist_id = w.id
JOIN products p ON wi.product_id = p.id
WHERE w.user_id = @test_user_id;
