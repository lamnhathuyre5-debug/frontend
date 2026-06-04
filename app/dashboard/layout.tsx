'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [userName, setUserName] = useState('Khách hàng');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userRole = localStorage.getItem('userRole');
    const userInfo = localStorage.getItem('userInfo');
    
    // Chưa đăng nhập -> về login
    if (!token) {
      router.push('/login');
      return;
    }
    
    // Nếu không phải role CUSTOMER -> chuyển về admin
    if (userRole !== 'CUSTOMER') {
      router.push('/admin');
      return;
    }
    
    if (userInfo) {
      const user = JSON.parse(userInfo);
      setUserName(user.full_name || user.name || 'Khách hàng');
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
    { name: 'Tổng quan', href: '/dashboard', icon: '🏠' },
    { name: 'Hồ sơ cá nhân', href: '/dashboard/profile', icon: '👤' },
    { name: 'Lịch hẹn', href: '/dashboard/appointments', icon: '📅' },
    { name: 'Dịch vụ đã đặt', href: '/dashboard/services', icon: '💆' },
    { name: 'Thanh toán', href: '/dashboard/payments', icon: '💰' },
    { name: 'Đổi mật khẩu', href: '/dashboard/change-password', icon: '🔒' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-indigo-600 text-white shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-white hover:text-indigo-200">
              ☰
            </button>
            <h1 className="text-xl font-bold">Booking Spa</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Xin chào, {userName}</span>
            <button onClick={handleLogout} className="bg-indigo-700 px-3 py-1 rounded hover:bg-indigo-800">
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