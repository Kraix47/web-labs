import { useEffect, useState } from "react";

export default function Footer() {
  const [sysInfo, setSysInfo] = useState(null);

  useEffect(() => {
    const info = {
      platform: navigator.platform,
      language: navigator.language,
      userAgent: navigator.userAgent,
    };
    localStorage.setItem("reactSystemInfo", JSON.stringify(info));
    setSysInfo(JSON.parse(localStorage.getItem("reactSystemInfo")));
  }, []);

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
      {sysInfo && (
        <p className="text-xs text-slate-400 max-w-3xl mx-auto mb-3">
          ОС/Платформа: {sysInfo.platform} | Мова: {sysInfo.language} | Браузер: {sysInfo.userAgent}
        </p>
      )}
      <p className="text-xs text-slate-500">&copy; 2026 Богдан Тупичак</p>
    </footer>
  );
}
