"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-display font-bold text-white tracking-wider mb-6 block">
                            LİMAN <span className="text-primary">KIRTASİYE</span>
                        </Link>
                        <p className="text-gray-400 max-w-sm mb-6">
                            Hayal gücünüzü gerçeğe dönüştüren araçlar. Mistik atmosferimizde en kaliteli kırtasiye ürünlerini keşfedin.
                        </p>
                        <div className="flex space-x-4">
                            {[Instagram, Twitter, Facebook].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Hızlı Erişim</h4>
                        <ul className="space-y-4">
                            {[
                                { name: "Ana Sayfa", href: "/" },
                                { name: "Ürünler", href: "/urunler" },
                                { name: "Hakkımızda", href: "/hakkimizda" },
                                { name: "İletişim", href: "/iletisim" },
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-gray-400 hover:text-primary transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-6">İletişim</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li>Liman Caddesi No: 42</li>
                            <li>Kadıköy, İstanbul</li>
                            <li>+90 (212) 555 0123</li>
                            <li>info@limankirtasiye.com</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Liman Kırtasiye. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    );
}
