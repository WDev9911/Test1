// Màn hình cho phép bệnh nhân xem lịch trống và đặt lịch khám
export default function BookingPage({ freeSlots, onBook }) {
  return (
    <div>
      <h1>Đặt lịch khám</h1>
      {freeSlots.length === 0 && <p>Hiện chưa có khung giờ trống.</p>}
      <ul>
        {freeSlots.map((slot) => (
          <li key={slot.time}>
            {slot.doctorName} - {slot.time}
            <button onClick={() => onBook(slot)}>Đặt lịch</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
