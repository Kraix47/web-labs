export default function Experience() {
  return (
    <section id="experience" className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
      <h2 className="text-xl font-bold text-slate-900 pb-2 mb-4 border-b-2 border-blue-600">
        Досвід роботи
      </h2>
      <article>
        <h3 className="text-lg font-semibold text-slate-800">
          Консультант із продажу електроніки
        </h3>
        <p className="text-sm font-medium text-blue-600 mb-3">
          Роздрібна торгівля побутовою технікою та електронікою
        </p>
        <ul className="list-disc pl-5 space-y-2 text-slate-700">
          <li>Консультування клієнтів щодо технічних характеристик пристроїв та підбір оптимальних рішень.</li>
          <li>Контроль викладки товарів (мерчендайзинг) та актуальності цінників.</li>
          <li>Робота з внутрішніми системами обліку товарів та інвентаризація.</li>
        </ul>
      </article>
    </section>
  );
}
