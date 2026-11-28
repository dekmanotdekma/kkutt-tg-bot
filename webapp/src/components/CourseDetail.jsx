import { useState } from 'react';

export default function CourseDetail({ course, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="detail-section">
          <h3>Название</h3>
          <p>{course.name}</p>
        </div>
        <div className="detail-section">
          <h3>Срок обучения</h3>
          <p>{course.hours}</p>
        </div>
        <div className="detail-section">
          <h3>Форма</h3>
          <p>{course.form}</p>
        </div>
        <div className="detail-section">
          <h3>Стоимость</h3>
          <p className="detail-price">{course.price}</p>
        </div>
        <div className="detail-section">
          <h3>Описание</h3>
          <p className="detail-desc">{course.description}</p>
        </div>
        <div style={{ marginTop: 20 }}>
          <a
            href="tel:+79883695829"
            className="btn-submit"
            style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
          >
            📞 Позвонить для записи
          </a>
        </div>
      </div>
    </div>
  );
}
