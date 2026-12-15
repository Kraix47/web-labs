export default function Footer() {
  return (
    <footer id="contacts" className="bg-slate-900 text-slate-300 py-8 px-4 mt-10 text-center">
      <h2 className="text-xl font-bold text-white mb-4">Контакти</h2>
      <ul className="flex flex-wrap justify-center gap-6 mb-4 text-sm">
        <li>Місто: Самбір, Львівська область</li>
        <li>
          Email:{" "}
          <a href="mailto:kraix105@gmail.com" className="text-blue-400 hover:underline">
            kraix105@gmail.com
          </a>
        </li>
        <li>
          GitHub:{" "}
          <a href="https://github.com/Kraix47" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
            github.com/Kraix47
          </a>
        </li>
      </ul>
      <p className="text-xs text-slate-500">&copy; 2026 Богдан Тупичак</p>
    </footer>
  );
}
