import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (!products.length)
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-cream px-5 py-14 text-center">
        <p className="font-medium text-slate-800">No products found</p>
        <p className="mt-1 text-sm text-slate-500">
          Try another search or clear your filters.
        </p>
      </div>
    );
  return (
    <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
