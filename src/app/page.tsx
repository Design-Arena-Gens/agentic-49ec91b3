import Link from "next/link";

const greetings = [
  "Hello",
  "Hola",
  "Bonjour",
  "Ciao",
  "こんにちは",
  "안녕하세요",
  "مرحبا",
  "Привет",
  "नमस्ते",
  "Selamat datang"
];

export default function HomePage() {
  return (
    <section className="hero">
      <div className="hero-panel">
        <h1 className="hero-title">Hello, traveler.</h1>
        <p className="hero-subtitle">
          This autonomous agent spun up a welcoming hub just for you.
        </p>
        <Link className="hero-cta" href="#greetings">
          Explore Greetings
        </Link>
      </div>
      <div className="hero-showcase" id="greetings">
        <ul className="greeting-grid">
          {greetings.map((phrase) => (
            <li key={phrase} className="greeting-card">
              <span>{phrase}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
