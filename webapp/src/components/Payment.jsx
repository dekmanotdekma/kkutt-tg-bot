import { DATA } from '../data';

export default function Payment() {
  const p = DATA.payment;

  return (
    <div>
      <div className="tab-header">
        <h2>Реквизиты</h2>
        <p>Для оплаты обучения</p>
      </div>
      <div className="payment-card">
        <div className="payment-row">
          <div className="label">Банк</div>
          <div className="value">{p.bank_name}</div>
        </div>
        <div className="payment-row">
          <div className="label">БИК</div>
          <div className="value">{p.bank_bik}</div>
        </div>
        <div className="payment-row">
          <div className="label">Расчётный счёт</div>
          <div className="value">{p.account}</div>
        </div>
        <div className="payment-row">
          <div className="label">ИНН</div>
          <div className="value">{p.inn}</div>
        </div>
        <div className="payment-row">
          <div className="label">КПП</div>
          <div className="value">{p.kpp}</div>
        </div>
        <div className="payment-note">⚠️ {p.note}</div>
      </div>
    </div>
  );
}
