"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/Button";

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero.png"
                    alt="Liman Kırtasiye Atmosfer"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Warm Nostalgic Overlay */}
                <div className="absolute inset-0 bg-orange-900/30 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-orange-950/40 to-black/90" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.2,
                                delayChildren: 2.2, // Wait for preloader
                            },
                        },
                    }}
                >
                    <motion.h2
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
                        }}
                        className="text-primary font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base"
                    >
                        Hayal Gücünün Sınırlarını Zorla
                    </motion.h2>
                    <motion.h1
                        variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
                        }}
                        className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight"
                    >
                        LİMAN <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            KIRTASİYE
                        </span>
                    </motion.h1>
                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
                        }}
                        className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
                    >
                        Sıradanlığın ötesinde, mistik ve büyülü bir atmosferde en kaliteli kırtasiye ürünlerini keşfedin.
                    </motion.p>
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
                        }}
                        className="flex flex-col md:flex-row items-center justify-center gap-4"
                    >
                        <Link href="/urunler" className="w-full md:w-auto">
                            <Button size="lg" className="w-full text-lg">
                                Koleksiyonu Keşfet
                            </Button>
                        </Link>
                        <Link href="/hakkimizda" className="w-full md:w-auto">
                            <Button variant="outline" size="lg" className="w-full text-lg">
                                Hakkımızda
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-[30px] h-[50px] rounded-full border-2 border-white/20 flex justify-center p-2">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="w-1.5 h-1.5 bg-primary rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
}
