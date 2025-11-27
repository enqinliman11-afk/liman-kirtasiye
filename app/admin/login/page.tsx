"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function AdminLogin() {
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === "admin123") {
            document.cookie = "admin_token=true; path=/";
            router.push("/admin");
        } else {
            setError("Hatalı şifre");
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm"
            >
                <h1 className="text-3xl font-display font-bold text-white mb-2 text-center">Yönetici Girişi</h1>
                <p className="text-gray-400 text-center mb-8">Lütfen devam etmek için şifrenizi girin.</p>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                            placeholder="Şifre"
                        />
                        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    </div>
                    <Button className="w-full" size="lg">
                        Giriş Yap
                    </Button>
                </form>
            </motion.div>
        </div>
    );
}
