"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/lib/data";

export default function ProductsList({ products }: { products: Product[] }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 text-center">
                Tüm Ürünler
            </h1>
            <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
                En seçkin kırtasiye koleksiyonumuzu keşfedin.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <ProductCard product={product} />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
