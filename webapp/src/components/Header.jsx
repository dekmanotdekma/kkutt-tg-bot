import { DATA } from '../data';

export function Header() {
  return (
    <header className="header">
      <h1>🎓 ДПО {DATA.college.name}</h1>
      <p>Дополнительное профессиональное образование</p>
    </header>
  );
}
