import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-cream">
      <div className="page-wrap flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link to="/" className="font-bold text-slate-900">
            ShopEase
          </Link>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Everyday essentials and thoughtful finds, all in one place.
          </p>
        </div>
        <nav className="flex gap-5 text-sm text-slate-600">
          <Link className="hover:text-brand-600" to="/">
            Home
          </Link>
          <Link className="hover:text-brand-600" to="/products">
            Products
          </Link>
          <Link className="hover:text-brand-600" to="/cart">
            Cart
          </Link>
        </nav>
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} ShopEase. Student project.
        </p>
      </div>
    </footer>
  );
}
