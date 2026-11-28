import { useState } from 'react';

export default function Feedback({ onClose }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const name = e.target.name.value;
    const message = e.target.message.value;

    // Отправка через Telegram WebApp
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.sendData(JSON.stringify({ name, message }));
    }

    setSent(true);
    setTimeout(() => onClose(), 2000);
  }

  if (sent) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
            <p style={{ fontSize: 16, fontWeight: 600 }}>Сообщение отправлено!</p>
            <p style={{ fontSize: 14, color: '#999', marginTop: 8 }}>Мы ответим вам в ближайшее время.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>✉️ Обратная связь</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" name="name" placeholder="Ваше имя" required />
          </div>
          <div className="form-group">
            <textarea name="message" placeholder="Ваше сообщение..." required />
          </div>
          <button type="submit" className="btn-submit">Отправить</button>
        </form>
      </div>
    </div>
  );
}
