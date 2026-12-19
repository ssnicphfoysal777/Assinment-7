
import Link from "next/link";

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

            {/* Product Count */}
            <p className="mb-3 text-xs text-gray-500">
                মোট {products.length} টি পণ্য পাওয়া গেছে
            </p>

            {/* Product List */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                {products.map((product) => (
                    <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        className="block rounded-lg border border-gray-200 bg-white p-2 transition-colors hover:border-[#008C45]"
                    >

                        {/* Product Name & Small Icon */}
                        <div className="flex items-center gap-2">

                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F0F5F0] text-base">
                                {product.image || product.categoryIcon || "🛒"}
                            </div>

                            <div className="min-w-0">
                                <h2 className="truncate text-sm font-semibold text-gray-800">
                                    {product.nameBn}
                                </h2>

                                <p className="text-[10px] text-gray-500">
                                    প্রতি {product.unit}
                                </p>
                            </div>

                        </div>

                        {/* Product Price & Price Change */}
                        <div className="mt-2 flex items-end justify-between">

                            <div>
                                <p className="text-[10px] text-gray-500">
                                    আজকের দাম
                                </p>

                                <p className="text-sm font-bold text-gray-800">
                                    ৳{product.today}{" "}
                                    <span className="text-[10px] font-normal text-gray-500">
                                        / {product.unit}
                                    </span>
                                </p>
                            </div>

                            {/* Price Change */}
                            <span
                                className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium ${
                                    product.change?.dir === "up"
                                        ? "bg-red-50 text-red-500"
                                        : product.change?.dir === "down"
                                            ? "bg-green-50 text-green-600"
                                            : "bg-gray-50 text-gray-500"
                                }`}
                            >
                                {product.change?.dir === "up"
                                    ? "▲"
                                    : product.change?.dir === "down"
                                        ? "▼"
                                        : "—"}{" "}
                                {Math.abs(product.change?.pct ?? 0)}%
                            </span>

                        </div>

                    </Link>
                ))}

            </div>
        </main>
    );
}
