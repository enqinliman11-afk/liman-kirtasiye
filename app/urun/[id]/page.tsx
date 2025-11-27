"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/data";

export default function ProductDetailPage() {
    const params = useParams();
    const id = params?.id as string;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addItem } = useCart();

    useEffect(() => {
        if (!id) return;

        const fetchProduct = async () => {
            try {
                const res = await fetch("/api/products");
                const data = await res.json();
                const found = data.find((p: Product) => p.id === id);
                setProduct(found || null);
            } catch (error) {
                console.error("Failed to fetch product", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            addItem(product, quantity);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white">
                Yükleniyor...
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white">
                Ürün bulunamadı.
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-6">
                <Link
                    href="/urunler"
                    className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft size={20} className="mr-2" />
                    Tüm Ürünlere Dön
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative aspect-square rounded-2xl overflow-hidden border border-white/10"
                    >
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </motion.div>

                    {/* Details Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col justify-center"
                    >
                        <span className="text-primary font-medium tracking-widest uppercase mb-4">
                            {product.category}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                            {product.name}
                        </h1>
                        <p className="text-3xl font-bold text-white mb-8">₺{product.price}</p>

                        <p className="text-gray-400 text-lg leading-relaxed mb-10">
                            {product.description || "Bu ürün için henüz bir açıklama girilmemiş."}
                        </p>

                        {/* Actions */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-6">
                                <span className="text-gray-400 font-medium">Adet:</span>
                                <div className="flex items-center gap-4 bg-white/5 rounded-xl p-2 border border-white/10">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="p-2 hover:text-primary transition-colors"
                                    >
                                        <Minus size={20} />
                                    </button>
                                    <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="p-2 hover:text-primary transition-colors"
                                    >
                                        <Plus size={20} />
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Button onClick={handleAddToCart} size="lg" className="flex-1 text-lg py-6">
                                    <ShoppingBag className="mr-2" />
                                    Sepete Ekle
                                </Button>
                            </div>

                            <div className="pt-8 border-t border-white/10 text-sm text-gray-500">
                                <p>Stok Durumu: {product.stock ? `${product.stock} adet` : "Stokta Var"}</p>
                                <p className="mt-2">Ücretsiz Kargo: 500 TL üzeri alışverişlerde</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
