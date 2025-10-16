-- Migration: Fix Schema Consistency
-- Date: 2025-10-16
-- Purpose: Rename columns to match migration schema

-- ================================================================
-- 1. Rename 'pin' to 'pin_hash' in users table
-- ================================================================
ALTER TABLE `users` 
CHANGE COLUMN `pin` `pin_hash` VARCHAR(255) NOT NULL;

-- ================================================================
-- 2. Rename product columns to match migration
-- ================================================================
-- barcode -> sku
ALTER TABLE `products`
CHANGE COLUMN `barcode` `sku` VARCHAR(100) NULL DEFAULT NULL;

-- cost_price -> cost
ALTER TABLE `products`
CHANGE COLUMN `cost_price` `cost` DECIMAL(12,2) NOT NULL DEFAULT 0.00;

-- selling_price -> price  
ALTER TABLE `products`
CHANGE COLUMN `selling_price` `price` DECIMAL(12,2) NOT NULL DEFAULT 0.00;

-- stock_qty -> stock
ALTER TABLE `products`
CHANGE COLUMN `stock_qty` `stock` INT NOT NULL DEFAULT 0;

-- min_stock (keep as is)

-- image_url -> (will be moved to product_images table)

-- ================================================================
-- 3. Add missing columns to products
-- ================================================================
-- Add unit column if not exists (already exists)
-- ALTER TABLE `products` ADD COLUMN `unit` VARCHAR(50) DEFAULT 'piece' AFTER `stock`;

-- ================================================================
-- 4. Update order_items to match new product schema
-- ================================================================
-- order_items already references product_id and product_name
-- No changes needed

-- ================================================================
-- 5. Add missing columns to users (if needed)
-- ================================================================
-- branch_id (for multi-branch support in future)
ALTER TABLE `users`
ADD COLUMN `branch_id` INT NULL DEFAULT NULL AFTER `role_id`;

-- ================================================================
-- 6. Update categories (add parent_id for sub-categories)
-- ================================================================
ALTER TABLE `categories`
ADD COLUMN `parent_id` INT NULL DEFAULT NULL AFTER `description`,
ADD CONSTRAINT `fk_categories_parent` 
  FOREIGN KEY (`parent_id`) REFERENCES `categories`(`id`) ON DELETE SET NULL;

-- ================================================================
-- 7. Update indexes
-- ================================================================
-- products.sku (already unique)
-- Add index on products.name for search
ALTER TABLE `products`
ADD INDEX `idx_name` (`name`);

-- Add index on users.is_active
ALTER TABLE `users`
ADD INDEX `idx_is_active` (`is_active`);

-- Add index on orders.customer_phone for search
ALTER TABLE `orders`
ADD INDEX `idx_customer_phone` (`customer_phone`);

-- ================================================================
-- 8. Add CHECK constraints (MySQL 8.0.16+)
-- ================================================================
-- Ensure cost <= price
ALTER TABLE `products`
ADD CONSTRAINT `chk_product_price` CHECK (`cost` <= `price`);

-- Ensure stock >= 0
ALTER TABLE `products`
ADD CONSTRAINT `chk_product_stock` CHECK (`stock` >= 0);

-- Ensure discount <= subtotal in orders
ALTER TABLE `orders`
ADD CONSTRAINT `chk_order_discount` CHECK (`discount` <= `subtotal`);

-- ================================================================
-- DONE! Schema is now consistent with migrations
-- ================================================================
