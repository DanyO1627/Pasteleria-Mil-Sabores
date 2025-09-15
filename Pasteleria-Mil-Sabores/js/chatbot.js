document.addEventListener('DOMContentLoaded', () => {
  const btn     = document.getElementById('chat-btn');
  const box     = document.getElementById('chat-box');
  const closeBt = document.getElementById('chat-close');
  const form    = document.getElementById('chat-form');
  const input   = document.getElementById('chat-input');
  const bodyEl  = document.getElementById('chat-body');

  if (!btn || !box) return; // por si alguien borra el HTML del chat

  // Abrir/cerrar con el botón (toggle)
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const visible = getComputedStyle(box).display !== 'none';
    box.style.display = visible ? 'none' : 'flex';
    btn.setAttribute('aria-expanded', String(!visible));
    if (!visible && input) setTimeout(() => input.focus(), 50);
  });

  // Cerrar con la X del chat
  if (closeBt) {
    closeBt.addEventListener('click', (e) => {
      e.stopPropagation();
      box.style.display = 'none';
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  // Cerrar si clic fuera de la ventana
  document.addEventListener('click', (e) => {
    const clickInside = box.contains(e.target) || btn.contains(e.target);
    if (!clickInside) {
      box.style.display = 'none';
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // Enviar mensajes
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = (input?.value || '').trim();
      if (!text) return;

      addMsg('user', text);
      if (input) input.value = '';

      setTimeout(() => addMsg('bot', reply(text)), 500);
    });
  }

  function addMsg(role, text){
    const div = document.createElement('div');
    div.className = role === 'user' ? 'user-msg' : 'bot-msg';
    div.textContent = text;
    bodyEl.appendChild(div);
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }
//mensajes para el cliente
  function reply(t){
    const s = t.toLowerCase();
    if (s.includes('horario')) return 'Atendemos de 9:00 a 19:00, lunes a sábado.';
    if (s.includes('dirección') || s.includes('direccion')) return 'Av. Providencia 1900, Santiago.';
    if (s.includes('teléfono') || s.includes('telefono')) return 'WhatsApp: +56 9 1234 5678.';
    if (s.includes('torta') || s.includes('pedido')) return 'Hacemos tortas personalizadas 🎂 ¿para cuántas personas y qué fecha?';
    return 'Gracias por escribir. En breve te responde alguien del equipo 😊';
  }
});
