'use client';

import { useState } from 'react';

interface Employee {
  id: number;
  code: string;
  name: string;
  phone: string;
  email: string;
  position: string;
  isActive: boolean;
  services: string[];
}

export default function EmployeesManagement() {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: 1, code: 'NV001', name: 'Nguyễn Thị Hương', phone: '0123456789', email: 'huong@spa.com', position: 'Chuyên viên massage', isActive: true, services: ['Massage thư giãn', 'Massage đá nóng'] },
    { id: 2, code: 'NV002', name: 'Trần Thị Lan', phone: '0987654321', email: 'lan@spa.com', position: 'Chuyên viên chăm sóc da', isActive: true, services: ['Chăm sóc da mặt'] },
    { id: 3, code: 'NV003', name: 'Lê Văn Nam', phone: '0912345678', email: 'nam@spa.com', position: 'Chuyên viên thư giãn', isActive: true, services: ['Tắm thảo dược'] },
    { id: 4, code: 'NV004', name: 'Phạm Thị Hoa', phone: '0934567890', email: 'hoa@spa.com', position: 'Chuyên viên massage', isActive: false, services: ['Massage thư giãn'] },
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleDelete = (id: number) => {
    if (confirm('Bạn có chắc muốn xóa nhân viên này?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const allServices = ['Massage thư giãn', 'Massage đá nóng', 'Chăm sóc da mặt', 'Tắm thảo dược', 'Chăm sóc body'];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý nhân viên</h1>
        <button onClick={() => setShowModal(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">+ Thêm nhân viên</button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mã NV</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Họ tên</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SĐT</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vị trí</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dịch vụ</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td className="px-6 py-4 text-sm text-gray-600">{emp.code}</td>
                <td className="px-6 py-4 font-medium text-gray-800">{emp.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{emp.phone}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{emp.email}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{emp.position}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  <div className="flex flex-wrap gap-1">
                    {emp.services.map(s => <span key={s} className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-xs">{s}</span>)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${emp.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {emp.isActive ? 'Đang làm' : 'Nghỉ'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-indigo-600 hover:text-indigo-800 mr-3">Sửa</button>
                  <button onClick={() => handleDelete(emp.id)} className="text-red-600 hover:text-red-800">Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <EmployeeModal onClose={() => setShowModal(false)} allServices={allServices} />
      )}
    </div>
  );
}

function EmployeeModal({ onClose, allServices }: { onClose: () => void; allServices: string[] }) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (service: string) => {
    setSelectedServices(prev => prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Thêm nhân viên</h2>
        <form>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Họ tên</label>
            <input type="text" className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Số điện thoại</label>
            <input type="tel" className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input type="email" className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Vị trí</label>
            <select className="w-full px-3 py-2 border rounded-lg">
              <option>Chuyên viên massage</option>
              <option>Chuyên viên chăm sóc da</option>
              <option>Chuyên viên thư giãn</option>
              <option>Lễ tân</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Dịch vụ phụ trách</label>
            <div className="space-y-1">
              {allServices.map(service => (
                <label key={service} className="flex items-center gap-2">
                  <input type="checkbox" checked={selectedServices.includes(service)} onChange={() => toggleService(service)} />
                  <span>{service}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Hủy</button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Lưu</button>
          </div>
        </form>
      </div>
    </div>
  );
}