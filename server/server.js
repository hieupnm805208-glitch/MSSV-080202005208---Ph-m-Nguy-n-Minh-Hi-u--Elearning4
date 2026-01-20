const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.error('--- LỖI KẾT NỐI MYSQL ---');
        console.error('Mã lỗi:', err.code);
        console.error('Chi tiết:', err.message);
        console.error('--------------------------');
        return;
    }
    console.log('Đã kết nối MySQL thành công!');
});

// --- API Auth ---
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (err, results) => {
        if (err || results.length === 0) {
            return res.status(401).json({ success: false, message: 'Sai tài khoản hoặc mật khẩu' });
        }
        const user = results[0];
        res.json({
            token: 'mock-jwt-token',
            user: { id: user.id, username: user.username, full_name: user.full_name }
        });
    });
});

// --- API Blogs ---
app.get('/api/blogs', (req, res) => {
    const { q, sort } = req.query;
    let sql = 'SELECT * FROM blogs';
    let params = [];

    if (q) {
        sql += ' WHERE title LIKE ?';
        params.push(`%${q}%`);
    }

    if (sort === 'newest') sql += ' ORDER BY created_at DESC';
    else if (sort === 'oldest') sql += ' ORDER BY created_at ASC';
    else if (sort === 'az') sql += ' ORDER BY title ASC';

    db.query(sql, params, (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results);
    });
});

app.get('/api/blogs/:id', (req, res) => {
    db.query('SELECT * FROM blogs WHERE id = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Không tìm thấy bài viết' });
        res.json(results[0]);
    });
});

app.post('/api/blogs', (req, res) => {
    const { title, content, thumbnail, user_id } = req.body;
    db.query('INSERT INTO blogs (title, content, thumbnail, user_id) VALUES (?, ?, ?, ?)',
        [title, content, thumbnail, user_id || 1], (err, results) => {
            if (err) return res.status(500).json({ message: err.message });
            res.json({ id: results.insertId });
        });
});

app.put('/api/blogs/:id', (req, res) => {
    const { title, content, thumbnail } = req.body;
    db.query('UPDATE blogs SET title = ?, content = ?, thumbnail = ? WHERE id = ?',
        [title, content, thumbnail, req.params.id], (err) => {
            if (err) return res.status(500).json({ message: err.message });
            res.json({ success: true });
        });
});

app.delete('/api/blogs/:id', (req, res) => {
    db.query('DELETE FROM blogs WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json({ success: true });
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
