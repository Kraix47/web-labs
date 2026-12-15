import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Header />
      <main>
        <section id="about">
          <h2>Про мене</h2>
          <p>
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
