const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.error('--- LỖI KẾT NỐI ---');
        console.error('Mã lỗi:', err.code);
        console.error('Chi tiết:', err.message);
        console.error('-------------------');
        process.exit(1);
    }

    const query = `
        INSERT INTO users (username, password, full_name) 
        VALUES ('admin', 'admin123', 'Administrator')
        ON DUPLICATE KEY UPDATE username=username;
    `;

    db.query(query, (err) => {
        if (err) console.error('Lỗi thêm user:', err.message);
        else console.log('Đã tạo tài khoản test: admin / admin123');
        db.end();
    });
});
