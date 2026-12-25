import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Plus, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { formatPrice } from "../utils/format";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const handleAdd = () => {
    dispatch(addToCart(product));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };
  return (
    <article className="product-card group overflow-hidden rounded-xl border border-slate-200 bg-cream">
      <Link
        to={`/products/${product.id}`}
        className="block overflow-hidden bg-slate-50"
        aria-label={`View ${product.title}`}
      >
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          loading="lazy"
          className="h-52 w-full object-contain p-5 transition duration-300 group-hover:scale-[1.03] sm:h-56"
        />
      </Link>
      <div className="p-4">
        <p className="mb-1 truncate text-xs capitalize text-slate-500">
          {product.category}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="line-clamp-2 min-h-11 font-medium leading-5 text-slate-900 hover:text-brand-700"
        >
          {product.title}
        </Link>
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="font-semibold text-brand-600">
            {formatPrice(product.price)}
          </p>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <Star size={14} className="fill-champagne text-champagne" />
            {product.rating?.toFixed(1) ?? "—"}
          </span>
        </div>
        <div className="mt-4 flex gap-2">
          <Link
            to={`/products/${product.id}`}
            className="button-secondary flex-1"
          >
            View details
          </Link>
          <button
            onClick={handleAdd}
            className="button-primary flex-1 px-2"
            aria-label={`Add ${product.title} to cart`}
          >
            {added ? (
              <>
                <Check size={15} /> Added
              </>
            ) : (
              <>
                <Plus size={15} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
