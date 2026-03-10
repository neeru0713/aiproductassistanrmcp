import React,{ useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Unable to load the selected product."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
        Loading product details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
        <Link
          to="/"
          className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <Link
        to="/"
        className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
      >
        Back to Products
      </Link>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr,0.7fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            {product.category}
          </p>
          <h1 className="mt-3 text-4xl font-black text-slate-900">
            {product.name}
          </h1>
          <p className="mt-6 text-base leading-8 text-slate-600">
            {product.description}
          </p>
        </div>

        <div className="rounded-3xl bg-slate-900 p-6 text-white">
          <div className="border-b border-white/10 pb-5">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              Price
            </p>
            <p className="mt-2 text-3xl font-black">${product.price}</p>
          </div>

          <div className="grid gap-5 pt-5">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                Stock
              </p>
              <p className="mt-2 text-lg font-semibold">{product.stock} units</p>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                Created
              </p>
              <p className="mt-2 text-lg font-semibold">
                {new Date(product.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
