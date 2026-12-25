import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";

export default function Home({ products, status, error, onRetry }) {
  const featured = products.slice(0, 4);
  return (
    <>
      <section className="page-wrap pt-8 sm:pt-12">
        <div className="hero-panel overflow-hidden rounded-2xl border border-brand-100 bg-brand-50 px-6 py-12 sm:px-12 sm:py-16">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-cream px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
              A little something for everyone
            </span>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Everything You Need,
              <br className="hidden sm:block" /> All in One Place
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Explore everyday essentials, useful finds, and a few things you
              didn’t know you needed.
            </p>
            <Link
              to="/products"
              className="button-primary mt-7 inline-flex px-5 py-3"
            >
              Shop Now <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="page-wrap py-12 sm:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Picked for you</p>
            <h2 className="section-title mt-1">Featured products</h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            Browse all <ArrowRight size={15} />
          </Link>
        </div>
        {status === "loading" || status === "idle" ? (
          <Loading />
        ) : status === "failed" ? (
          <div className="rounded-xl border border-brand-100 bg-brand-50 p-6 text-center">
            <p className="text-sm text-brand-700">{error}</p>
            <button onClick={onRetry} className="button-secondary mt-3">
              Try again
            </button>
          </div>
        ) : products.length ? (
          <ProductGrid products={featured} />
        ) : (
          <p className="py-12 text-center text-slate-500">
            No products are available right now.
          </p>
        )}
      </section>
      <section className="border-y border-slate-200 bg-cream">
        <div className="page-wrap grid gap-6 py-8 sm:grid-cols-3">
          {[
            [PackageCheck, "A good range", "Find useful things for every day."],
            [
              ShieldCheck,
              "Easy shopping",
              "Browse, choose, and add to your cart.",
            ],
            [
              CheckCircle2,
              "Made for convenience",
              "Keep your cart saved between visits.",
            ],
          ].map(([Icon, title, text]) => (
            <div key={title} className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                <Icon size={19} />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
