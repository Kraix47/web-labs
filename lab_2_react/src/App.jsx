import { useEffect, useState } from "react";
import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const hour = new Date().getHours();
    return hour < 7 || hour >= 21;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsModalOpen(true), 60000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-800"
      }`}
    >
      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenModal={() => setIsModalOpen(true)}
      />
      <main className="max-w-5xl w-full mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
        <section
          id="about"
          className={`md:col-span-2 p-6 rounded-xl shadow-sm border border-l-4 border-l-blue-600 ${
            isDark
              ? "bg-slate-800 border-slate-700 text-slate-200"
              : "bg-white border-slate-200 text-slate-700"
          }`}
        >
          <h2 className="text-xl font-bold pb-2 mb-3 border-b-2 border-blue-600">
            Про мене
          </h2>
          <p className="leading-relaxed">
            Цілеспрямований фахівець із досвідом роботи у сфері продажу електроніки.
            Зараз активно вивчаю кібербезпеку, розробку програмного забезпечення та
            комп&apos;ютерні мережі.
          </p>
        </section>

        <Experience />
        <Education />
        <Reviews isDark={isDark} />
      </main>
      <Footer />
      <ContactForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isDark={isDark}
      />
    </div>
  );
}
