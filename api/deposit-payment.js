// Thanh toán đặt cọc online qua VNPay hoặc MoMo khi đặt lịch khám
const crypto = require('crypto');
const DEPOSIT_AMOUNT = 100000; // VND
function createDepositPayment(appointmentId, provider, secret) {
  if (!['vnpay', 'momo'].includes(provider)) throw new Error('Chỉ hỗ trợ VNPay hoặc MoMo');
  const params = { appointmentId, amount: DEPOSIT_AMOUNT, provider, createdAt: Date.now() };
  const signature = crypto.createHmac('sha256', secret).update(JSON.stringify(params)).digest('hex');
  return { ...params, signature, status: 'pending' };
}
function confirmDeposit(payment, signature, secret) {
  const { signature: _, status, ...params } = payment;
  const expected = crypto.createHmac('sha256', secret).update(JSON.stringify(params)).digest('hex');
  if (expected !== signature) throw new Error('Chữ ký thanh toán không hợp lệ');
  return { ...payment, status: 'paid' };
}
module.exports = { createDepositPayment, confirmDeposit };
