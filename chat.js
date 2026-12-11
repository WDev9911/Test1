// Chat realtime giữa bệnh nhân và bác sĩ
const messages = [];
function sendMessage(fromId, toId, text) {
  const msg = { fromId, toId, text, sentAt: new Date() };
  messages.push(msg);
  return msg;
}
function getConversation(a, b) {
  return messages.filter(m => (m.fromId === a && m.toId === b) || (m.fromId === b && m.toId === a));
}
module.exports = { sendMessage, getConversation };
