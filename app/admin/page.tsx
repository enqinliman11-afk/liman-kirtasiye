"use client";

import { motion } from "framer-motion";
import { DollarSign, Package, ShoppingBag, TrendingUp } from "lucide-react";

const stats = [
    { name: "Toplam Satış", value: "₺12,450", icon: DollarSign, change: "+12%" },
    { name: "Aktif Siparişler", value: "24", icon: ShoppingBag, change: "+4" },
    { name: "Toplam Ürün", value: "6", icon: Package, change: "0" },
    { name: "Aylık Büyüme", value: "%18", icon: TrendingUp, change: "+2%" },
];

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Oca', satis: 4000 },
    { name: 'Şub', satis: 3000 },
    { name: 'Mar', satis: 2000 },
    { name: 'Nis', satis: 2780 },
    { name: 'May', satis: 1890 },
    { name: 'Haz', satis: 2390 },
    { name: 'Tem', satis: 3490 },
];

export default function AdminDashboard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-3xl font-display font-bold mb-8">Panel Özeti</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-primary/20 rounded-xl">
                                    <Icon className="text-primary" size={24} />
                                </div>
                                <span className="text-green-400 text-sm font-medium">{stat.change}</span>
                            </div>
                            <h3 className="text-gray-400 text-sm font-medium mb-1">{stat.name}</h3>
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                        </div>
                    );
                })}
            </div>

            {/* Sales Chart */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl h-[400px]">
                <h2 className="text-xl font-bold mb-6">Satış Grafiği</h2>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{
                            top: 10,
                            right: 30,
                            left: 0,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient id="colorSatis" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ff5722" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#ff5722" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="name" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="satis" stroke="#ff5722" fillOpacity={1} fill="url(#colorSatis)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
