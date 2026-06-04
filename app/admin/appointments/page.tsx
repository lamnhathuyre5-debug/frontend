'use client';

import { useState } from 'react';

interface Appointment {
  id: number;
  customer: string;
  phone: string;
  service: string;
  employee: string;
  date: string;
  time: string;
  status: string;
  amount: number;
}

export default function AppointmentsManagement() {
  const [filter, setFilter] = useState('all');
  const [appointments, setAppointments] = useState<Appointment[]>([
    { id: 1, customer: 'Nguyễn Văn A', phone: '0123456789', service: 'Massage thư giãn', employee: 'Nguyễn Thị Hương', date: '2024-12-20', time: '14:00', status: 'pending', amount: 350000 },
    { id: 2, customer: 'Trần Thị B', phone: '0987654321', service: 'Chăm sóc da mặt', employee: 'Trần Thị Lan', date: '2024-12-20', time: '10:00', status: 'confirmed', amount: 400000 },
    { id: 3, customer: 'Lê Văn C', phone: '0912345678', service: 'Tắm thảo dược', employee: 'Lê Văn Nam', date: '2024-12-19', time: '15:00', status: 'completed', amount: 300000 },
    { id: 4, customer: 'Phạm Thị D', phone: '0934567890', service: 'Massage đá nóng', employee: 'Phạm Thị Hoa', date: '2024-12-19', time: '09:00', status: 'cancelled', amount: 450000 },
  ]);

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { bg: string; text: string; label: string }> = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Chờ xác nhận' },
      confirmed: { bg: 'bg-green-100', text: 'text-green-700', label: 'Đã xác nhận' },
      completed: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Hoàn thành' },
      cancelled: { bg: 'bg-red-100', text: 'text-red-700', label: 'Đã hủy' },
    };
    const s = statusMap[status];
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>{s.label}</span>;
  };

  const handleStatusChange = (id: number, newStatus: string) => {
    setAppointments(appointments.map(apt => apt.id === id ? { ...apt, status: newStatus } : apt));
  };

  const filteredAppointments = filter === 'all' ? appointments : appointments.filter(apt => apt.status === filter);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý lịch hẨn</h1>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">+ Tạo lịch hẹn</button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg transition ${
              filter === status ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {status === 'all' ? 'Tất cả' : status === 'pending' ? 'Chờ xác nhận' : status === 'confirmed' ? 'Đã xác nhận' : status === 'completed' ? 'Hoàn thành' : 'Đã hủy'}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Khách hàng</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dịch vụ</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nhân viên</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ngày/giờ</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Số tiền</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredAppointments.map((apt) => (
              <tr key={apt.id}>
                <td className="px-6 py-4 text-sm text-gray-800">#{apt.id}</td>
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-800">{apt.customer}</div>
                  <div className="text-xs text-gray-500">{apt.phone}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{apt.service}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{apt.employee}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{apt.date} - {apt.time}</td>
                <td className="px-6 py-4 text-sm font-medium text-indigo-600">{apt.amount.toLocaleString('vi-VN')}đ</td>
                <td className="px-6 py-4">{getStatusBadge(apt.status)}</td>
                <td className="px-6 py-4">
                  <select
                    value={apt.status}
                    onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                    className="text-sm border rounded px-2 py-1"
                  >
                    <option value="pending">Chờ xác nhận</option>
                    <option value="confirmed">Đã xác nhận</option>
                    <option value="completed">Hoàn thành</option>
                    <option value="cancelled">Đã hủy</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}