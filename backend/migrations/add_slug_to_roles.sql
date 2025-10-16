-- MySQL Migration: Add slug column to roles table
-- Run this in phpMyAdmin or MySQL Workbench

ALTER TABLE roles ADD COLUMN slug VARCHAR(50) UNIQUE AFTER name;

-- Update existing roles with slug values
UPDATE roles SET slug = 'admin' WHERE name = 'Admin';
UPDATE roles SET slug = 'manager' WHERE name = 'Manager';
UPDATE roles SET slug = 'sales' WHERE name = 'Sales';
UPDATE roles SET slug = 'stock' WHERE name = 'Stock';

-- Verify the changes
SELECT * FROM roles;
