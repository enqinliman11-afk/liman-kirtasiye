"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export default function ContactContent() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
        >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 text-center">
                İletişim
            </h1>

            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">Adınız Soyadınız</label>
                        <input
                            type="text"
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                            placeholder="Adınız"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">E-posta Adresiniz</label>
                        <input
                            type="email"
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                            placeholder="ornek@email.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">Mesajınız</label>
                        <textarea
                            rows={4}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                            placeholder="Bize ne söylemek istersiniz?"
                        />
                    </div>
                    <Button className="w-full" size="lg">
                        Gönder
                    </Button>
                </form>
            </div>

            <div className="mt-12 text-center text-gray-400">
                <p className="mb-2">Liman Caddesi No: 42, Kadıköy, İstanbul</p>
                <p>+90 (212) 555 0123</p>
                <p>info@limankirtasiye.com</p>
            </div>
        </motion.div>
    );
}
