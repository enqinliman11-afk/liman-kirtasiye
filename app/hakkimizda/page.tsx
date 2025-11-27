import { Metadata } from "next";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/Footer";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
    title: "Hakkımızda | Liman Kırtasiye",
    description: "Liman Kırtasiye'nin hikayesi, vizyonu ve misyonu.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
            <Navbar />
            <section className="pt-32 pb-20 px-6 container mx-auto">
                <AboutContent />
            </section>
            <Footer />
        </main>
    );
}
