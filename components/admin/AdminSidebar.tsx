"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { name: "Panel", href: "/admin", icon: LayoutDashboard },
    { name: "Ürünler", href: "/admin/products", icon: Package },
    { name: "Siparişler", href: "/admin/orders", icon: ShoppingCart },
    { name: "Ayarlar", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-black border-r border-white/10 min-h-screen p-6 flex flex-col">
            <div className="mb-10">
                <h1 className="text-2xl font-display font-bold text-white">
                    LİMAN <span className="text-primary">PANEL</span>
                </h1>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors",
                                isActive
                                    ? "bg-primary text-white"
                                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <Icon size={20} />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <button
                onClick={() => {
                    document.cookie = "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT";
                    window.location.href = "/admin/login";
                }}
                className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors mt-auto"
            >
                <LogOut size={20} />
                <span className="font-medium">Çıkış Yap</span>
            </button>
        </aside>
    );
}
