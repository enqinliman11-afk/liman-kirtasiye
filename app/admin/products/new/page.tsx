"use client";

import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
    return (
        <div>
            <h1 className="text-3xl font-display font-bold text-white mb-8">Yeni Ürün Ekle</h1>
            <ProductForm />
        </div>
    );
}
