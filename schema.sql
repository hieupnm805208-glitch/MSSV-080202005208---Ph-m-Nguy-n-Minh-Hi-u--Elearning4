-- 1. Bảng Users (Để Login)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100)
);

-- 2. Bảng Blogs (Chứa bài viết)
CREATE TABLE blogs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    thumbnail VARCHAR(255), -- Lưu link ảnh upload
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INT, -- Liên kết với người viết
    FOREIGN KEY (user_id) REFERENCES users(id)
);
