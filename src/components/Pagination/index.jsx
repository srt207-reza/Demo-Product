export default function Pagination({ page, totalPages, setPage }) {
  const pagesToShow = 5;
  const start = Math.max(1, page - Math.floor(pagesToShow / 2));
  const end = Math.min(totalPages, start + pagesToShow - 1);
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex items-center gap-2 flex-wrap justify-center mt-6">
      <button
        className="px-3 py-1 bg-white border rounded disabled:opacity-50"
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
      >
        Prev
      </button>

      {start > 1 && (
        <>
          <button
            className="px-3 py-1 bg-white border rounded"
            onClick={() => setPage(1)}
          >
            1
          </button>
          {start > 2 && <span className="px-2 text-white">…</span>}
        </>
      )}

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => setPage(p)}
          className={`px-3 py-1 border rounded ${
            p === page ? "bg-blue-500 text-white" : "bg-white"
          }`}
        >
          {p}
        </button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-2 text-white">…</span>}
          <button
            className="px-3 py-1 bg-white border rounded"
            onClick={() => setPage(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        className="px-3 py-1 bg-white border rounded disabled:opacity-50"
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}
