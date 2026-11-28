import { DATA } from '../data';

export default function Contacts() {
  const c = DATA.college;

  return (
    <div>
      <div className="tab-header">
        <h2>Контакты</h2>
        <p>Свяжитесь с нами</p>
      </div>
      <div className="contact-card">
        <div className="contact-item">
          <div className="contact-icon">📍</div>
          <div className="contact-info">
            <div className="label">Адрес</div>
            <div className="value">{c.address}</div>
          </div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <div className="contact-info">
            <div className="label">Директор</div>
            <div className="value"><a href={`tel:${c.phone_director}`}>{c.phone_director}</a></div>
          </div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <div className="contact-info">
            <div className="label">Приёмная комиссия</div>
            <div className="value"><a href={`tel:${c.phone_admission}`}>{c.phone_admission}</a></div>
          </div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <div className="contact-info">
            <div className="label">Учебная часть</div>
            <div className="value"><a href={`tel:${c.phone_education}`}>{c.phone_education}</a></div>
          </div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📧</div>
          <div className="contact-info">
            <div className="label">Общий email</div>
            <div className="value"><a href={`mailto:${c.email}`}>{c.email}</a></div>
          </div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">🌐</div>
          <div className="contact-info">
            <div className="label">Сайт</div>
            <div className="value"><a href={c.website} target="_blank" rel="noopener noreferrer">{c.website}</a></div>
          </div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">💬</div>
          <div className="contact-info">
            <div className="label">ВКонтакте</div>
            <div className="value"><a href={c.vk} target="_blank" rel="noopener noreferrer">public_kkutt</a></div>
          </div>
        </div>
      </div>
    </div>
  );
}
