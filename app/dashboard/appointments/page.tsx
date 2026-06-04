'use client';

import { useState } from 'react';

export default function AppointmentsPage() {
  const [step, setStep] = useState<'booking' | 'upcoming' | 'history'>('booking');
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [note, setNote] = useState('');

  const services = [
    { id: 1, name: 'Massage thư giãn', price: 350000, duration: '60 phút', desc: 'Giảm căng thẳng, mệt mỏi' },
    { id: 2, name: 'Massage đá nóng', price: 450000, duration: '75 phút', desc: 'Thư giãn cơ bắp với đá nóng' },
    { id: 3, name: 'Chăm sóc da mặt', price: 400000, duration: '60 phút', desc: 'Trẻ hóa làn da' },
    { id: 4, name: 'Tắm thảo dược', price: 300000, duration: '45 phút', desc: 'Thư giãn với thảo dược' },
    { id: 5, name: 'Chăm sóc body', price: 550000, duration: '90 phút', desc: 'Chăm sóc toàn thân' },
  ];

  const employees = [
    { id: 1, name: 'Nguyễn Thị Hương', position: 'Chuyên viên massage' },
    { id: 2, name: 'Trần Thị Lan', position: 'Chuyên viên chăm sóc da' },
    { id: 3, name: 'Lê Văn Nam', position: 'Chuyên viên thư giãn' },
  ];

  const timeSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  const upcomingAppointments = [
    { id: 1, service: 'Massage thư giãn', date: '2024-12-20', time: '14:00', employee: 'Nguyễn Thị Hương', status: 'confirmed', price: 350000 },
    { id: 2, service: 'Chăm sóc da mặt', date: '2024-12-25', time: '10:00', employee: 'Trần Thị Lan', status: 'pending', price: 400000 },
  ];

  const historyAppointments = [
    { id: 3, service: 'Tắm thảo dược', date: '2024-12-10', time: '15:00', employee: 'Lê Văn Nam', status: 'completed', price: 300000, rating: 5 },
    { id: 4, service: 'Massage đá nóng', date: '2024-12-05', time: '09:00', employee: 'Nguyễn Thị Hương', status: 'completed', price: 450000, rating: 4 },
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedDate || !selectedTime || !selectedEmployee) {
      alert('Vui lòng chọn đầy đủ thông tin!');
      return;
    }
    alert('Đặt lịch thành công! Chúng tôi sẽ liên hệ xác nhận với bạn.');
    setStep('upcoming');
    resetForm();
  };

  const resetForm = () => {
    setSelectedService('');
    setSelectedDate('');
    setSelectedTime('');
    setSelectedEmployee('');
    setNote('');
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { bg: string; text: string; label: string }> = {
      confirmed: { bg: 'bg-green-100', text: 'text-green-700', label: 'Đã xác nhận' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Chờ xác nhận' },
      completed: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Hoàn thành' },
    };
    const s = statusMap[status];
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>{s.label}</span>;
  };

  const selectedServiceData = services.find(s => s.name === selectedService);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Lịch hẹn</h1>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 border-b">
        <button
          onClick={() => setStep('booking')}
          className={`px-4 py-2 font-medium transition ${
            step === 'booking' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          📅 Đặt lịch mới
        </button>
        <button
          onClick={() => setStep('upcoming')}
          className={`px-4 py-2 font-medium transition ${
            step === 'upcoming' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          ⏰ Lịch sắp tới
        </button>
        <button
          onClick={() => setStep('history')}
          className={`px-4 py-2 font-medium transition ${
            step === 'history' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          📜 Lịch sử
        </button>
      </div>

      {/* Tab 1: Đặt lịch mới */}
      {step === 'booking' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Đặt lịch dịch vụ</h2>
          <form onSubmit={handleBooking} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2 font-semibold">Chọn dịch vụ</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="">-- Chọn dịch vụ --</option>
                {services.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name} - {service.price.toLocaleString('vi-VN')}đ ({service.duration})
                  </option>
                ))}
              </select>
              {selectedServiceData && (
                <p className="mt-1 text-sm text-gray-500">{selectedServiceData.desc}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">Chọn nhân viên</label>
              <select
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="">-- Chọn nhân viên --</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.name}>
                    {emp.name} - {emp.position}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">Chọn ngày</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">Chọn giờ</label>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`px-3 py-2 rounded-lg border transition ${
                      selectedTime === time
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-gray-300 text-gray-700 hover:border-indigo-300'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">Ghi chú (tùy chọn)</label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Nhập yêu cầu đặc biệt nếu có..."
              />
            </div>

            {selectedServiceData && selectedDate && selectedTime && (
              <div className="bg-indigo-50 p-4 rounded-lg">
                <p className="font-semibold text-indigo-800">Thông tin đặt lịch:</p>
                <p className="text-sm text-indigo-700 mt-1">Dịch vụ: {selectedServiceData.name}</p>
                <p className="text-sm text-indigo-700">Giá: {selectedServiceData.price.toLocaleString('vi-VN')}đ</p>
                <p className="text-sm text-indigo-700">Nhân viên: {selectedEmployee || 'Chưa chọn'}</p>
                <p className="text-sm text-indigo-700">Thời gian: {selectedDate} - {selectedTime}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              Xác nhận đặt lịch
            </button>
          </form>
        </div>
      )}

      {/* Tab 2: Lịch sắp tới */}
      {step === 'upcoming' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Lịch hẹn sắp tới</h2>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((apt) => (
                <div key={apt.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">{apt.service}</h3>
                      <p className="text-sm text-gray-600 mt-1">📅 {apt.date} - ⏰ {apt.time}</p>
                      <p className="text-sm text-gray-600">👤 Nhân viên: {apt.employee}</p>
                      <p className="text-sm font-semibold text-indigo-600 mt-1">{apt.price.toLocaleString('vi-VN')}đ</p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(apt.status)}
                    </div>
                  </div>
                  <div className="mt-3 flex gap-3">
                    <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">Chi tiết</button>
                    <button className="text-red-600 hover:text-red-700 text-sm font-medium">Hủy lịch</button>
                    <button className="text-green-600 hover:text-green-700 text-sm font-medium">Thanh toán</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">Chưa có lịch hẹn nào sắp tới</p>
          )}
        </div>
      )}

      {/* Tab 3: Lịch sử */}
      {step === 'history' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Lịch sử đặt dịch vụ</h2>
          {historyAppointments.length > 0 ? (
            <div className="space-y-4">
              {historyAppointments.map((apt) => (
                <div key={apt.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{apt.service}</h3>
                      <p className="text-sm text-gray-600 mt-1">📅 {apt.date} - ⏰ {apt.time}</p>
                      <p className="text-sm text-gray-600">👤 Nhân viên: {apt.employee}</p>
                      <p className="text-sm font-semibold text-indigo-600 mt-1">{apt.price.toLocaleString('vi-VN')}đ</p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(apt.status)}
                    </div>
                  </div>
                  <div className="mt-3">
                    {apt.rating ? (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Đánh giá của bạn:</span>
                        <span className="text-yellow-500">{'⭐'.repeat(apt.rating)}</span>
                      </div>
                    ) : (
                      <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">📝 Đánh giá dịch vụ</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">Chưa có lịch sử đặt dịch vụ</p>
          )}
        </div>
      )}
    </div>
  );
}