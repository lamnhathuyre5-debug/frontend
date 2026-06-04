'use client';

import { useState } from 'react';

export default function ChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage({ type: 'error', text: 'Vui lòng nhập đầy đủ thông tin!' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Mật khẩu mới và xác nhận mật khẩu không khớp!' });
      return;
    }

    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Mật khẩu mới phải có ít nhất 6 ký tự!' });
      return;
    }

    // TODO: Gọi API đổi mật khẩu
    console.log('Đổi mật khẩu:', { currentPassword, newPassword });
    setMessage({ type: 'success', text: 'Đổi mật khẩu thành công!' });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const getPasswordStrength = () => {
    if (newPassword.length === 0) return { level: 0, text: '', color: '' };
    if (newPassword.length < 6) return { level: 1, text: 'Yếu', color: 'bg-red-500' };
    if (newPassword.length < 8) return { level: 2, text: 'Trung bình', color: 'bg-yellow-500' };
    if (/[A-Z]/.test(newPassword) && /[0-9]/.test(newPassword)) {
      return { level: 3, text: 'Mạnh', color: 'bg-green-500' };
    }
    return { level: 2, text: 'Trung bình', color: 'bg-yellow-500' };
  };

  const strength = getPasswordStrength();

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Đổi mật khẩu</h1>

      <div className="bg-white rounded-lg shadow p-6">
        {message && (
          <div className={`mb-4 p-3 rounded-lg text-sm ${
            message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2 font-semibold">
              Mật khẩu hiện tại
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
              placeholder="Nhập mật khẩu hiện tại"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-semibold">
              Mật khẩu mới
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
              placeholder="Nhập mật khẩu mới"
            />
            {newPassword.length > 0 && (
              <div className="mt-2">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full ${strength.color} transition-all`} style={{ width: `${(strength.level / 3) * 100}%` }} />
                  </div>
                  <span className="text-xs text-gray-600">{strength.text}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Mật khẩu mạnh nên có ít nhất 8 ký tự, bao gồm chữ hoa và số
                </p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-semibold">
              Xác nhận mật khẩu mới
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
              placeholder="Nhập lại mật khẩu mới"
            />
            {confirmPassword && newPassword !== confirmPassword && (
              <p className="text-xs text-red-500 mt-1">Mật khẩu xác nhận không khớp</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="showPassword" className="text-sm text-gray-600">
              Hiển thị mật khẩu
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
          >
            Đổi mật khẩu
          </button>
        </form>

        <div className="mt-4 p-3 bg-gray-100 rounded-lg text-sm text-gray-600">
          <p className="font-semibold mb-1">🔐 Hướng dẫn:</p>
          <ul className="list-disc list-inside text-xs space-y-1">
            <li>Mật khẩu hiện tại: {currentPassword ? '••••••' : 'mật khẩu bạn đang dùng'}</li>
            <li>Mật khẩu mới phải có ít nhất 6 ký tự</li>
            <li>Nên kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt</li>
            <li>Không nên dùng mật khẩu dễ đoán như 123456, password</li>
          </ul>
        </div>
      </div>
    </div>
  );
}