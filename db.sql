-- CREATE TABLE ProductCategories (
--     Category_ID INT AUTO_INCREMENT PRIMARY KEY,
--     Category_Name VARCHAR(255) NOT NULL,
--     Description TEXT NULL
-- );

-- CREATE TABLE MaterialCategories (
--     Category_ID INT AUTO_INCREMENT PRIMARY KEY,
--     Category_Name VARCHAR(255) NOT NULL,
--     Description TEXT NULL
-- );

-- CREATE TABLE Materials (
--     Material_ID INT AUTO_INCREMENT PRIMARY KEY,
--     Material_Name VARCHAR(255) NOT NULL,
--     Material_Category_ID INT NOT NULL,
--     FOREIGN KEY (Material_Category_ID) REFERENCES MaterialCategories(Category_ID)
-- );

-- CREATE TABLE Products_Components (
--     ID INT AUTO_INCREMENT PRIMARY KEY,
--     Product_Name VARCHAR(255) NOT NULL,
--     Quantity INT NOT NULL,
--     Weight DECIMAL(10,2) NULL,
--     ProductCategory_ID INT NULL,
--     Level INT NOT NULL,
--     Parent_ID INT NULL,
--     Is_Lowest_Hierarchy BOOLEAN NOT NULL,
    
--     Material_ID INT NULL,
--     Total_Quantity_MCF DECIMAL(10,2) NULL,
--     Image VARCHAR(2(55) NULL,
    
--     FOREIGN KEY (Parent_ID) REFERENCES Products_Components(ID),
--     FOREIGN KEY (Material_ID) REFERENCES Materials(Material_ID),
--     FOREIGN KEY (ProductCategory_ID) REFERENCES ProductCategories(Category_ID)
-- );

-- Create MaterialCategories table first
CREATE TABLE MaterialCategories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- Create ProductCategories table
CREATE TABLE ProductCategories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- Create Materials table
CREATE TABLE Materials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES MaterialCategories(id)
);

-- Create Products table
CREATE TABLE Products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(255) NOT NULL,
    product_image VARCHAR(255),
    product_category_id INT NOT NULL,
    product_weight FLOAT,
    product_quantity INT,
    total_quantity_mcf INT,
    is_lowest_hierarchy BOOLEAN NOT NULL,
    material_id INT,
    FOREIGN KEY (product_category_id) REFERENCES ProductCategories(id),
    FOREIGN KEY (material_id) REFERENCES Materials(id)
);

-- Create Components table
CREATE TABLE Components (
    id INT AUTO_INCREMENT PRIMARY KEY,
    level INT NOT NULL,
    parent_id INT NOT NULL,
    component_name VARCHAR(255) NOT NULL,
    weight FLOAT,
    quantity INT,
    total_quantity_mcf INT,
    is_lowest_hierarchy BOOLEAN NOT NULL,
    material_id INT,
    FOREIGN KEY (parent_id) REFERENCES Products(id), -- Can reference either Products or Components
    FOREIGN KEY (material_id) REFERENCES Materials(id)
);

-- -- Create Simulations table with company_id
-- CREATE TABLE Simulations (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(255) NOT NULL,
--     product_id INT,
--     component_id INT,
--     material_id INT,
--     -- company_id INT,
--     emission_level FLOAT,
--     FOREIGN KEY (product_id) REFERENCES Products(id),
--     FOREIGN KEY (component_id) REFERENCES Components(id),
--     FOREIGN KEY (material_id) REFERENCES Materials(id),
--     -- FOREIGN KEY (company_id) REFERENCES Companies(id)
-- );

-- Create Simulations table with the necessary fields
CREATE TABLE Simulations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    product_id INT,
    company_id INT,
    componentOriginalData JSON NOT NULL,
    componentAdjustedData JSON NOT NULL,
    materialOriginalData JSON NOT NULL,
    materialAdjustedData JSON NOT NULL,
    components JSON NOT NULL,
    FOREIGN KEY (product_id) REFERENCES Products(id),
    FOREIGN KEY (company_id) REFERENCES CompanyProfiles(id)
);
-- adding more foreign keys?


CREATE TABLE Companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    -- name VARCHAR(255) NOT NULL UNIQUE,
    logo BLOB,
    website VARCHAR(2048),
    address VARCHAR(255),

    -- to be implemented
    -- CONSTRAINT uc_Companies_name UNIQUE (name) -- Ensures company names are unique
);

