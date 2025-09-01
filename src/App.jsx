import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchProducts } from "./core/api";
import ProductCard from "./components/ProductCard";
import Pagination from "./components/Pagination";
import "./styles/globals.css";

export default function App() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8); // page size
  const queryClient = useQueryClient();

  const skip = (page - 1) * limit;

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["products", skip, limit],
    queryFn: () => fetchProducts({ skip, limit }),
    placeholderData: (prev) => prev,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  useEffect(() => {
    const nextSkip = skip + limit;
    console.log(queryClient.getQueryCache().getAll());

    // cache next page
    if (data && skip + limit < (data.total || Infinity)) {
      queryClient.prefetchQuery({
        queryKey: ["products", nextSkip, limit],
        queryFn: () => fetchProducts({ skip: nextSkip, limit }),
      });
    }
  }, [data, skip, limit, queryClient]);

  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="max-w-6xl text-white mx-auto mb-6 flex items-center justify-between gap-4">
        <h1 className="text-1xl md:text-3xl font-bold">Demo Shop</h1>
        <p className="text-sm">
          Show Products — {isFetching ? "Loading..." : `Page ${page}`}
        </p>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-4 gap-4">
          <div className="text-sm text-white">
            Total Products : <span className="font-medium">{total || "—"}</span>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm text-white">Number Per Page</label>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              className="border rounded text-center px-2 py-1 appearance-none"
              style={{
                WebkitAppearance: "none",
                MozAppearance: "none",
                appearance: "none",
                backgroundImage: "none",
              }}
            >
              <option value={8}>8</option>
              <option value={12}>12</option>
              <option value={16}>16</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          // loading skeleton
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: limit }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-lg overflow-hidden shadow-sm flex h-[376px] flex-col"
                aria-hidden="true"
              >
                <div className="h-48 bg-gray-200 animate-pulse" />

                <div className="p-4 flex-1 flex flex-col">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-3 animate-pulse" />
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-4 animate-pulse" />

                  <div className="mt-auto flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="h-5 bg-gray-200 rounded w-1/3 animate-pulse" />
                    </div>
                    <div className="w-24 h-8 bg-blue-500 rounded animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="p-4 bg-red-50 text-red-700 rounded">
            Error: {error.message}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.products.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>

            <Pagination page={page} totalPages={totalPages} setPage={setPage} />
          </>
        )}
      </main>
    </div>
  );
}
