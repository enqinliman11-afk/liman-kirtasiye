"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/Footer";

export default function SuccessPage() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-6 flex flex-col items-center justify-center text-center min-h-[60vh]">
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle className="text-green-500 w-12 h-12" />
                </div>

                <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                    Siparişiniz Alındı!
                </h1>

                <p className="text-gray-400 text-lg max-w-lg mb-12">
                    Teşekkür ederiz. Siparişiniz başarıyla oluşturuldu ve hazırlanmaya başlandı. Sipariş detayları e-posta adresinize gönderildi.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/urunler">
                        <Button size="lg">Alışverişe Devam Et</Button>
                    </Link>
                    <Link href="/">
                        <Button variant="outline" size="lg">Ana Sayfaya Dön</Button>
                    </Link>
                </div>
            </div>

            <Footer />
        </div>
    );
}
