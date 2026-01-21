CREATE DATABASE silfra_smartserve;

USE silfra_smartserve;

CREATE TABLE IF NOT EXISTS foods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    price INT,
    image TEXT
);

INSERT INTO foods (title, price, image) VALUES
('Burger', 50, 'burger.jpg'),
('Pizza', 200, 'pizza.jpg'),
('Biryani', 250, 'biryani.jpg');
