import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center text-center p-6 selection:bg-primary selection:text-white">
            <h1 className="text-9xl font-display font-bold text-primary opacity-20 select-none">404</h1>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Sayfa Kayıp</h2>
                <p className="text-gray-400 text-lg max-w-md mb-8">
                    Aradığınız sayfa, tozlu rafların arasında kaybolmuş gibi görünüyor.
                </p>
                <Link href="/">
                    <Button size="lg">Ana Sayfaya Dön</Button>
                </Link>
            </div>
        </div>
    );
}
