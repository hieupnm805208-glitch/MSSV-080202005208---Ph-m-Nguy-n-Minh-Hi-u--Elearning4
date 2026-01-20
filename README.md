# DevLog 2025 - CMS Project

Dự án **DevLog 2025** là một hệ thống Quản trị nội dung (CMS) chuyên nghiệp được xây dựng trên nền tảng **Vue 3**. Hệ thống tập trung vào việc chuẩn hóa quy trình trao đổi dữ liệu, bảo mật và tối ưu hóa trải nghiệm người dùng.

## 📂 Sơ đồ tệp tin (Project Structure)

```text
Elearning4/
├── src/
│   ├── api/
│   │   ├── axios.ts       # Axios Interceptor (Security & Standardization)
│   │   └── blog.ts        # Blog API Services (CRUD, Upload)
│   ├── store/
│   │   └── auth.ts        # Pinia Store (Authentication State)
│   ├── router/
│   │   └── index.ts       # Vue Router (Navigation Guards)
│   ├── views/
│   │   ├── LoginView.vue     # Giao diện Đăng nhập
│   │   ├── BlogListView.vue  # Danh sách bài viết + Search + Sort
│   │   └── BlogEditView.vue  # Thêm/Sửa bài viết + Upload
│   ├── App.vue            # Main Layout (Glassmorphism)
│   ├── main.ts            # Entry point
│   └── index.css          # Global Styles & Design System
├── .env                   # Biến môi trường
├── schema.sql             # Thiết kế Cơ sở dữ liệu
├── postman_collection.json # Tài liệu kiểm thử API
├── package.json           # Dependencies & Scripts
└── README.md              # Tài liệu hướng dẫn
```

## 🚀 Tính năng chính

1.  **Kiến trúc hệ thống**: Phân lớp chuyên nghiệp, quản lý trạng thái tập trung với Pinia.
2.  **Bảo mật**: Sử dụng Axios Interceptor để đính kèm **Bearer Token** cho các Private API.
3.  **Chuẩn hóa dữ liệu**: Mọi Response đều tuân thủ cấu trúc `{ success, status, data, message }`.
4.  **Nghiệp vụ (CRUD)**: Hoàn thiện vòng đời Blog: Xem, Thêm, Sửa, Xóa.
5.  **Tính năng nâng cao**:
    *   **Search**: Tìm kiếm động theo tiêu đề.
    *   **Sort**: Sắp xếp bài viết theo thời gian/tên.
    *   **Upload**: Xử lý tệp tin đa phương tiện cho Thumbnail.

## 🛠 Hướng dẫn cài đặt

1.  Cài đặt dependencies:
    ```bash
    npm install
    ```
2.  Chạy server phát triển:
    ```bash
    npm run dev
    ```
3.  Cấu hình backend API URL trong file `.env`.

## 🗄 Cơ sở dữ liệu
Vui lòng import file `schema.sql` vào MySQL server của bạn.

---
© 2025 DevLog Project.
