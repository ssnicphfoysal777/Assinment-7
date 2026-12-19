
import Link from "next/link";

type Product = {
  id: number;
  slug: string;
  nameBn: string;
  category: string;
  categoryNameBn: string;
  categoryIcon: string;
  unit: string;
  today: number;
  yesterday: number;
  change: {
    dir: "up" | "down" | "flat";
    pct: number;
  };
};

const bnNumber = (value: number) =>
  new Intl.NumberFormat("bn-BD").format(value);

function getProducts(data: any): Product[] {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.products)) return data.products;
  return [];
}

function ProductCard({ product }: { product: Product }) {
  const direction = product.change?.dir ?? "flat";
  const percentage = Math.abs(product.change?.pct ?? 0);

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group rounded-xl border border-[#E6ECE6] bg-white p-3 transition-all duration-200 hover:-translate-y-1 hover:border-[#B8DCC4] hover:shadow-md sm:p-4"
    >
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F5F0] text-xl">
          {product.categoryIcon || "🛒"}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-[#26332B] group-hover:text-[#008C45]">
            {product.nameBn}
          </h3>
          <p className="mt-0.5 text-[11px] text-gray-500">
            {product.categoryNameBn} · প্রতি {product.unit}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div>
          <p className="text-[11px] text-gray-500">আজকের দাম</p>
          <p className="mt-1 text-lg font-bold text-[#26332B]">
            ৳{bnNumber(product.today)}
            <span className="ml-1 text-[10px] font-normal text-gray-500">
              /{product.unit}
            </span>
          </p>
        </div>

        <div
          className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
            direction === "up"
              ? "bg-red-50 text-red-600"
              : direction === "down"
                ? "bg-green-50 text-green-600"
                : "bg-gray-100 text-gray-500"
          }`}
        >
          {direction === "up" ? "▲" : direction === "down" ? "▼" : "—"}{" "}
          {bnNumber(percentage)}%
        </div>
      </div>

      <div className="mt-3 border-t border-dashed border-gray-200 pt-2">
        <p className="text-[10px] text-gray-500">
          গতকালের দাম: ৳{bnNumber(product.yesterday)}
        </p>
      </div>
    </Link>
  );
}

function ProductSection({
  title,
  description,
  products,
}: {
  title: string;
  description: string;
  products: Product[];
}) {
  if (products.length === 0) return null;

  return (
    <section className="mt-7">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-[#26332B] sm:text-xl">
            {title}
          </h2>
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>

        <span className="shrink-0 rounded-full bg-[#E8F5EC] px-3 py-1 text-xs font-semibold text-[#008C45]">
          {bnNumber(products.length)} টি পণ্য
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default async function MarketOverview({
  onlyAllProducts = false,
}: {
  onlyAllProducts?: boolean;
}) {
  let products: Product[] = [];

  try {
    const response = await fetch(
      "https://openapi.programming-hero.com/api/bazardor/products",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Products API fetch failed");
    }

    const data = await response.json();
    products = getProducts(data);
  } catch (error) {
    console.error("Market Overview Error:", error);
  }

  const increasingProducts = products.filter(
    (product) => product.change?.dir === "up"
  );

  const decreasingProducts = products.filter(
    (product) => product.change?.dir === "down"
  );

  return (
    <section className="w-full bg-[#F0F5F0] px-4 pb-10 pt-2 sm:pb-12">
      <div className="mx-auto w-full max-w-212.5">
        {!onlyAllProducts && (
          <>
            <ProductSection
              title="📈 দাম বাড়ছে"
              description="যেসব পণ্যের দাম আগের তুলনায় বেড়েছে"
              products={increasingProducts}
            />

            <ProductSection
              title="📉 দাম কমছে"
              description="যেসব পণ্যের দাম আগের তুলনায় কমেছে"
              products={decreasingProducts}
            />
          </>
        )}

        <ProductSection
          title="🛒 সকল পণ্যের দাম"
          description="বাজারের সব পণ্যের সর্বশেষ দাম এক জায়গায়"
          products={products}
        />

        {products.length === 0 && (
          <div className="mt-8 rounded-xl border border-[#E6ECE6] bg-white p-8 text-center">
            <p className="text-3xl">🛒</p>
            <h2 className="mt-3 font-semibold text-[#26332B]">
              পণ্যের তথ্য পাওয়া যায়নি
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              অনুগ্রহ করে কিছুক্ষণ পরে আবার চেষ্টা করুন।
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
