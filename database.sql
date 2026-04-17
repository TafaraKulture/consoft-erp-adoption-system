-- Create database
CREATE DATABASE IF NOT EXISTS consoft_erp;
USE consoft_erp;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    department VARCHAR(100),
    role VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME
);

-- Modules table
CREATE TABLE modules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    module_name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    duration INT,
    content LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User progress table
CREATE TABLE user_progress (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    module_id INT NOT NULL,
    completion_status VARCHAR(20),
    started_at DATETIME,
    completed_at DATETIME,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (module_id) REFERENCES modules(id)
);

-- Scores table
CREATE TABLE scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    challenge_score INT,
    correct_answers INT,
    total_questions INT,
    attempt_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Login log table
CREATE TABLE login_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    login_time DATETIME,
    logout_time DATETIME,
    duration INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Insert demo users
INSERT INTO users (username, password, first_name, last_name, department, role) VALUES
('admin', MD5('admin123'), 'Admin', 'User', 'IT', 'Administrator'),
('john_doe', MD5('pass123'), 'John', 'Doe', 'Finance', 'Accountant'),
('jane_smith', MD5('pass123'), 'Jane', 'Smith', 'Warehouse', 'Manager'),
('mike_johnson', MD5('pass123'), 'Mike', 'Johnson', 'Sales', 'Executive');

-- Insert demo modules
INSERT INTO modules (module_name, category, duration, content) VALUES
('System Navigation', 'Finance', 15, 'Learn how to navigate the ERP system'),
('Data Entry Basics', 'Finance', 20, 'Master data entry techniques'),
('Inventory Management', 'Warehouse', 25, 'Understand inventory tracking'),
('Sales Processing', 'Sales', 18, 'Process sales orders efficiently');