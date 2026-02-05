const { pool } = require('../config/db');

// ========================================
// GET ALL PRODUCTS
// ========================================
const getAllProducts = async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM products ORDER BY created_at DESC');
        const products = rows.map(transformProduct);

        res.json({
            success: true,
            data: products,
            count: products.length
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// GET TRENDING PRODUCTS (Bestsellers + High engagement)
// ========================================
const getTrendingProducts = async (req, res) => {
    try {
        const { gender, limit } = req.query;
        const productLimit = Math.min(parseInt(limit) || 20, 20); // Max 20

        let query = `SELECT * FROM products 
       WHERE (badge IN ('BESTSELLER', 'TRENDING', 'HOT') OR is_new = TRUE)`;

        const params = [];

        // Add gender filter if provided
        if (gender && (gender === 'Men' || gender === 'Women')) {
            query += ` AND gender = ?`;
            params.push(gender);
        }

        query += ` ORDER BY created_at DESC LIMIT ${productLimit}`;

        const [rows] = await pool.execute(query, params);
        const products = rows.map(transformProduct);

        res.json({
            success: true,
            data: products,
            count: products.length,
            section: 'trending',
            filter: gender || 'all'
        });
    } catch (error) {
        console.error('Error fetching trending products:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// GET FEATURED PRODUCTS (For Bento Grid)
// ========================================
const getFeaturedProducts = async (req, res) => {
    try {
        // Get products grouped by collection for the bento grid
        const [rows] = await pool.execute(
            `SELECT * FROM products 
       WHERE badge IS NOT NULL OR is_new = TRUE
       ORDER BY 
         CASE 
           WHEN badge = 'EXCLUSIVE' THEN 1
           WHEN badge = 'LIMITED' THEN 2
           WHEN badge = 'BESTSELLER' THEN 3
           WHEN badge = 'TRENDING' THEN 4
           WHEN badge = 'NEW' THEN 5
           ELSE 6
         END
       LIMIT 8`
        );
        const products = rows.map(transformProduct);

        // Group into featured categories for bento grid
        const featured = {
            hero: products[0] || null,
            secondary: products.slice(1, 3),
            grid: products.slice(3, 7),
            highlight: products[7] || null
        };

        res.json({
            success: true,
            data: featured,
            allProducts: products,
            count: products.length,
            section: 'featured'
        });
    } catch (error) {
        console.error('Error fetching featured products:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// GET NEW ARRIVALS
// ========================================
const getNewArrivals = async (req, res) => {
    try {
        const [rows] = await pool.execute(
            `SELECT * FROM products 
       WHERE is_new = TRUE OR badge = 'NEW'
       ORDER BY created_at DESC LIMIT 20`
        );
        const products = rows.map(transformProduct);

        res.json({
            success: true,
            data: products,
            count: products.length,
            section: 'new-arrivals'
        });
    } catch (error) {
        console.error('Error fetching new arrivals:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// GET PRODUCTS BY GENDER AND CATEGORY
// For the dynamic Men/Women gallery
// ========================================
const getProductsByGenderAndCategory = async (req, res) => {
    try {
        const { gender, category } = req.query;

        // Build dynamic query
        let query = 'SELECT * FROM products WHERE 1=1';
        const params = [];

        if (gender && (gender === 'Men' || gender === 'Women')) {
            query += ' AND gender = ?';
            params.push(gender);
        }

        if (category && ['Hoodies', 'Tees', 'Bottoms', 'Outerwear', 'Accessories'].includes(category)) {
            query += ' AND category = ?';
            params.push(category);
        }

        query += ' ORDER BY created_at DESC LIMIT 20';

        const [rows] = await pool.execute(query, params);
        const products = rows.map(transformProduct);

        res.json({
            success: true,
            data: products,
            count: products.length,
            filters: { gender, category }
        });
    } catch (error) {
        console.error('Error fetching products by gender/category:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// GET PRODUCT BY ID
// ========================================
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);

        if (rows.length === 0) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }

        res.json({
            success: true,
            data: transformProduct(rows[0])
        });
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// SEARCH PRODUCTS
// ========================================
const searchProducts = async (req, res) => {
    try {
        const { query } = req.query;

        if (!query) {
            return res.json({ success: true, data: [] });
        }

        const searchTerm = `%${query}%`;
        const [rows] = await pool.execute(
            `SELECT * FROM products 
       WHERE name LIKE ? OR description LIKE ? OR brand LIKE ? OR color LIKE ?
       ORDER BY created_at DESC`,
            [searchTerm, searchTerm, searchTerm, searchTerm]
        );

        const products = rows.map(transformProduct);

        res.json({
            success: true,
            data: products,
            count: products.length,
            query: query
        });
    } catch (error) {
        console.error('Error searching products:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// GET PRODUCTS BY COLLECTION
// ========================================
const getProductsByCollection = async (req, res) => {
    try {
        const { collection } = req.params;
        const [rows] = await pool.execute(
            'SELECT * FROM products WHERE collection = ? ORDER BY created_at DESC',
            [collection]
        );

        const products = rows.map(transformProduct);

        res.json({
            success: true,
            data: products,
            count: products.length,
            collection: collection
        });
    } catch (error) {
        console.error('Error fetching collection:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// GET PRODUCTS BY MODE (Match the Mode feature)
// Supports: essentials, luxury, layers, workmode
// ========================================
const getProductsByMode = async (req, res) => {
    try {
        const { mode, gender } = req.query;

        // Validate mode
        const validModes = ['essentials', 'luxury', 'layers', 'workmode'];
        if (!mode || !validModes.includes(mode)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid mode. Valid modes are: essentials, luxury, layers, workmode'
            });
        }

        // Build dynamic query
        let query = 'SELECT * FROM products WHERE mode_tag = ?';
        const params = [mode];

        // Optional gender filter
        if (gender && (gender === 'Men' || gender === 'Women')) {
            query += ' AND gender = ?';
            params.push(gender);
        }

        query += ' ORDER BY created_at DESC LIMIT 20';

        const [rows] = await pool.execute(query, params);
        const products = rows.map(transformProduct);

        // Mode metadata for frontend
        const modeInfo = {
            essentials: {
                title: 'Elevated Essentials',
                subtitle: 'Wardrobe staples that define your everyday style',
                accentText: 'Elevated'
            },
            luxury: {
                title: 'Quiet Luxury',
                subtitle: 'Premium pieces that speak for themselves',
                accentText: 'Quiet'
            },
            layers: {
                title: 'Smart Layers',
                subtitle: 'Master the art of layering',
                accentText: 'Smart'
            },
            workmode: {
                title: 'Work Mode',
                subtitle: 'Professional style that commands respect',
                accentText: 'Work'
            }
        };

        res.json({
            success: true,
            data: products,
            count: products.length,
            mode: mode,
            modeInfo: modeInfo[mode],
            filters: { mode, gender }
        });
    } catch (error) {
        console.error('Error fetching products by mode:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========================================
// HELPER: Transform DB row to frontend format
// ========================================
const transformProduct = (row) => {
    // Generate category label based on badge
    const categoryLabel = row.badge || (row.is_new ? 'NEW' : null);

    return {
        id: row.id,
        name: row.name,
        brand: row.brand,
        price: parseFloat(row.price),
        originalPrice: row.original_price ? parseFloat(row.original_price) : undefined,
        image: row.image,
        images: parseJSON(row.images) || [row.image],
        imageHover: parseJSON(row.images)?.[1] || undefined,
        badge: row.badge || undefined,
        categoryLabel: categoryLabel,
        color: row.color || undefined,
        sizes: parseJSON(row.sizes) || ['S', 'M', 'L', 'XL'],
        description: row.description || undefined,
        details: parseJSON(row.details) || undefined,
        sizeAndFit: row.size_and_fit || undefined,
        compositionCare: row.composition_care || undefined,
        deliveryReturns: row.delivery_returns || undefined,
        coins: row.coins || 0,
        isNew: Boolean(row.is_new),
        collection: row.collection || undefined,
        gender: row.gender || undefined,
        category: row.category || undefined,
        modeTag: row.mode_tag || undefined
    };
};

// Helper to safely parse JSON
const parseJSON = (value) => {
    if (!value) return null;
    if (typeof value === 'object') return value;
    try {
        return JSON.parse(value);
    } catch {
        return null;
    }
};

// ========================================
// ADD NEW PRODUCT (Admin Only)
// ========================================
const addProduct = async (req, res) => {
    try {
        const {
            name,
            brand = 'SYRA',
            price,
            originalPrice,
            image,
            images,
            badge,
            color,
            sizes,
            description,
            details,
            collection,
            isNew = false,
            gender,
            category,
            modeTag,
            coins = 0
        } = req.body;

        // Validate required fields
        if (!name || !price || !image || !gender || !category) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: name, price, image, gender, category'
            });
        }

        // Prepare values for insertion
        const productData = {
            name,
            brand,
            price: parseFloat(price),
            original_price: originalPrice ? parseFloat(originalPrice) : null,
            image,
            images: JSON.stringify(images || [image]),
            badge: badge || null,
            color: color || null,
            sizes: JSON.stringify(sizes || ['S', 'M', 'L', 'XL']),
            description: description || null,
            details: details ? JSON.stringify(details) : null,
            collection: collection || category.toLowerCase(),
            is_new: isNew ? 1 : 0,
            gender,
            category,
            mode_tag: modeTag || 'essentials',
            coins: parseInt(coins) || 0
        };

        const query = `
            INSERT INTO products (
                name, brand, price, original_price, image, images, badge, color, 
                sizes, description, details, collection, is_new, gender, category, 
                mode_tag, coins
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            productData.name,
            productData.brand,
            productData.price,
            productData.original_price,
            productData.image,
            productData.images,
            productData.badge,
            productData.color,
            productData.sizes,
            productData.description,
            productData.details,
            productData.collection,
            productData.is_new,
            productData.gender,
            productData.category,
            productData.mode_tag,
            productData.coins
        ];

        const [result] = await pool.execute(query, values);

        // Fetch the created product
        const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [result.insertId]);
        const newProduct = transformProduct(rows[0]);

        console.log(`[Admin] Product created: ${name} (ID: ${result.insertId})`);

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: newProduct
        });
    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    searchProducts,
    getProductsByCollection,
    getTrendingProducts,
    getFeaturedProducts,
    getNewArrivals,
    getProductsByGenderAndCategory,
    getProductsByMode,
    addProduct
};
