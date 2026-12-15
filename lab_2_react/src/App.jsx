import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
      <Header />
      <main className="max-w-5xl w-full mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
        <section id="about" className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-blue-600">
          <h2 className="text-xl font-bold text-slate-900 pb-2 mb-3 border-b-2 border-blue-600">
            Про мене
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Цілеспрямований фахівець із досвідом роботи у сфері продажу електроніки.
            Зараз активно вивчаю кібербезпеку, розробку програмного забезпечення та
            комп&apos;ютерні мережі.
          </p>
        </section>
        <Experience />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
