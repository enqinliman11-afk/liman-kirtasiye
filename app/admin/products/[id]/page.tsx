"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { Product } from "@/lib/data";

export default function EditProductPage() {
    const params = useParams();
    const id = params?.id as string;
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/products`);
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

    if (loading) return <div className="text-white">Yükleniyor...</div>;
    if (!product) return <div className="text-white">Ürün bulunamadı.</div>;

    return (
        <div>
            <h1 className="text-3xl font-display font-bold text-white mb-8">Ürünü Düzenle</h1>
            <ProductForm initialData={product} isEdit />
        </div>
    );
}
