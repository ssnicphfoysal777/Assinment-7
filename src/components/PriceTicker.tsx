
"use client";

import { useEffect, useState } from "react";

// Product Data Type
type Product = {
  id: number;
  nameBn: string;
  today: number;
  yesterday: number;
  unit: string;
  categoryIcon?: string;
  change?: {
    dir?: "up" | "down" | "flat";
    pct?: number;
  };
};

// API থেকে Products বের করা
function getProducts(payload: unknown): Product[] {
  if (Array.isArray(payload)) {
    return payload as Product[];
  }

  if (typeof payload === "object" && payload !== null) {
    const data = payload as Record<string, unknown>;

    if (Array.isArray(data.data)) {
      return data.data as Product[];
    }

    if (Array.isArray(data.products)) {
      return data.products as Product[];
    }

    if (
      typeof data.data === "object" &&
      data.data !== null &&
      Array.isArray((data.data as Record<string, unknown>).products)
    ) {
      return (data.data as Record<string, unknown>)
        .products as Product[];
    }
  }

  return [];
}

const PriceTicker = () => {
  // Products State
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch Products From API
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://openapi.programming-hero.com/api/bazardor/products",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const result: unknown = await response.json();

        setProducts(getProducts(result));
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Price Ticker Error:", err);
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="h-10 flex items-center justify-center border-y border-gray-100 text-xs text-gray-500">
        বাজার দর লোড হচ্ছে...
      </div>
    );
  }

  // Error State
  if (error || products.length === 0) {
    return (
      <div className="h-10 flex items-center justify-center border-y border-gray-100 text-xs text-gray-500">
        বাজার দর লোড করা যাচ্ছে না।
      </div>
    );
  }

  // Price Ticker Item
  const TickerItems = () => (
    <>
      {products.map((product, index) => {
        const direction =
          product.change?.dir ??
          (product.today > product.yesterday
            ? "up"
            : product.today < product.yesterday
              ? "down"
              : "flat");

        const percentage = Math.abs(product.change?.pct ?? 0);

        const unit =
          product.unit === "kg"
            ? "টাকা/কেজি"
            : product.unit === "litre"
              ? "টাকা/লিটার"
              : `টাকা/${product.unit}`;

        return (
          <div
            key={`${product.id}-${index}`}
            className="flex shrink-0 items-center gap-1.5 px-4 text-xs"
          >
            <span>{product.categoryIcon || "🛒"}</span>

            <span className="font-medium text-gray-700">
              {product.nameBn}
            </span>

            <span className="text-gray-600">
              {product.today.toLocaleString("bn-BD")} {unit}
            </span>

            {direction === "up" && (
              <span className="font-semibold text-red-500">
                ▲ {percentage.toLocaleString("bn-BD")}%
              </span>
            )}

            {direction === "down" && (
              <span className="font-semibold text-green-600">
                ▼ {percentage.toLocaleString("bn-BD")}%
              </span>
            )}

            {direction === "flat" && (
              <span className="text-gray-400">— ০%</span>
            )}

            <span className="ml-2 h-4 border-r border-gray-200" />
          </div>
        );
      })}
    </>
  );

  return (
    <div className="w-full overflow-hidden border-y border-gray-100 bg-white">
      <div className="ticker-track flex w-max items-center py-2">

        {/* First Group */}
        <div className="flex shrink-0 items-center">
          <TickerItems />
        </div>

        {/* Duplicate Group For Infinite Scrolling */}
        <div
          className="flex shrink-0 items-center"
          aria-hidden="true"
        >
          <TickerItems />
        </div>

      </div>

      {/* Scrolling Animation */}
      <style jsx>{`
        .ticker-track {
          animation: ticker-scroll 100s linear infinite;
          will-change: transform;
        }

        @keyframes ticker-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default PriceTicker;
