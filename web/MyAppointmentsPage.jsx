// Màn hình hiển thị danh sách lịch đã đặt và nút hủy lịch cho bệnh nhân
export default function MyAppointmentsPage({ appointments, onCancel }) {
  return (
    <div>
      <h1>Lịch khám của tôi</h1>
      <ul>
        {appointments.map((a) => (
          <li key={a.id}>
            {a.doctorName} - {a.time}
            <button onClick={() => window.confirm('Hủy lịch này?') && onCancel(a.id)}>Hủy lịch</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
