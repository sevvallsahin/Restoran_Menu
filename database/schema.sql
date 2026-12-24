SET NAMES utf8mb4;
CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(190) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL, role ENUM('member','admin') NOT NULL DEFAULT 'member', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE categories (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL UNIQUE) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE dishes (id INT AUTO_INCREMENT PRIMARY KEY, category_id INT NOT NULL, name VARCHAR(120) NOT NULL, description VARCHAR(255) NOT NULL DEFAULT '', price DECIMAL(10,2) NOT NULL, image VARCHAR(255) DEFAULT NULL, available BOOLEAN NOT NULL DEFAULT TRUE, FOREIGN KEY(category_id) REFERENCES categories(id)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE orders (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, table_number VARCHAR(20) NOT NULL, status ENUM('received','preparing','served') NOT NULL DEFAULT 'received', total DECIMAL(10,2) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(user_id) REFERENCES users(id)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE order_items (id INT AUTO_INCREMENT PRIMARY KEY, order_id INT NOT NULL, dish_id INT NOT NULL, dish_name VARCHAR(120) NOT NULL, quantity INT NOT NULL, unit_price DECIMAL(10,2) NOT NULL, FOREIGN KEY(order_id) REFERENCES orders(id), FOREIGN KEY(dish_id) REFERENCES dishes(id)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
INSERT INTO categories (name) VALUES ('Başlangıçlar'),('Ana yemekler'),('Tatlılar'),('İçecekler');
INSERT INTO dishes (category_id,name,description,price) VALUES (1,'Günün çorbası','Mevsim sebzeleri ve taze otlarla.',125),(1,'Çıtır kabak','Sarımsaklı yoğurt ve dereotu ile.',180),(2,'Izgara köfte','Fırın patates ve köz sebzelerle.',345),(2,'Mantarlı makarna','Krema, parmesan ve taze mantar.',310),(2,'Akdeniz salatası','Mevsim yeşillikleri, peynir ve zeytin.',260),(3,'San Sebastian','Ormanı meyveleri sosuyla.',190),(3,'Sütlaç','Fırında, tarçın dokunuşuyla.',150),(4,'Ev yapımı limonata','Taze limon ve nane ile.',95),(4,'Türk kahvesi','Geleneksel sunumuyla.',85);
UPDATE dishes SET image='menu/kofte.png' WHERE name='Izgara köfte';
INSERT INTO dishes (category_id,name,description,price,image) VALUES
(1,'Kremalı mantar çorbası','Taze mantar ve krema ile.',155,'menu/mantar-corbasi.png'),
(2,'Domatesli fesleğenli makarna','Domates sosu ve taze fesleğenle.',295,'menu/domates-makarna.png'),
(2,'Tavuklu Akdeniz salatası','Izgara tavuk, yeşillikler, peynir ve zeytin.',325,'menu/tavuk-salata.png'),
(2,'Izgara tavuk','Izgara sebzeler eşliğinde.',360,'menu/izgara-tavuk.png'),
(3,'Antep fıstıklı cheesecake','Antep fıstığı ile hazırlanan cheesecake.',220,'menu/fistikli-cheesecake.png');
