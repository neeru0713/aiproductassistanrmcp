import React,{ useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import api from "../services/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const endpoint = searchTerm.trim()
          ? `/products/search?q=${encodeURIComponent(searchTerm.trim())}`
          : "/products";

        const response = await api.get(endpoint);
        setProducts(response.data);
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Unable to load products right now."
        );
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-700 p-8 text-white shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
          AI Product Assistant
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight">
          Browse products from a MERN app backed by an MCP-ready catalog.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-200">
          This portfolio demo shows a React storefront, Express APIs, MongoDB
          persistence, and an MCP server that exposes product tools for AI
          models.
        </p>

        <form
          className="mt-6 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            setSearchTerm(searchInput.trim());
          }}
        >
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            className="w-full flex-1 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-300 focus:border-emerald-300 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-2xl bg-white/90 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white"
          >
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          Loading products...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          No products found.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
