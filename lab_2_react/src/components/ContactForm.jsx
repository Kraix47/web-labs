export default function ContactForm({ isOpen, onClose, isDark }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-md p-6 rounded-xl shadow-xl relative ${
          isDark ? "bg-slate-800 text-slate-100" : "bg-white text-slate-900"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl leading-none opacity-70 hover:opacity-100 cursor-pointer"
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-4">Зворотний зв'язок</h2>
        <form
          action="https://formspree.io/f/your_form_id"
          method="POST"
          className="flex flex-col gap-3"
        >
          <input
            type="text"
            name="name"
            required
            placeholder="Ваше ім'я"
            className={`p-2 rounded-lg border ${
              isDark ? "bg-slate-900 border-slate-600" : "bg-white border-slate-300"
            }`}
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Email"
            className={`p-2 rounded-lg border ${
              isDark ? "bg-slate-900 border-slate-600" : "bg-white border-slate-300"
            }`}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Телефон"
            className={`p-2 rounded-lg border ${
              isDark ? "bg-slate-900 border-slate-600" : "bg-white border-slate-300"
            }`}
          />
          <textarea
            name="message"
            rows="4"
            required
            placeholder="Повідомлення"
            className={`p-2 rounded-lg border ${
              isDark ? "bg-slate-900 border-slate-600" : "bg-white border-slate-300"
            }`}
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition cursor-pointer"
          >
            Відправити
          </button>
        </form>
      </div>
    </div>
  );
}
