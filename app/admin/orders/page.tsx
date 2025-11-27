"use client";

import { useEffect, useState } from "react";
import { Search, Eye } from "lucide-react";

interface Order {
    id: string;
    customer: string;
    date: string;
    total: number;
    status: string;
    items: string[];
}

export default function AdminOrders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await fetch("/api/orders");
                const data = await res.json();
                setOrders(data);
            } catch (error) {
                console.error("Failed to fetch orders", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const filteredOrders = orders.filter((order) =>
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.includes(searchTerm)
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Teslim Edildi": return "bg-green-500/20 text-green-400";
            case "Kargoda": return "bg-blue-500/20 text-blue-400";
            case "Hazırlanıyor": return "bg-yellow-500/20 text-yellow-400";
            default: return "bg-gray-500/20 text-gray-400";
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-display font-bold text-white mb-8">Sipariş Yönetimi</h1>

            {/* Search Bar */}
            <div className="mb-6 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                    type="text"
                    placeholder="Sipariş no veya müşteri ara..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                />
            </div>

            {/* Orders Table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-gray-400 uppercase text-xs font-bold tracking-wider">
                            <tr>
                                <th className="p-4">Sipariş No</th>
                                <th className="p-4">Müşteri</th>
                                <th className="p-4">Tarih</th>
                                <th className="p-4">Tutar</th>
                                <th className="p-4">Durum</th>
                                <th className="p-4 text-right">Detay</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-400">
                                        Yükleniyor...
                                    </td>
                                </tr>
                            ) : filteredOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-400">
                                        Sipariş bulunamadı.
                                    </td>
                                </tr>
                            ) : (
                                filteredOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4 font-mono text-gray-300">#{order.id}</td>
                                        <td className="p-4 font-medium text-white">{order.customer}</td>
                                        <td className="p-4 text-gray-400">{order.date}</td>
                                        <td className="p-4 text-white">₺{order.total}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                                                <Eye size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
