// Màn hình giúp bác sĩ tạo và cập nhật lịch làm việc trong tuần
import { useState } from 'react';
export default function DoctorSchedulePage({ onSave }) {
  const [slots, setSlots] = useState([{ day: 'Mon', start: '08:00', end: '12:00' }]);
  const update = (i, key, value) => setSlots(slots.map((s, j) => (j === i ? { ...s, [key]: value } : s)));
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(slots); }}>
      <h1>Lịch làm việc trong tuần</h1>
      {slots.map((s, i) => (
        <div key={i}>
          <input value={s.day} onChange={(e) => update(i, 'day', e.target.value)} />
          <input type="time" value={s.start} onChange={(e) => update(i, 'start', e.target.value)} />
          <input type="time" value={s.end} onChange={(e) => update(i, 'end', e.target.value)} />
        </div>
      ))}
      <button type="button" onClick={() => setSlots([...slots, { day: 'Tue', start: '08:00', end: '12:00' }])}>Thêm khung giờ</button>
      <button type="submit">Lưu lịch</button>
    </form>
  );
}
