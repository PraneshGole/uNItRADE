import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

const conditionStyles: Record<string, string> = {
  "Like New": "bg-green-100 text-green-800 border-green-200",
  Good: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Used: "bg-gray-100 text-gray-600 border-gray-200",
};

export default function ProductCard({ product }: ProductCardProps) {
  const { name, price, oldPrice, seller, avatar, emoji, condition } = product;

  const formatINR = (n: number) =>
    "₹" + n.toLocaleString("en-IN");

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-green-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-100 transition-all duration-200 flex flex-col">
      {/* Image / Emoji area */}
      <div className="relative h-44 bg-green-50 flex items-center justify-center text-6xl">
        <span>{emoji}</span>
        <span
          className={`absolute top-2.5 right-2.5 text-[11px] font-bold px-2 py-0.5 rounded-md border ${conditionStyles[condition]}`}
        >
          {condition}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-gray-800 text-sm leading-snug mb-1 line-clamp-2">
          {name}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="font-display text-xl font-bold text-green-700">
            {formatINR(price)}
          </span>
          <span className="text-xs text-gray-400 line-through">
            {formatINR(oldPrice)}
          </span>
        </div>

        {/* Seller */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3 mt-auto">
          <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-bold text-green-700 flex-shrink-0">
            {avatar}
          </div>
          {seller}
        </div>

        {/* CTA */}
        <button className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-green-200 bg-green-50 text-green-700 text-sm font-bold hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-150">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
          Chat to Buy
        </button>
      </div>
    </div>
  );
}
