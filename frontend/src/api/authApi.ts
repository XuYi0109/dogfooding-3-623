import { LoginRequest, RegisterRequest, AuthResponse } from '../types/auth';

const baseURL = '/api';

export const authApi = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await fetch(`${baseURL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    const text = await response.text();
    
    if (!response.ok) {
      try {
        const error = JSON.parse(text);
        throw new Error(error.message || '登录失败');
      } catch {
        throw new Error('登录失败: ' + response.status);
      }
    }
    
    try {
      return JSON.parse(text);
    } catch {
      throw new Error('服务器响应格式错误');
    }
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await fetch(`${baseURL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    const text = await response.text();
    
    if (!response.ok) {
      try {
        const error = JSON.parse(text);
        throw new Error(error.message || '注册失败');
      } catch {
        throw new Error('注册失败: ' + response.status);
      }
    }
    
    try {
      return JSON.parse(text);
    } catch {
      throw new Error('服务器响应格式错误');
    }
  },
};
