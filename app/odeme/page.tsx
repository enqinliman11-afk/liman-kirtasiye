"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/Footer";

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        city: "",
        zip: "",
        cardName: "",
        cardNumber: "",
        expiry: "",
        cvc: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Create Order
            const orderData = {
                customer: `${formData.firstName} ${formData.lastName}`,
                total: totalPrice,
                status: "Hazırlanıyor",
                items: items.map(item => `${item.name} (x${item.quantity})`),
                address: `${formData.address}, ${formData.city} ${formData.zip}`,
                email: formData.email
            };

            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(orderData),
            });

            if (res.ok) {
                clearCart();
                router.push("/odeme/basarili");
            } else {
                alert("Sipariş oluşturulurken bir hata oluştu.");
            }
        } catch (error) {
            console.error("Checkout error", error);
            alert("Bir hata oluştu.");
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-black text-white">
                <Navbar />
                <div className="pt-32 pb-20 container mx-auto px-6 text-center">
                    <h1 className="text-3xl font-display font-bold mb-4">Sepetiniz Boş</h1>
                    <p className="text-gray-400 mb-8">Ödeme yapmak için sepetinize ürün eklemelisiniz.</p>
                    <Button onClick={() => router.push("/urunler")}>Alışverişe Dön</Button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-4xl font-display font-bold mb-12 text-center">Ödeme</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Form Section */}
                    <div>
                        <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-2">Teslimat Bilgileri</h2>
                        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Ad</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        required
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Soyad</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        required
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">E-posta</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Adres</label>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Şehir</label>
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        value={formData.city}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Posta Kodu</label>
                                    <input
                                        type="text"
                                        name="zip"
                                        required
                                        value={formData.zip}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    />
                                </div>
                            </div>

                            <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-2 pt-8">Ödeme Bilgileri</h2>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Kart Üzerindeki İsim</label>
                                <input
                                    type="text"
                                    name="cardName"
                                    required
                                    value={formData.cardName}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Kart Numarası</label>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    required
                                    placeholder="0000 0000 0000 0000"
                                    value={formData.cardNumber}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Son Kullanma Tarihi</label>
                                    <input
                                        type="text"
                                        name="expiry"
                                        required
                                        placeholder="MM/YY"
                                        value={formData.expiry}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">CVC</label>
                                    <input
                                        type="text"
                                        name="cvc"
                                        required
                                        placeholder="123"
                                        value={formData.cvc}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    />
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div>
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sticky top-32">
                            <h2 className="text-xl font-bold mb-6">Sipariş Özeti</h2>

                            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-sm font-medium text-white">{item.name}</h3>
                                            <p className="text-xs text-gray-400">Adet: {item.quantity}</p>
                                            <p className="text-sm font-bold text-primary">₺{item.price * item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-white/10 pt-4 space-y-2 mb-6">
                                <div className="flex justify-between text-gray-400">
                                    <span>Ara Toplam</span>
                                    <span>₺{totalPrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-400">
                                    <span>Kargo</span>
                                    <span>Ücretsiz</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold text-white pt-2">
                                    <span>Toplam</span>
                                    <span>₺{totalPrice.toFixed(2)}</span>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                form="checkout-form"
                                className="w-full py-4 text-lg"
                                disabled={loading}
                            >
                                {loading ? "İşleniyor..." : `Ödeme Yap (₺${totalPrice.toFixed(2)})`}
                            </Button>

                            <p className="text-xs text-center text-gray-500 mt-4">
                                Güvenli ödeme altyapısı ile korunmaktadır.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
