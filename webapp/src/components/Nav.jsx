export default function Nav({ active, onChange }) {
  const tabs = [
    { id: 'courses', label: '📚 Курсы' },
    { id: 'prices', label: '💰 Стоимость' },
    { id: 'contacts', label: '📞 Контакты' },
    { id: 'payment', label: '💳 Оплата' },
  ];

  return (
    <nav className="nav">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`nav-btn ${active === tab.id ? 'active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
