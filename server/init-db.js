const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function init() {
    // 1. Kết nối không chọn Database để tạo DB trước
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
    });

    try {
        console.log('--- ĐANG KHỞI TẠO DATABASE ---');

        // 2. Tạo Database
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'devlog_db'}\`;`);
        console.log(`- Đã tạo/kiểm tra database: ${process.env.DB_NAME || 'devlog_db'}`);

        await connection.query(`USE \`${process.env.DB_NAME || 'devlog_db'}\`;`);

        // 3. Đọc và chạy schema.sql
        const schemaPath = path.join(__dirname, '..', 'schema.sql');
        if (fs.existsSync(schemaPath)) {
            const schema = fs.readFileSync(schemaPath, 'utf8');
            // Cắt các câu lệnh SQL theo dấu chấm phẩy
            const queries = schema.split(';').filter(query => query.trim() !== '');

            for (let q of queries) {
                await connection.query(q);
            }
            console.log('- Đã khởi tạo các bảng từ schema.sql');
        } else {
            console.error('- Không tìm thấy file schema.sql tại:', schemaPath);
        }

        // 4. Seed user admin
        const seedQuery = `
            INSERT INTO users (username, password, full_name) 
            VALUES ('admin', 'admin123', 'Administrator')
            ON DUPLICATE KEY UPDATE username=username;
        `;
        await connection.query(seedQuery);
        console.log('- Đã tạo tài khoản admin: admin / admin123');

        console.log('--- HOÀN THÀNH SETUP ---');
        console.log('Giờ cậu có thể chạy: node server.js');

    } catch (err) {
        console.error('--- LỖI SETUP ---');
        if (err.code === 'ECONNREFUSED') {
            console.error('Mã lỗi: ECONNREFUSED');
            console.error('\nLƯU Ý QUAN TRỌNG:');
            console.error('Cậu chưa BẬT MySQL server rồi!');
            console.error('Hãy mở XAMPP và bấm Start vào mục MySQL, sau đó chạy lại lệnh này nhé.');
        } else {
            console.error('Mã lỗi:', err.code);
            console.error('Chi tiết:', err.message);
            console.log('\nLưu ý: Kiểm tra lại password trong .env nếu lỗi Access Denied.');
        }
    } finally {
        await connection.end();
    }
}

init();
