'use client';

import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [userData, setUserData] = useState({
    fullName: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    phone: '0123456789',
    memberSince: '01/01/2024',
  });

  const [stats, setStats] = useState({
    totalAppointments: 5,
    upcomingAppointments: 2,
    completedServices: 3,
    totalSpent: 1250000,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Tổng quan
      </h1>

      {/* Thông tin người dùng */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Chào mừng, {userData.fullName}!
            </h2>
            <p className="text-gray-600 mt-1">
              Chúc bạn có một ngày thư giãn và thoải mái
            </p>
          </div>
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
            <span className="text-3xl">😊</span>
          </div>
        </div>
      </div>

      {/* Thống kê nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Tổng lịch hẹn</p>
              <p className="text-2xl font-bold text-gray-800">
                {stats.totalAppointments}
              </p>
            </div>
            <div className="text-3xl">📅</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Lịch hẹn sắp tới</p>
              <p className="text-2xl font-bold text-green-600">
                {stats.upcomingAppointments}
              </p>
            </div>
            <div className="text-3xl">⏰</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Dịch vụ đã hoàn thành</p>
              <p className="text-2xl font-bold text-blue-600">
                {stats.completedServices}
              </p>
            </div>
            <div className="text-3xl">✅</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Tổng chi tiêu</p>
              <p className="text-2xl font-bold text-indigo-600">
                {stats.totalSpent.toLocaleString('vi-VN')}đ
              </p>
            </div>
            <div className="text-3xl">💵</div>
          </div>
        </div>
      </div>

      {/* Lịch hẹn sắp tới */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Lịch hẹn sắp tới
        </h3>
        <div className="space-y-3">
          <div className="border-l-4 border-indigo-500 pl-4 py-2">
            <p className="font-medium text-gray-800">Massage thư giãn</p>
            <p className="text-sm text-gray-600">Ngày: 15/12/2024 - 14:00</p>
            <p className="text-sm text-gray-600">Chuyên viên: Nguyễn Thị B</p>
          </div>
          <div className="border-l-4 border-indigo-500 pl-4 py-2">
            <p className="font-medium text-gray-800">Chăm sóc da mặt</p>
            <p className="text-sm text-gray-600">Ngày: 18/12/2024 - 09:30</p>
            <p className="text-sm text-gray-600">Chuyên viên: Trần Văn C</p>
          </div>
        </div>
      </div>
    </div>
  );
}