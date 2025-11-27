"use client";

import { motion } from "framer-motion";

export default function AboutContent() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
        >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-8">
                Hikayemiz
            </h1>
            <div className="prose prose-invert prose-lg mx-auto text-gray-300">
                <p className="mb-6">
                    Liman Kırtasiye, sıradan bir kırtasiye dükkanı olmanın ötesinde, hayal gücünün ve yaratıcılığın buluşma noktasıdır. 2025 yılında, dijital dünyanın soğukluğuna inat, kağıdın ve kalemin sıcaklığını korumak amacıyla kurulduk.
                </p>
                <p className="mb-6">
                    Mistik ve büyülü atmosferimiz, içeri adım attığınız anda sizi sarar. Her bir defter, her bir kalem, özenle seçilmiş ve size ilham vermek için raflarımızda yerini almıştır. Bizim için kırtasiye, sadece bir araç değil, bir tutkudur.
                </p>
                <p>
                    Amacımız, size sadece ürün satmak değil, aynı zamanda yaratıcı yolculuğunuzda size eşlik etmektir. Liman Kırtasiye'ye hoş geldiniz; burası sizin güvenli limanınız.
                </p>
            </div>
        </motion.div>
    );
}
