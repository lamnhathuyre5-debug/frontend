export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-center text-indigo-800 mb-6">
          Chào mừng đến với Booking Spa
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12">
          Thư giãn và chăm sóc sắc đẹp với dịch vụ hàng đầu
        </p>
        <div className="flex justify-center gap-4">
          <a 
            href="/login" 
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Đăng nhập
          </a>
          <a 
            href="/register" 
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg border border-indigo-600 hover:bg-indigo-50 transition"
          >
            Đăng ký
          </a>
        </div>
      </div>
    </div>
  );
}