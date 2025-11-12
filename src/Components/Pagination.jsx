function Pagination({ page, setPage, total }) {
  return (
    <div className="flex justify-center items-center gap-4 mt-6">
      <button
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
        className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:bg-gray-300 transition"
      >
        ⬅ Prev
      </button>
      <span className="text-gray-700 font-medium">
        {page + 1} / {total}
      </span>
      <button
        disabled={page === total - 1}
        onClick={() => setPage(page + 1)}
        className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:bg-gray-300 transition"
      >
        Next ➡
      </button>
    </div>
  );
}

export default Pagination;
