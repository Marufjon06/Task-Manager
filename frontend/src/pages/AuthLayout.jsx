// Login va Register uchun umumiy ikki ustunli ko'rinish

export function CheckIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const sample = [
  { text: 'Konspektni tugatish', on: true },
  { text: 'Non va sut olish', on: true },
  { text: "Onamga qo'ng'iroq qilish", on: false },
];

export default function AuthLayout({ title, text, children }) {
  return (
    <main className="auth">
      <section className="auth-hero">
        <div className="brand">
          <span className="brand-mark"><CheckIcon size={18} /></span>
          Vazifalar
        </div>

        <div className="hero-main">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>

        <ul className="sample" aria-hidden="true">
          {sample.map((s) => (
            <li key={s.text} className={s.on ? 'on' : ''}>
              <span className="dot">{s.on && <CheckIcon size={14} />}</span>
              {s.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="auth-side">
        <div className="auth-form">{children}</div>
      </section>
    </main>
  );
}
