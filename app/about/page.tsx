import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24">
        <div className="section-container">
          <p className="label-accent mb-4">About</p>
          <h1 className="heading-section text-white mb-16">About Me</h1>
          <p className="text-body">About page coming soon.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
