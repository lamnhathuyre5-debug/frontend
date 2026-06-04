'use client';

import { useState } from 'react';

interface Service {
  id: number;
  name: string;
  category: string;
  price: number;
  duration: number;
  isActive: boolean;
  description: string;
}

export default function ServicesManagement() {
  const [services, setServices] = useState<Service[]>([
    { id: 1, name: 'Massage thư giãn', category: 'Massage', price: 350000, duration: 60, isActive: true, description: 'Giảm căng thẳng, mệt mỏi' },
    { id: 2, name: 'Massage đá nóng', category: 'Massage', price: 450000, duration: 75, isActive: true, description: 'Thư giãn cơ bắp với đá nóng' },
    { id: 3, name: 'Chăm sóc da mặt', category: 'Chăm sóc da', price: 400000, duration: 60, isActive: true, description: 'Trẻ hóa làn da' },
    { id: 4, name: 'Tắm thảo dược', category: 'Thư giãn', price: 300000, duration: 45, isActive: false, description: 'Thư giãn với thảo dược' },
    { id: 5, name: 'Chăm sóc body', category: 'Chăm sóc cơ thể', price: 550000, duration: 90, isActive: true, description: 'Chăm sóc toàn thân' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const handleDelete = (id: number) => {
    if (confirm('Bạn có chắc muốn xóa dịch vụ này?')) {
      setServices(services.filter(s => s.id !== id));
    }
  };

  const handleSave = (service: Omit<Service, 'id'>) => {
    if (editingService) {
      setServices(services.map(s => s.id === editingService.id ? { ...service, id: s.id } : s));
    } else {
      setServices([...services, { ...service, id: Date.now() }]);
    }
    setShowModal(false);
    setEditingService(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý dịch vụ</h1>
        <button
          onClick={() => { setEditingService(null); setShowModal(true); }}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          + Thêm dịch vụ
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tên dịch vụ</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Danh mục</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Giá</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thời gian</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {services.map((service) => (
              <tr key={service.id}>
                <td className="px-6 py-4 text-sm text-gray-800">#{service.id}</td>
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-800">{service.name}</div>
                  <div className="text-xs text-gray-500">{service.description}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{service.category}</td>
                <td className="px-6 py-4 text-sm font-medium text-indigo-600">{service.price.toLocaleString('vi-VN')}đ</td>
                <td className="px-6 py-4 text-sm text-gray-600">{service.duration} phút</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${service.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {service.isActive ? 'Hoạt động' : 'Tạm dừng'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => { setEditingService(service); setShowModal(true); }} className="text-indigo-600 hover:text-indigo-800 mr-3">Sửa</button>
                  <button onClick={() => handleDelete(service.id)} className="text-red-600 hover:text-red-800">Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Thêm/Sửa dịch vụ */}
      {showModal && (
        <ServiceModal
          service={editingService}
          onClose={() => { setShowModal(false); setEditingService(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function ServiceModal({ service, onClose, onSave }: { service: Service | null; onClose: () => void; onSave: (service: any) => void }) {
  const [name, setName] = useState(service?.name || '');
  const [category, setCategory] = useState(service?.category || '');
  const [price, setPrice] = useState(service?.price || 0);
  const [duration, setDuration] = useState(service?.duration || 60);
  const [description, setDescription] = useState(service?.description || '');
  const [isActive, setIsActive] = useState(service?.isActive ?? true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, category, price, duration, description, isActive });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">{service ? 'Sửa dịch vụ' : 'Thêm dịch vụ'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Tên dịch vụ</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Danh mục</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 border rounded-lg" required>
              <option value="">Chọn danh mục</option>
              <option value="Massage">Massage</option>
              <option value="Chăm sóc da">Chăm sóc da</option>
              <option value="Thư giãn">Thư giãn</option>
              <option value="Chăm sóc cơ thể">Chăm sóc cơ thể</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Giá (VNĐ)</label>
            <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Thời gian (phút)</label>
            <input type="number" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg" required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Mô tả</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 border rounded-lg" rows={3} />
          </div>
          <div className="mb-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
              <span>Hoạt động</span>
            </label>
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