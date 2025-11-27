export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    stock?: number;
    description?: string;
}

export const products: Product[] = [
    {
        id: "1",
        name: "Mistik Spiral Defter",
        price: 125.90,
        image: "/images/notebook.png",
        category: "Defterler",
    },
    {
        id: "2",
        name: "Premium Tükenmez Kalem Seti",
        price: 450.00,
        image: "/images/pen-set.png",
        category: "Kalemler",
    },
    {
        id: "3",
        name: "Sanatçı Kurşun Kalemleri",
        price: 89.50,
        image: "/images/pencils.png",
        category: "Kalemler",
    },
    {
        id: "4",
        name: "Profesyonel Zımba",
        price: 150.00,
        image: "/images/stapler.png",
        category: "Ofis Gereçleri",
    },
    {
        id: "5",
        name: "Ergonomik Makas",
        price: 75.00,
        image: "/images/scissors.png",
        category: "Ofis Gereçleri",
    },
    {
        id: "6",
        name: "Yüksek Kalite Silgi",
        price: 25.00,
        image: "/images/eraser.png",
        category: "Silgiler",
    },
];
