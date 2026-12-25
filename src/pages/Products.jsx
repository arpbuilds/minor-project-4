import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";

export default function Products({ products, status, error, onRetry }) {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const search = params.get("search") || "";
  const categories = useMemo(
    () =>
      [
        ...new Set(products.map((product) => product.category).filter(Boolean)),
      ].sort(),
    [products],
  );
  const filtered = useMemo(() => {
    const list = products.filter(
      (product) =>
        product.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "all" || product.category === category),
    );
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, search, category, sort]);
  const clearFilters = () => {
    setParams({});
    setCategory("all");
    setSort("featured");
  };
  return (
    <main className="page-wrap py-9 sm:py-12">
      <div className="mb-7">
        <p className="eyebrow">Our collection</p>
        <h1 className="section-title mt-1">All products</h1>
        <p className="mt-2 text-sm text-slate-500">
          Find something you’ll love from our latest selection.
        </p>
      </div>
      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-cream p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-slate-600">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="filter-select mt-1"
            >
              <option value="all">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item} className="capitalize">
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-slate-600">
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="filter-select mt-1"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>
        <button
          onClick={clearFilters}
          className="self-start text-sm font-medium text-brand-700 hover:text-brand-900 sm:self-end sm:pb-2"
        >
          Clear filters
        </button>
      </div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {status === "succeeded" ? `${filtered.length} products` : " "}
          {search && <span> matching “{search}”</span>}
        </p>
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
      ) : (
        <ProductGrid products={filtered} />
      )}
    </main>
  );
}
