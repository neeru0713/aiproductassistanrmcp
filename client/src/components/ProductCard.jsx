import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            {product.category}
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-900">
            {product.name}
          </h2>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
          ${product.price}
        </span>
      </div>

      <p className="mb-5 text-sm leading-6 text-slate-600">
        {product.description}
      </p>

      <div className="mt-auto">
        <Link
          to={`/products/${product._id}`}
          className="inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
