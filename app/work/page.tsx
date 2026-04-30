import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24">
        <div className="section-container">
          <p className="label-accent mb-4">Portfolio</p>
          <h1 className="heading-section text-white mb-16">All Work</h1>
          <p className="text-body">Case studies coming soon.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
