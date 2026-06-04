'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userRole = localStorage.getItem('userRole');
    const userInfo = localStorage.getItem('userInfo');
    
    // Chưa đăng nhập -> về login
    if (!token) {
      router.push('/login');
      return;
    }
    
    // Chỉ cho phép ADMIN hoặc MANAGER
    if (userRole !== 'ADMIN' && userRole !== 'MANAGER') {
      router.push('/dashboard');
      return;
    }
    
    if (userInfo) {
      const user = JSON.parse(userInfo);
      setAdminName(user.full_name || user.name || 'Admin');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userInfo');
    router.push('/login');
  };

  const menuItems = [
    { name: 'Tổng quan', href: '/admin', icon: '📊' },
    { name: 'Quản lý người dùng', href: '/admin/users', icon: '👥' },
    { name: 'Quản lý dịch vụ', href: '/admin/services', icon: '💆' },
    { name: 'Quản lý lịch hẹn', href: '/admin/appointments', icon: '📅' },
    { name: 'Quản lý nhân viên', href: '/admin/employees', icon: '👩‍💼' },
    { name: 'Báo cáo & Thống kê', href: '/admin/reports', icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-white hover:text-gray-300">
              ☰
            </button>
            <h1 className="text-xl font-bold">👑 Admin Booking Spa</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Xin chào, {adminName}</span>
            <button onClick={handleLogout} className="bg-red-600 px-3 py-1 rounded hover:bg-red-700 transition">
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className={`bg-white shadow-lg min-h-screen transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-16'}`}>
          <nav className="mt-6">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 transition ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {isSidebarOpen && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}