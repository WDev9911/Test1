// Màn hình giúp bệnh nhân thực hiện thanh toán tiền cọc qua VNPay
export default function DepositPaymentPage({ appointment, onPay, result }) {
  return (
    <div>
      <h1>Thanh toán đặt cọc</h1>
      <p>Lịch khám: {appointment.time} - Tiền cọc: 100.000đ</p>
      <button onClick={() => onPay('vnpay')}>Thanh toán qua VNPay</button>
      {result === 'paid' && <p>Đặt cọc thành công.</p>}
      {result === 'failed' && <p>Thanh toán thất bại, vui lòng thử lại.</p>}
    </div>
  );
}
