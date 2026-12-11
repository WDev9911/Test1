// Đặt lịch khám: kiểm tra khung giờ trống rồi lưu lịch hẹn
const appointments = [];
function isSlotFree(doctorId, time) {
  return !appointments.some(a => a.doctorId === doctorId && a.time === time);
}
function bookAppointment(patientId, doctorId, time) {
  if (!isSlotFree(doctorId, time)) throw new Error('Khung giờ đã có người đặt');
  const appt = { id: appointments.length + 1, patientId, doctorId, time };
  appointments.push(appt);
  return appt;
}
module.exports = { isSlotFree, bookAppointment };
