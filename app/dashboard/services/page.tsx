'use client';

import { useState } from 'react';

export default function ServicesPage() {
  const [filter, setFilter] = useState('all');

  const bookedServices = [
    { id: 1, name: 'Massage thư giãn', price: 350000, date: '2024-12-20', time: '14:00', employee: 'Nguyễn Thị Hương', status: 'upcoming', rating: null, paymentStatus: 'unpaid' },
    { id: 2, name: 'Chăm sóc da mặt', price: 400000, date: '2024-12-25', time: '10:00', employee: 'Trần Thị Lan', status: 'upcoming', rating: null, paymentStatus: 'unpaid' },
    { id: 3, name: 'Tắm thảo dược', price: 300000, date: '2024-12-10', time: '15:00', employee: 'Lê Văn Nam', status: 'completed', rating: 5, paymentStatus: 'paid' },
    { id: 4, name: 'Massage đá nóng', price: 450000, date: '2024-12-05', time: '09:00', employee: 'Nguyễn Thị Hương', status: 'completed', rating: 4, paymentStatus: 'paid' },
    { id: 5, name: 'Chăm sóc body', price: 550000, date: '2024-11-28', time: '13:00', employee: 'Phạm Thị Hoa', status: 'completed', rating: 5, paymentStatus: 'paid' },
  ];

  const filteredServices = filter === 'all' ? bookedServices : bookedServices.filter(s => s.status === filter);

  const getStatusBadge = (status: string) => {
    if (status === 'upcoming') {
      return <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">Sắp diễn ra</span>;
    }
    return <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Đã hoàn thành</span>;
  };

  const getPaymentBadge = (status: string) => {
    if (status === 'paid') {
      return <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Đã thanh toán</span>;
    }
    return <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">Chưa thanh toán</span>;
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dịch vụ đã đặt</h1>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Tất cả
        </button>
        <button
          onClick={() => setFilter('upcoming')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'upcoming' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Sắp diễn ra
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-lg transition ${
            filter === 'completed' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Đã hoàn thành
        </button>
      </div>

      {/* Service list */}
      <div className="space-y-4">
        {filteredServices.map((service) => (
          <div key={service.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-800 text-lg">{service.name}</h3>
                <p className="text-sm text-gray-600 mt-1">📅 {service.date} - ⏰ {service.time}</p>
                <p className="text-sm text-gray-600">👤 Nhân viên: {service.employee}</p>
                <p className="text-lg font-bold text-indigo-600 mt-2">{service.price.toLocaleString('vi-VN')}đ</p>
              </div>
              <div className="text-right space-y-2">
                {getStatusBadge(service.status)}
                <div>{getPaymentBadge(service.paymentStatus)}</div>
              </div>
            </div>

            {service.status === 'completed' && service.rating && (
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-600">Đánh giá của bạn:</p>
                <p className="text-yellow-500 text-lg">{'⭐'.repeat(service.rating)}</p>
              </div>
            )}

            {service.status === 'upcoming' && service.paymentStatus === 'unpaid' && (
              <div className="mt-4 pt-4 border-t flex gap-3">
                <button className="bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700 text-sm">
                  Thanh toán ngay
                </button>
                <button className="border border-red-500 text-red-500 px-4 py-1 rounded hover:bg-red-50 text-sm">
                  Hủy lịch
                </button>
              </div>
            )}

            {service.status === 'completed' && !service.rating && (
              <div className="mt-4 pt-4 border-t">
                <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                  📝 Đánh giá dịch vụ
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}