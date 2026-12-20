
import Link from "next/link";
import CategoryProductList from "@/components/CategoryProductList";

// Category Page
// API থেকে নির্দিষ্ট ক্যাটাগরির প্রোডাক্ট নিয়ে আসবে

type Product = {
    id: number;
    slug: string;
    nameBn: string;
    category: string;
    categoryNameBn: string;
    categoryIcon: string;
    unit: string;
    image: string;
    today: number;
    yesterday: number;
    lastWeek: number;
    lastMonth: number;
    change: {
        dir: "up" | "down" | "flat";
        pct: number;
    };
};

type CategoryPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function CategoryPage({
    params,
}: CategoryPageProps) {
    // URL থেকে Category Slug নেওয়া
    const { slug } = await params;

    // API থেকে Category অনুযায়ী Product আনা
    let products: Product[] = [];

    try {
        const res = await fetch(
            `https://openapi.programming-hero.com/api/bazardor/products?category=${slug}`,
            {
                cache: "no-store",
            }
        );

        if (!res.ok) {
            throw new Error("Failed to fetch products");
        }

        // API Response
        const data = await res.json();

        products = Array.isArray(data)
            ? data
            : Array.isArray(data.data)
                ? data.data
                : [];

    } catch (error) {
        console.error("Product Fetch Error:", error);
    }

    // কোনো Product না থাকলে
    if (products.length === 0) {
        return (
            <div className="mx-auto max-w-212.5 px-4 py-10 text-center">
                <h2 className="text-xl font-semibold text-gray-800">
                    কোনো পণ্য পাওয়া যায়নি!
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    এই ক্যাটাগরিতে বর্তমানে কোনো পণ্য নেই।
                </p>
            </div>
        );
    }

    // Category Name
    const categoryName = products[0].categoryNameBn;
    const categoryIcon = products[0].categoryIcon;

    return (
        <main className="mx-auto max-w-212.5 px-4 py-6">

            {/* Category Heading */}
            <div className="mb-4 flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-3">
                <span className="text-2xl">
                    {categoryIcon}
                </span>

                <div>
                    <h1 className="text-lg font-bold text-gray-800">
                        {categoryName}
                    </h1>

                    <p className="text-xs text-gray-500">
                        {categoryName} বাজারদর ও পরিবর্তন
                    </p>
                </div>
            </div>

            {/* Product List & Filter */}
            <CategoryProductList products={products} />

        </main>
    );
}
