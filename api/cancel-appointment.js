// Hủy lịch khám: xử lý yêu cầu hủy của bệnh nhân và giải phóng khung giờ
function cancelAppointment(appointments, appointmentId, patientId) {
  const appt = appointments.find((a) => a.id === appointmentId);
  if (!appt) throw new Error('Không tìm thấy lịch hẹn');
  if (appt.patientId !== patientId) throw new Error('Không thể hủy lịch của người khác');
  appointments.splice(appointments.indexOf(appt), 1); // khung giờ được trả lại
  return appt;
}
module.exports = { cancelAppointment };
