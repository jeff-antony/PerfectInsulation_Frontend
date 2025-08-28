const API_BASE_URL = 'http://localhost:5000/api';

interface ApiResponse<T = any> {
  success?: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiService {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('adminToken');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  // Authentication
  async login(username: string, password: string): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    return this.handleResponse(response);
  }

  // Projects
  async getProjects(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse(response);
  }

  async createProject(projectData: any): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(projectData),
    });
    return this.handleResponse(response);
  }

  async updateProject(id: string, projectData: any): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(projectData),
    });
    return this.handleResponse(response);
  }

  async deleteProject(id: string): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse(response);
  }

  // Messages
  async getMessages(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse(response);
  }

  async updateMessage(id: string, messageData: any): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/messages/${id}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(messageData),
    });
    return this.handleResponse(response);
  }

  async deleteMessage(id: string): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/messages/${id}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse(response);
  }

  // Contact Form
  async submitContact(contactData: any): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData),
    });
    return this.handleResponse(response);
  }

  // Contact Form - Send message to /api/messages
  async sendMessage(messageData: any): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(messageData),
    });
    return this.handleResponse(response);
  }

  // Content
  async getContent(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/content`);
    return this.handleResponse(response);
  }

  async updateContent(section: string, contentData: any): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/content/${section}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(contentData),
    });
    return this.handleResponse(response);
  }

  // Dashboard Stats
  async getStats(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/admin/stats`, {
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse(response);
  }

  // File Upload
  async uploadImages(files: File[]): Promise<any> {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('images', file);
    });

    // Get auth headers but exclude Content-Type for FormData
    const token = localStorage.getItem('adminToken');
    const headers: HeadersInit = {
      ...(token && { Authorization: `Bearer ${token}` }),
    };

    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      headers,
      body: formData
    });
    return this.handleResponse(response);
  }

  // Health Check
  async healthCheck(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/health`);
    return this.handleResponse(response);
  }
}

export const apiService = new ApiService();
export default apiService; 