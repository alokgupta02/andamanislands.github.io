/* ============================================
   WhatsApp Chatbot Button
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  const whatsappBtn = document.querySelector('.whatsapp-btn');
  if (!whatsappBtn) return;

  // Replace with your WhatsApp number (include country code, no + or spaces)
  const phoneNumber = '919876543210';
  const message = encodeURIComponent('Hello! I am interested in Andaman tour packages. Can you help me plan my trip?');

  whatsappBtn.addEventListener('click', () => {
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank');
  });
});
