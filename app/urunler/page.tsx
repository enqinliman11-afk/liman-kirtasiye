import { Metadata } from "next";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/Footer";
import ProductsList from "@/components/ProductsList";

export const metadata: Metadata = {
    title: "Ürünler | Liman Kırtasiye",
    description: "En kaliteli kırtasiye ürünleri, defterler, kalemler ve daha fazlası.",
};

async function getProducts() {
    // In a real app, this would be an API call or DB query.
    // Since we are using local API routes, we need an absolute URL or direct logic.
    // For simplicity in this environment, we'll fetch from the API using absolute URL if possible,
    // or better yet, just import the logic since we are on the server.
    // But to keep it consistent with the architecture, let's fetch.

    try {
        const res = await fetch("http://localhost:3000/api/products", { cache: "no-store" });
        if (!res.ok) return [];
        return res.json();
    } catch (e) {
        return [];
    }
}

export default async function ProductsPage() {
    const products = await getProducts();

    return (
        <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
            <Navbar />
            <section className="pt-32 pb-20 px-6 container mx-auto">
                <ProductsList products={products} />
            </section>
            <Footer />
        </main>
    );
}
