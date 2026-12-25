import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { formatPrice } from "../utils/format";
import Loading from "../components/Loading";

export default function ProductDetails({ products, status, error, onRetry }) {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleAdd = () => {
    dispatch(addToCart({ ...product, quantity }));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };
  if (status === "loading" || status === "idle")
    return (
      <main className="page-wrap">
        <Loading />
      </main>
    );
  if (status === "failed")
    return (
      <main className="page-wrap py-12 text-center">
        <p className="text-brand-700">{error}</p>
        <button onClick={onRetry} className="button-secondary mt-4">
          Try again
        </button>
      </main>
    );
  if (!product)
    return (
      <main className="page-wrap py-16 text-center">
        <h1 className="text-xl font-semibold">Product not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          This product may no longer be available.
        </p>
        <button
          onClick={() => navigate("/products")}
          className="button-primary mt-5"
        >
          Back to Products
        </button>
      </main>
    );
  return (
    <main className="page-wrap py-8 sm:py-12">
      <Link
        to="/products"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-brand-700"
      >
        <ArrowLeft size={16} /> Back to Products
      </Link>
      <div className="grid gap-8 rounded-2xl border border-slate-200 bg-cream p-4 sm:p-7 md:grid-cols-2 md:gap-10">
        <div className="grid min-h-72 place-items-center rounded-xl bg-slate-50 p-5 sm:min-h-[420px]">
          <img
            src={product.images?.[0] || product.thumbnail}
            alt={product.title}
            className="max-h-[390px] w-full object-contain"
          />
        </div>
        <div className="flex flex-col justify-center py-2 md:py-5">
          <p className="text-sm capitalize text-brand-700">
            {product.category}
          </p>
          <h1 className="product-detail-title mt-2 text-2xl tracking-tight text-slate-900 sm:text-3xl">
            {product.title}
          </h1>
          <div className="mt-3 flex items-center gap-2">
            <span className="flex items-center gap-1 text-sm font-medium text-slate-700">
              <Star size={16} className="fill-champagne text-champagne" />{" "}
              {product.rating?.toFixed(1) ?? "No rating"}
            </span>
            <span className="text-slate-300">·</span>
            <span
              className={`text-sm ${product.stock > 0 ? "text-brand-900" : "text-brand-700"}`}
            >
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>
          <p className="mt-5 text-2xl font-bold text-brand-600">
            {formatPrice(product.price)}
          </p>
          <p className="mt-4 leading-7 text-slate-600">{product.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex h-11 items-center rounded-lg border border-slate-200">
              <button
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                disabled={quantity <= 1}
                className="grid h-full w-10 place-items-center text-slate-600 hover:text-brand-700 disabled:opacity-40"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center text-sm font-semibold">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity((value) =>
                    Math.min(product.stock || 99, value + 1),
                  )
                }
                disabled={quantity >= (product.stock || 99)}
                className="grid h-full w-10 place-items-center text-slate-600 hover:text-brand-700 disabled:opacity-40"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={!product.stock}
              className="button-primary min-h-11 flex-1 sm:flex-none"
            >
              <ShoppingBag size={17} />
              {added ? (
                <>
                  <Check size={16} /> Added to cart
                </>
              ) : (
                "Add to Cart"
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
