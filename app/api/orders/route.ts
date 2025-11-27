import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "data", "orders.json");

function getOrders() {
    const jsonData = fs.readFileSync(dataFilePath, "utf8");
    return JSON.parse(jsonData);
}

function saveOrders(orders: any[]) {
    fs.writeFileSync(dataFilePath, JSON.stringify(orders, null, 2));
}

export async function GET() {
    try {
        const orders = getOrders();
        return NextResponse.json(orders);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const orders = getOrders();

        const newOrder = {
            id: Math.floor(1000 + Math.random() * 9000).toString(), // Random 4 digit ID
            date: new Date().toISOString().split('T')[0],
            ...body
        };

        orders.unshift(newOrder); // Add to top
        saveOrders(orders);

        return NextResponse.json(newOrder, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }
}
