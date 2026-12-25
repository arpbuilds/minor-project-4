import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotal,
} from "../redux/cartSlice";
import { formatPrice } from "../utils/format";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  if (!items.length)
    return (
      <main className="page-wrap flex min-h-[55vh] flex-col items-center justify-center py-16 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-700">
          <ShoppingBag size={28} />
        </span>
        <h1 className="mt-5 text-2xl font-bold text-slate-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Looks like you haven’t added anything yet.
        </p>
        <Link to="/products" className="button-primary mt-6">
          Continue Shopping
        </Link>
      </main>
    );
  return (
    <main className="page-wrap py-8 sm:py-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Your selections</p>
          <h1 className="section-title mt-1">
            Shopping cart{" "}
            <span className="text-lg font-medium text-slate-400">
              ({items.reduce((sum, item) => sum + item.quantity, 0)})
            </span>
          </h1>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-900"
        >
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-cream">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-wrap items-center gap-4 border-b border-slate-100 p-4 last:border-b-0 sm:flex-nowrap sm:p-5"
            >
              <Link
                to={`/products/${item.id}`}
                className="grid h-20 w-20 shrink-0 place-items-center rounded-lg bg-slate-50"
              >
                <img
                  src={item.thumbnail || item.images?.[0]}
                  alt={item.title}
                  className="h-full w-full object-contain p-2"
                />
              </Link>
              <div className="min-w-[130px] flex-1">
                <Link
                  to={`/products/${item.id}`}
                  className="font-medium text-slate-900 hover:text-brand-700"
                >
                  {item.title}
                </Link>
                <p className="mt-1 text-sm text-slate-500">
                  {formatPrice(item.price)} each
                </p>
              </div>
              <div className="flex h-9 items-center rounded-lg border border-slate-200">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="grid h-full w-9 place-items-center text-slate-600 hover:text-brand-700"
                  aria-label={`Decrease ${item.title} quantity`}
                >
                  <Minus size={14} />
                </button>
                <span className="w-7 text-center text-sm font-medium">
                  {item.quantity}
                </span>
                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="grid h-full w-9 place-items-center text-slate-600 hover:text-brand-700"
                  aria-label={`Increase ${item.title} quantity`}
                >
                  <Plus size={14} />
                </button>
              </div>
              <p className="w-24 text-right font-semibold text-brand-600">
                {formatPrice(item.price * item.quantity)}
              </p>
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-brand-50 hover:text-brand-700"
                aria-label={`Remove ${item.title} from cart`}
              >
                <Trash2 size={17} />
              </button>
            </article>
          ))}
        </section>
        <aside className="rounded-xl border border-slate-200 bg-cream p-5">
          <h2 className="font-semibold text-slate-900">Order summary</h2>
          <div className="mt-5 flex justify-between border-b border-slate-100 pb-4 text-sm text-slate-600">
            <span>Subtotal</span>
            <span className="font-medium text-slate-900">
              {formatPrice(total)}
            </span>
          </div>
          <div className="mt-4 flex justify-between text-base font-semibold text-brand-600">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Shipping and taxes are not included.
          </p>
          <button
            onClick={() =>
              window.alert(
                "Thanks! Checkout is for demonstration purposes only.",
              )
            }
            className="button-primary mt-5 w-full"
          >
            Checkout
          </button>
          <button
            onClick={() => dispatch(clearCart())}
            className="mt-3 w-full py-2 text-sm font-medium text-slate-500 hover:text-brand-700"
          >
            Clear cart
          </button>
        </aside>
      </div>
    </main>
  );
}
