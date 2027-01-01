import Header from './Header';
import Footer from './Footer';
import About from './About';

export default function AboutPage() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Header />
      <main className="m-3 max-w-4xl md:mx-auto flex-grow">
        <About expanded />
      </main>
      <Footer />
    </div>
  );
}
