
import Link from "next/link";

const categories = [
   { name: "চাল", slug: "chal", icon: "🍚" },
  { name: "ডাল", slug: "dal", icon: "🫘" },
  { name: "তেল", slug: "tel", icon: "🛢️" },
  { name: "সবজি", slug: "sobji", icon: "🥬" },
  { name: "মাছ", slug: "mach", icon: "🐟" },
  { name: "মাংস", slug: "mangsho", icon: "🍗" },
  { name: "মসলা", slug: "mosla", icon: "🌶️" },   
];

export default function CategoryNav() {
  return (
    <nav className="w-full">
      <div className="mx-auto flex w-full max-w-212.5 items-center justify-between gap-1 overflow-x-auto px-3 py-3">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-[#008C45]"
          >
            <span>{category.icon}</span>
            <span>{category.name}</span>
          </Link>
        ))}

      </div>
    </nav>
  );
}
