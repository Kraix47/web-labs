export default function Header() {
  return (
    <header className="bg-slate-900 text-white py-8 px-4 text-center shadow-md">
      <h1 className="text-3xl font-bold mb-2">Богдан Тупичак</h1>
      <p className="text-slate-300 tracking-wide">
        Студент напряму «Кібербезпека» | Майбутній розробник
      </p>
      <nav className="mt-5">
        <ul className="flex flex-wrap justify-center gap-3">
          <li>
            <a href="#about" className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-blue-600 hover:border-blue-600 transition">
              Про мене
            </a>
          </li>
          <li>
            <a href="#experience" className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-blue-600 hover:border-blue-600 transition">
              Досвід роботи
            </a>
          </li>
          <li>
            <a href="#education" className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-blue-600 hover:border-blue-600 transition">
              Освіта
            </a>
          </li>
          <li>
            <a href="#contacts" className="px-4 py-2 rounded-lg border border-slate-700 hover:bg-blue-600 hover:border-blue-600 transition">
              Контакти
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
