export default function AdminPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tổng quan hệ thống</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Người dùng</p>
              <p className="text-2xl font-bold text-gray-800">128</p>
            </div>
            <div className="text-3xl">👥</div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Dịch vụ</p>
              <p className="text-2xl font-bold text-gray-800">12</p>
            </div>
            <div className="text-3xl">💆</div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Lịch hẹn</p>
              <p className="text-2xl font-bold text-gray-800">245</p>
            </div>
            <div className="text-3xl">📅</div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Doanh thu</p>
              <p className="text-2xl font-bold text-green-600">45,600,000đ</p>
            </div>
            <div className="text-3xl">💰</div>
          </div>
        </div>
      </div>
    </div>
  );
}