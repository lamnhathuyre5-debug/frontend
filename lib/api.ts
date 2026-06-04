const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const parseResponse = async (res: Response) => {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    return {
      success: false,
      message: data?.message || res.statusText || 'Lỗi server',
      ...data,
    };
  }
  return data;
};

export const api = {
  // Auth
  login: async (email: string, password: string) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return parseResponse(res);
  },

  register: async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return parseResponse(res);
  },

  // Services
  getServices: async (token: string) => {
    const res = await fetch(`${API_BASE_URL}/services`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return res.json();
  },

  // Bookings
  createBooking: async (token: string, data: any) => {
    const res = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  getUserBookings: async (token: string) => {
    const res = await fetch(`${API_BASE_URL}/bookings/my-bookings`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return res.json();
  },

  // User profile
  getProfile: async (token: string) => {
    const res = await fetch(`${API_BASE_URL}/users/profile`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return res.json();
  },

  updateProfile: async (token: string, data: any) => {
    const res = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  changePassword: async (token: string, data: any) => {
    const res = await fetch(`${API_BASE_URL}/users/change-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return res.json();
  },
};