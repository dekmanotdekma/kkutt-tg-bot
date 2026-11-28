import { useState, useEffect } from 'react';
import { DATA } from './data';
import Header from './components/Header';
import Nav from './components/Nav';
import Courses from './components/Courses';
import Prices from './components/Prices';
import Contacts from './components/Contacts';
import Payment from './components/Payment';
import Feedback from './components/Feedback';
import './App.css';

export function App() {
  const [activeTab, setActiveTab] = useState('courses');
  const [showFeedback, setShowFeedback] = useState(false);
  const [tgTheme, setTgTheme] = useState({});

  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();

      const theme = {
        '--tg-theme-bg-color': tg.themeParams.bg_color || '#ffffff',
        '--tg-theme-text-color': tg.themeParams.text_color || '#000000',
        '--tg-theme-hint-color': tg.themeParams.hint_color || '#999999',
        '--tg-theme-link-color': tg.themeParams.link_color || '#2678b6',
        '--tg-theme-button-color': tg.themeParams.button_color || '#2563eb',
        '--tg-theme-button-text-color': tg.themeParams.button_text_color || '#ffffff',
        '--tg-theme-secondary-bg-color': tg.themeParams.secondary_bg_color || '#f0f0f0',
      };
      setTgTheme(theme);
      Object.entries(theme).forEach(([prop, val]) => {
        document.documentElement.style.setProperty(prop, val);
      });
    }
  }, []);

  return (
    <div style={tgTheme}>
      <Header />
      <Nav active={activeTab} onChange={setActiveTab} />
      <main className="content">
        {activeTab === 'courses' && <Courses />}
        {activeTab === 'prices' && <Prices />}
        {activeTab === 'contacts' && <Contacts />}
        {activeTab === 'payment' && <Payment />}
      </main>
      <button className="fab" onClick={() => setShowFeedback(true)}>✉️</button>
      {showFeedback && <Feedback onClose={() => setShowFeedback(false)} />}
    </div>
  );
}
