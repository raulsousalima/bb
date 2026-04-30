import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24 bg-bg-primary transition-colors duration-300">
        <div className="section-container">
          <p className="label-accent mb-4">Contact</p>
          <h1 className="heading-section text-text-primary mb-16">Let&apos;s Talk</h1>
          <p className="text-body">Contact page coming soon.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
