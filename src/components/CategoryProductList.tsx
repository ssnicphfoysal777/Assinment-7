
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Product = {
    id: number;
    slug: string;
    nameBn: string;
    categoryIcon: string;
    unit: string;
    image: string;
    today: number;
    change: {
        dir: "up" | "down" | "flat";
        pct: number;
    };
};

type CategoryProductListProps = {
    products: Product[];
};

export default function CategoryProductList({
    products,
}: CategoryProductListProps) {
    const [sortBy, setSortBy] = useState("default");

    const sortedProducts = useMemo(() => {
        const result = [...products];

        if (sortBy === "low-to-high") {
            result.sort((a, b) => a.today - b.today);
        }

        if (sortBy === "high-to-low") {
            result.sort((a, b) => b.today - a.today);
        }

        return result;
    }, [products, sortBy]);

    return (
        <>
            {/* Product Count & Filter */}
            <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-xs text-gray-500">
                    মোট {products.length} টি পণ্য পাওয়া গেছে
                </p>

                <div className="flex shrink-0 items-center gap-2">
                    <label
                        htmlFor="product-sort"
                        className="text-xs text-gray-500"
                    >
                        সাজান
                    </label>

                    <select
                        id="product-sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-[#008C45]"
                    >
                        <option value="default">ডিফল্ট</option>
                        <option value="low-to-high">
                            দাম: কম থেকে বেশি
                        </option>
                        <option value="high-to-low">
                            দাম: বেশি থেকে কম
                        </option>
                    </select>
                </div>
            </div>

            {/* Product List */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                {sortedProducts.map((product) => (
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
        </>
    );
}
