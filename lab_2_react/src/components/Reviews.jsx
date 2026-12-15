import { useEffect, useState } from "react";

export default function Reviews({ isDark }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/18/comments")
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section
      id="comments"
      className={`md:col-span-2 p-6 rounded-xl shadow-sm border transition ${
        isDark
          ? "bg-slate-800 border-slate-700 text-slate-200"
          : "bg-white border-slate-200 text-slate-800"
      }`}
    >
      <h2 className="text-xl font-bold pb-2 mb-4 border-b-2 border-blue-600">
        Відгуки роботодавців (Варіант 18)
      </h2>
      {loading ? (
        <p>Завантаження коментарів...</p>
      ) : (
        <div className="space-y-4">
          {comments.map((c) => (
            <div
              key={c.id}
              className={`p-4 rounded-lg border ${
                isDark ? "border-slate-700 bg-slate-900/50" : "border-slate-200 bg-slate-50"
              }`}
            >
              <h3 className="font-semibold text-base">{c.name}</h3>
              <p className="text-sm text-blue-500 mb-2">{c.email}</p>
              <p className="text-sm opacity-90">{c.body}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
