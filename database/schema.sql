-- FitIQ Database Schema
-- Focuses on clothing/footwear specifications, user physical measurements, size charts, recommendations, and purchase/return tracking.

-- Enable uuid-ossp extension for UUID generation if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users table (for retail customers and admin dashboard users)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    role VARCHAR(50) DEFAULT 'customer', -- 'customer', 'admin', 'merchant'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Products Table (E-commerce merchandise catalog)
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sku VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL, -- 'shirts', 'pants', 'shoes', 'dresses', etc.
    gender VARCHAR(50) NOT NULL, -- 'men', 'women', 'unisex', 'kids'
    description TEXT,
    base_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Product Size Variants
CREATE TABLE IF NOT EXISTS product_sizes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    size_code VARCHAR(20) NOT NULL, -- 'XS', 'S', 'M', 'L', 'XL', '32x34', '9.5'
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    sku_variant VARCHAR(100) UNIQUE,
    UNIQUE(product_id, size_code)
);

-- 4. Product Size Measurement Charts (Detailed garments dimensions)
-- Used by the AI sizing algorithm to map user dimensions to specific garment specs
CREATE TABLE IF NOT EXISTS product_measurements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_size_id UUID NOT NULL REFERENCES product_sizes(id) ON DELETE CASCADE,
    measurement_type VARCHAR(50) NOT NULL, -- 'chest', 'waist', 'hips', 'inseam', 'sleeve_length', 'shoulder_width', 'foot_length'
    value_cm DECIMAL(6, 2) NOT NULL, -- measurements in centimeters
    tolerance_cm DECIMAL(4, 2) DEFAULT 0.50, -- allowable variance in manufacturing
    UNIQUE(product_size_id, measurement_type)
);

-- 5. Customer Body Profile (User measurements)
CREATE TABLE IF NOT EXISTS customer_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    height_cm DECIMAL(5, 2),
    weight_kg DECIMAL(5, 2),
    chest_cm DECIMAL(5, 2),
    waist_cm DECIMAL(5, 2),
    hips_cm DECIMAL(5, 2),
    shoulder_cm DECIMAL(5, 2),
    inseam_cm DECIMAL(5, 2),
    foot_length_cm DECIMAL(5, 2),
    gender VARCHAR(50), -- Preferred fit style category (e.g. men's sizing vs women's)
    preferred_fit VARCHAR(50) DEFAULT 'regular', -- 'tight', 'regular', 'loose'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. AI Sizing Recommendation Log
-- Logs every time the FitIQ sizing widget suggests a size
CREATE TABLE IF NOT EXISTS sizing_recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- Nullable for anonymous guest users
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    session_id VARCHAR(255) NOT NULL, -- To track anonymous web sessions
    input_height_cm DECIMAL(5, 2),
    input_weight_kg DECIMAL(5, 2),
    input_chest_cm DECIMAL(5, 2),
    input_waist_cm DECIMAL(5, 2),
    input_hips_cm DECIMAL(5, 2),
    input_preferred_fit VARCHAR(50),
    recommended_size VARCHAR(20) NOT NULL,
    confidence_score DECIMAL(5, 2) NOT NULL, -- e.g., 0.95 (95% confidence)
    algorithm_version VARCHAR(50) DEFAULT 'v1.0-knn',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Purchases & Return Logs
-- Correlating purchases and returns to evaluate recommendation effectiveness
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    purchased_size VARCHAR(20) NOT NULL,
    recommendation_id UUID REFERENCES sizing_recommendations(id) ON DELETE SET NULL, -- Link to sizing suggestion
    order_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    price_paid DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'purchased', -- 'purchased', 'returned', 'exchanged'
    is_returned BOOLEAN DEFAULT FALSE,
    return_reason VARCHAR(100), -- 'too_small', 'too_large', 'poor_quality', 'not_as_pictured', 'other'
    return_date TIMESTAMP WITH TIME ZONE,
    customer_fit_feedback VARCHAR(50) -- 'runs_small', 'fits_perfect', 'runs_large'
);

-- Indexes for performance & analytical queries
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_recommendations_product ON sizing_recommendations(product_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);
CREATE INDEX idx_order_items_returned ON order_items(is_returned);
CREATE INDEX idx_product_measurements_size ON product_measurements(product_size_id);
