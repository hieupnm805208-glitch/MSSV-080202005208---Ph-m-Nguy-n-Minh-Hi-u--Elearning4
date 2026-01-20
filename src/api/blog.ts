import api from './axios';

export interface Blog {
  id?: number;
  title: string;
  content: string;
  thumbnail?: string;
  created_at?: string;
  user_id?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  status: number;
  data: T;
  message: string;
}

// Public API
export const blogApi = {
  getAll: (params?: any) => api.get<any, ApiResponse<Blog[]>>('/blogs', { params }),
  getOne: (id: number) => api.get<any, ApiResponse<Blog>>(`/blogs/${id}`),

  // Private API (Requires Token)
  create: (data: Blog) => api.post<any, ApiResponse<Blog>>('/blogs', data),
  update: (id: number, data: Blog) => api.put<any, ApiResponse<Blog>>(`/blogs/${id}`, data),
  delete: (id: number) => api.delete<any, ApiResponse<null>>(`/blogs/${id}`),

  // Media Upload
  uploadThumbnail: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<any, ApiResponse<{ url: string }>>('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }
};
