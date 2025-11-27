"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Button } from "./ui/Button";
import { Product } from "@/lib/data";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
    product: Product;
    index?: number;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();
    const router = useRouter();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product);
    };

    return (
        <motion.div
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-lg hover:shadow-primary/20 transition-all duration-300 will-change-transform cursor-pointer"
            onClick={() => router.push(`/urun/${product.id}`)}
        >
            {/* Image Container */}
            <div className="relative h-64 w-full bg-white/5 p-6 flex items-center justify-center overflow-hidden">
                {/* Optimized Gradient Overlay - reduced opacity/blur cost */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500 will-change-transform"
                    priority={false}
                />

                {/* Quick Add Button */}
                <div className="absolute bottom-4 right-4 z-20 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <Button
                        size="icon"
                        className="rounded-full shadow-xl hover:scale-110 transition-transform"
                        onClick={handleAddToCart}
                    >
                        <ShoppingCart size={18} />
                    </Button>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 backdrop-blur-none">
                <p className="text-xs text-primary font-medium uppercase tracking-wider mb-1">
                    {product.category}
                </p>
                <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                </h3>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">
                        ₺{product.price.toFixed(2)}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
