import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "data", "products.json");

function getProducts() {
    const jsonData = fs.readFileSync(dataFilePath, "utf8");
    return JSON.parse(jsonData);
}

function saveProducts(products: any[]) {
    fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2));
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const body = await request.json();
        const products = getProducts();
        const index = products.findIndex((p: any) => p.id === id);

        if (index === -1) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        products[index] = { ...products[index], ...body };
        saveProducts(products);

        return NextResponse.json(products[index]);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const products = getProducts();
        const filteredProducts = products.filter((p: any) => p.id !== id);

        if (products.length === filteredProducts.length) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        saveProducts(filteredProducts);

        return NextResponse.json({ message: "Product deleted" });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
    }
}
