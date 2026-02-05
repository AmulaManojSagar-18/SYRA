-- Migration: Add mode_tag column to products table
-- Run this file to add the mode_tag column

USE syra_db;

-- Add mode_tag column if it doesn't exist
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS mode_tag ENUM('essentials', 'luxury', 'layers', 'workmode') DEFAULT NULL;

-- Add index for mode_tag for faster queries
CREATE INDEX IF NOT EXISTS idx_products_mode_tag ON products(mode_tag);

-- Update existing products with appropriate mode tags based on their characteristics

-- Essentials: Basic tees, everyday wear
UPDATE products 
SET mode_tag = 'essentials' 
WHERE category IN ('Tees') 
   OR collection = 'basics'
   OR name LIKE '%Essential%'
   OR name LIKE '%Basic%';

-- Luxury: Premium pieces, high-quality items
UPDATE products 
SET mode_tag = 'luxury' 
WHERE badge = 'EXCLUSIVE' 
   OR badge = 'LIMITED'
   OR price > 3500
   OR name LIKE '%Premium%'
   OR name LIKE '%Seamless%';

-- Layers: Outerwear, hoodies, jackets
UPDATE products 
SET mode_tag = 'layers' 
WHERE category IN ('Outerwear', 'Hoodies')
   OR name LIKE '%Jacket%'
   OR name LIKE '%Hoodie%'
   OR name LIKE '%Puffer%'
   OR name LIKE '%Layer%';

-- Work Mode: Tailored, professional pieces
UPDATE products 
SET mode_tag = 'workmode' 
WHERE name LIKE '%Cargo%'
   OR name LIKE '%Fit%'
   OR category = 'Bottoms';

-- For products that still don't have a mode, assign based on category
UPDATE products SET mode_tag = 'essentials' WHERE mode_tag IS NULL AND category = 'Tees';
UPDATE products SET mode_tag = 'layers' WHERE mode_tag IS NULL AND category = 'Hoodies';
UPDATE products SET mode_tag = 'layers' WHERE mode_tag IS NULL AND category = 'Outerwear';
UPDATE products SET mode_tag = 'workmode' WHERE mode_tag IS NULL AND category = 'Bottoms';
UPDATE products SET mode_tag = 'essentials' WHERE mode_tag IS NULL AND category = 'Accessories';

SELECT 'Migration completed successfully!' AS status;
SELECT mode_tag, COUNT(*) as count FROM products GROUP BY mode_tag;
