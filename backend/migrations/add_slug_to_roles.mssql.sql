-- MSSQL Migration: Add slug column to roles table
-- Run this in SQL Server Management Studio (SSMS)

-- Add slug column
ALTER TABLE roles ADD slug VARCHAR(50) NULL;

-- Update existing roles with slug values
UPDATE roles SET slug = 'admin' WHERE name = 'Admin';
UPDATE roles SET slug = 'manager' WHERE name = 'Manager';
UPDATE roles SET slug = 'sales' WHERE name = 'Sales';
UPDATE roles SET slug = 'stock' WHERE name = 'Stock';

-- Add unique constraint
ALTER TABLE roles ADD CONSTRAINT UQ_roles_slug UNIQUE (slug);

-- Verify the changes
SELECT * FROM roles;
