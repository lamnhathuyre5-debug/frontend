'use client';

import { useState } from 'react';

export default function PaymentsPage() {
  const [paymentMethod, setPaymentMethod] = useState('bank');

  const payments = [
    { id: 1, service: 'Massage thư giãn', date: '2024-12-20', amount: 350000, status: 'pending', method: null, dueDate: '2024-12-19' },
    { id: 2, service: 'Chăm sóc da mặt', date: '2024-12-25', amount: 400000, status: 'pending', method: null, dueDate: '2024-12-24' },
    { id: 3, service: 'Tắm thảo dược', date: '2024-12-10', amount: 300000, status: 'paid', method: 'bank', paidDate: '2024-12-08', transactionId: 'TXN123456' },
    { id: 4, service: 'Massage đá nóng', date: '2024-12-05', amount: 450000, status: 'paid', method: 'momo', paidDate: '2024-12-03', transactionId: 'TXN123457' },
  ];

  const pendingPayments = payments.filter(p => p.status === 'pending');
  const paidPayments = payments.filter(p => p.status === 'paid');

  const totalPending = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalPaid = paidPayments.reduce((sum, p) => sum + p.amount, 0);

  const getMethodName = (method: string | null) => {
    const methods: Record<string, string> = {
      bank: 'Chuyển khoản ngân hàng',
      momo: 'Ví MoMo',
      cash: 'Tiền mặt',
    };
    return method ? methods[method] : '';
  };

  const getMethodIcon = (method: string | null) => {
    const icons: Record<string, string> = {
      bank: '🏦',
      momo: '🟣',
      cash: '💵',
    };
    return method ? icons[method] : '';
  };

  const handlePayment = (payment: any) => {
    alert(`Thanh toán ${payment.amount.toLocaleString('vi-VN')}đ cho dịch vụ "${payment.service}" thành công!`);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Thanh toán</h1>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-500 text-sm">Chờ thanh toán</p>
          <p className="text-2xl font-bold text-red-600">{totalPending.toLocaleString('vi-VN')}đ</p>
          <p className="text-xs text-gray-500">{pendingPayments.length} dịch vụ chưa thanh toán</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-500 text-sm">Đã thanh toán</p>
          <p className="text-2xl font-bold text-green-600">{totalPaid.toLocaleString('vi-VN')}đ</p>
          <p className="text-xs text-gray-500">{paidPayments.length} dịch vụ đã thanh toán</p>
        </div>
      </div>

      {/* Pending payments */}
      {pendingPayments.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">💰 Chờ thanh toán</h2>
          <div className="space-y-4">
            {pendingPayments.map((payment) => (
              <div key={payment.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{payment.service}</h3>
                    <p className="text-sm text-gray-600 mt-1">📅 Ngày sử dụng: {payment.date}</p>
                    <p className="text-sm text-gray-600">⏰ Hạn thanh toán: {payment.dueDate}</p>
                    <p className="text-xl font-bold text-indigo-600 mt-2">{payment.amount.toLocaleString('vi-VN')}đ</p>
                  </div>
                  <div>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                      Chưa thanh toán
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <label className="block text-gray-700 mb-2 font-semibold">Phương thức thanh toán</label>
                  <div className="flex flex-wrap gap-4 mb-4">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank"
                        checked={paymentMethod === 'bank'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      🏦 Chuyển khoản
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="momo"
                        checked={paymentMethod === 'momo'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      🟣 Ví MoMo
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={paymentMethod === 'cash'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      💵 Tiền mặt tại spa
                    </label>
                  </div>
                  <button
                    onClick={() => handlePayment(payment)}
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
                  >
                    Thanh toán {payment.amount.toLocaleString('vi-VN')}đ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payment history */}
      {paidPayments.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">📋 Lịch sử thanh toán</h2>
          <div className="space-y-4">
            {paidPayments.map((payment) => (
              <div key={payment.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{payment.service}</h3>
                    <p className="text-sm text-gray-600 mt-1">📅 Ngày sử dụng: {payment.date}</p>
                    <p className="text-sm text-gray-600">
                      {getMethodIcon(payment.method)} {getMethodName(payment.method)}
                    </p>
                    <p className="text-sm text-gray-600">✅ Ngày thanh toán: {payment.paidDate}</p>
                    <p className="text-sm text-gray-600">🔖 Mã giao dịch: {payment.transactionId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">{payment.amount.toLocaleString('vi-VN')}đ</p>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      Đã thanh toán
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {pendingPayments.length === 0 && paidPayments.length === 0 && (
        <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
          Chưa có giao dịch thanh toán nào
        </div>
      )}
    </div>
  );
}