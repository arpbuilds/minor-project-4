import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useSelector } from "react-redux";
import { selectCartCount } from "../redux/cartSlice";

export default function Navbar() {
  const count = useSelector(selectCartCount);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const submitSearch = (event) => {
    event.preventDefault();
    navigate(
      `/products${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ""}`,
    );
    setMenuOpen(false);
  };
  const navLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? "nav-link-active" : ""}`;
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-cream/95 backdrop-blur-sm">
      <div className="page-wrap flex h-[72px] items-center justify-between gap-5">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight text-slate-900"
          aria-label="ShopEase home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
            <ShoppingBag size={19} />
          </span>{" "}
          ShopEase
        </Link>
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Main navigation"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
        </nav>
        <form
          onSubmit={submitSearch}
          className="hidden w-full max-w-sm items-center rounded-lg border border-slate-200 bg-slate-50 px-3 focus-within:border-brand-600 focus-within:bg-cream sm:flex"
        >
          <Search size={17} className="text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products..."
            className="w-full bg-transparent px-2 py-2.5 text-sm outline-none"
            aria-label="Search products"
          />
        </form>
        <Link
          to="/cart"
          className="relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100"
          aria-label={`Cart, ${count} items`}
        >
          <ShoppingBag size={21} />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[11px] font-semibold text-white">
              {count}
            </span>
          )}
        </Link>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-[-12px] grid h-10 w-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menuOpen && (
        <div className="border-t border-slate-100 px-5 pb-4 md:hidden">
          <form
            onSubmit={submitSearch}
            className="my-3 flex items-center rounded-lg border border-slate-200 px-3"
          >
            <Search size={17} className="text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products..."
              className="w-full px-2 py-2.5 text-sm outline-none"
            />
          </form>
          <div className="flex gap-5">
            <NavLink
              onClick={() => setMenuOpen(false)}
              to="/"
              end
              className={navLinkClass}
            >
              Home
            </NavLink>
            <NavLink
              onClick={() => setMenuOpen(false)}
              to="/products"
              className={navLinkClass}
            >
              Products
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
