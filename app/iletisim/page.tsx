import { Metadata } from "next";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/Footer";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = {
    title: "İletişim | Liman Kırtasiye",
    description: "Bizimle iletişime geçin. Adres, telefon ve e-posta bilgilerimiz.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
            <Navbar />
            <section className="pt-32 pb-20 px-6 container mx-auto">
                <ContactContent />
            </section>
            <Footer />
        </main>
    );
}
