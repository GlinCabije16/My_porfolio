CREATE DATABASE IF NOT EXISTS angeline_portfolio
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'portfolio_user'@'localhost'
  IDENTIFIED BY 'change_this_password';

GRANT SELECT, INSERT ON angeline_portfolio.*
  TO 'portfolio_user'@'localhost';

FLUSH PRIVILEGES;

USE angeline_portfolio;

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_contact_email (email)
);