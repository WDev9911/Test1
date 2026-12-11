// Quản lý lịch làm việc bác sĩ: bác sĩ tạo và sửa khung giờ làm việc theo tuần
const schedules = new Map(); // doctorId -> [{ day, start, end }]
function setWeeklySchedule(doctorId, slots) {
  for (const s of slots) if (s.start >= s.end) throw new Error('Giờ bắt đầu phải trước giờ kết thúc');
  schedules.set(doctorId, slots);
  return slots;
}
function getWeeklySchedule(doctorId) { return schedules.get(doctorId) ?? []; }
module.exports = { setWeeklySchedule, getWeeklySchedule };
