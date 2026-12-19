
import { notFound } from "next/navigation";
import { Noto_Sans_Bengali } from "next/font/google";

// বাংলা ফন্ট
const notoBengali = Noto_Sans_Bengali({
    subsets: ["bengali"],
    weight: ["400", "500", "600", "700"],
    display: "swap",
});

// Product Type
type Market = {
    market: string;
    division: string;
    min: number;
    max: number;
};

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
    markets: Market[];
};

type PageProps = {
    params: Promise<{
        slug: string;
    }>;
};

// বাংলা সংখ্যা Formatter
const bnNumber = (value: number) =>
    new Intl.NumberFormat("bn-BD").format(value);

// API Response থেকে Product বের করা
function getProduct(data: any): Product | null {
    if (Array.isArray(data)) {
        return data[0] ?? null;
    }

    if (data?.data) {
        return Array.isArray(data.data)
            ? data.data[0] ?? null
            : data.data;
    }

    return data ?? null;
}

// Product Details Page
export default async function ProductDetailsPage({
    params,
}: PageProps) {
    const { slug } = await params;

    let product: Product | null = null;

    try {
        const productsRes = await fetch(
            "https://openapi.programming-hero.com/api/bazardor/products",
            { cache: "no-store" }
        );

        if (!productsRes.ok) {
            throw new Error("Products fetch failed");
        }

        const productsData = await productsRes.json();

        const products: Product[] = Array.isArray(productsData)
            ? productsData
            : Array.isArray(productsData.data)
                ? productsData.data
                : [];

        const selectedProduct = products.find(
            (item) => item.slug === slug
        );

        if (!selectedProduct) {
            notFound();
        }

        const detailsRes = await fetch(
            `https://openapi.programming-hero.com/api/bazardor/products/${selectedProduct.id}`,
            { cache: "no-store" }
        );

        if (!detailsRes.ok) {
            throw new Error("Product details fetch failed");
        }

        const detailsData = await detailsRes.json();

        product = getProduct(detailsData);

    } catch (error) {
        console.error("Product Details Error:", error);
        throw error;
    }

    if (!product) {
        notFound();
    }

    const marketPrices: Market[] = product.markets ?? [];

    const minPrice = marketPrices.length
        ? Math.min(...marketPrices.map((market) => market.min))
        : null;

    const maxPrice = marketPrices.length
        ? Math.max(...marketPrices.map((market) => market.max))
        : null;

    const getMarketAverage = (market: Market) =>
        (market.min + market.max) / 2;

    const avgPrice = marketPrices.length
        ? Math.round(
            marketPrices.reduce(
                (total, market) => total + getMarketAverage(market),
                0
            ) / marketPrices.length
        )
        : null;

    return (
        <main className="min-h-screen bg-[#F0F5F0] px-4 py-4 sm:py-6">

            <div className="mx-auto w-full max-w-212.5">

                {/* Product Summary Card */}
                <section className={`${notoBengali.className} rounded-xl border border-gray-100 bg-white p-3 sm:p-4`}>

                    <div className="flex items-center justify-between gap-3">

                        <div className="flex min-w-0 items-center gap-3">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F0F5F0] text-2xl">
                                {product.image || product.categoryIcon || "🛒"}
                            </div>

                            <div className="min-w-0">

                                <h1 className="text-base font-bold text-[#26332B]">
                                    {product.nameBn}
                                </h1>

                                <p className="text-xs text-gray-500">
                                    {product.categoryNameBn} · প্রতি {product.unit}
                                </p>

                            </div>

                        </div>

                        {/* Today's Price */}
                        <div className="shrink-0 rounded-lg bg-[#F0F5F0] px-3 py-2 text-center">

                            <p className="text-[10px] text-gray-500">
                                আজকের দাম
                            </p>

                            <h2 className="text-xl font-bold text-[#008C45] tabular-nums">
                                ৳{bnNumber(product.today)}
                            </h2>

                            <p className="text-[10px] text-gray-500">
                                / {product.unit}
                            </p>

                            <p className={`text-[10px] font-medium tabular-nums ${
                                product.change?.dir === "up"
                                    ? "text-red-500"
                                    : product.change?.dir === "down"
                                        ? "text-green-600"
                                        : "text-gray-500"
                            }`}>
                                {product.change?.dir === "up"
                                    ? "↑"
                                    : product.change?.dir === "down"
                                        ? "↓"
                                        : "—"}{" "}
                                {bnNumber(Math.abs(product.change?.pct ?? 0))}%
                            </p>

                        </div>

                    </div>

                </section>

                {/* Price Summary & Market Table */}
                <section className={`${notoBengali.className} mt-3 rounded-xl border border-gray-100 bg-white p-3 sm:p-4`}>

                    <h2 className="mb-3 text-xs font-semibold text-gray-800">
                        দামের সারসংক্ষেপ
                    </h2>

                    <div className="grid grid-cols-3 gap-2">

                        {/* Minimum Price */}
                        <div className="rounded-lg border border-gray-100 p-2">

                            <p className="text-[10px] text-gray-500">
                                সর্বনিম্ন দাম
                            </p>

                            <p className="mt-1 text-sm font-bold text-[#008C45] tabular-nums">
                                {minPrice !== null ? `৳${bnNumber(minPrice)}` : "—"}
                            </p>

                            <p className="text-[9px] text-gray-500">
                                বাজারের সর্বনিম্ন দর
                            </p>

                        </div>

                        {/* Maximum Price */}
                        <div className="rounded-lg border border-gray-100 p-2">

                            <p className="text-[10px] text-gray-500">
                                সর্বোচ্চ দাম
                            </p>

                            <p className="mt-1 text-sm font-bold text-red-500 tabular-nums">
                                {maxPrice !== null ? `৳${bnNumber(maxPrice)}` : "—"}
                            </p>

                            <p className="text-[9px] text-gray-500">
                                বাজারের সর্বোচ্চ দর
                            </p>

                        </div>

                        {/* Average Price */}
                        <div className="rounded-lg border border-gray-100 p-2">

                            <p className="text-[10px] text-gray-500">
                                গড় দাম
                            </p>

                            <p className="mt-1 text-sm font-bold text-[#008C45] tabular-nums">
                                {avgPrice !== null ? `৳${bnNumber(avgPrice)}` : "—"}
                            </p>

                            <p className="text-[9px] text-gray-500">
                                সব বাজারের গড়
                            </p>

                        </div>

                    </div>

                    {/* Market Price Table */}
                    <h2 className="mb-2 mt-4 text-xs font-semibold text-gray-800">
                        বাজারভিত্তিক আজকের দাম
                    </h2>

                    <div className="overflow-x-auto">

                        <table className="w-full border-collapse text-[10px]">

                            <thead>
                                <tr className="bg-[#F0F5F0] text-gray-600">

                                    <th className="p-2 text-left font-medium">
                                        বাজার
                                    </th>

                                    <th className="p-2 text-left font-medium">
                                        বিভাগ
                                    </th>

                                    <th className="p-2 text-right font-medium">
                                        সর্বনিম্ন
                                    </th>

                                    <th className="p-2 text-right font-medium">
                                        সর্বোচ্চ
                                    </th>

                                    <th className="p-2 text-right font-medium">
                                        গড়
                                    </th>

                                </tr>
                            </thead>

                            <tbody>

                                {marketPrices.length > 0 ? (
                                    marketPrices.map((market, index) => (

                                        <tr
                                            key={`${market.market}-${index}`}
                                            className={`border-b border-gray-300 ${
                                                index % 2 === 0
                                                    ? "bg-[#F0F5F0]"
                                                    : "bg-white"
                                            }`}
                                        >

                                            <td className="whitespace-nowrap p-2 text-left text-gray-800">
                                                {market.market}
                                            </td>

                                            <td className="whitespace-nowrap p-2 text-left text-gray-700">
                                                {market.division}
                                            </td>

                                            <td className="whitespace-nowrap p-2 text-right text-gray-800 tabular-nums">
                                                ৳{bnNumber(market.min)}
                                            </td>

                                            <td className="whitespace-nowrap p-2 text-right text-gray-800 tabular-nums">
                                                ৳{bnNumber(market.max)}
                                            </td>

                                            <td className="whitespace-nowrap p-2 text-right text-gray-800 tabular-nums">
                                                ৳{bnNumber(Math.round(getMarketAverage(market)))}
                                            </td>

                                        </tr>

                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="p-4 text-center text-gray-500"
                                        >
                                            বাজারের তথ্য পাওয়া যায়নি।
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

            </div>

        </main>
    );
}
