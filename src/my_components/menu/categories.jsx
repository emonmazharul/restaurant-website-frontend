export function CategoryMenu({
  categories,
  setActiveCategory,
  activeCategory,
}) {
  return (
    <div className="flex overflow-x-auto lg:flex-col lg:w-1/6 gap-2 border-b lg:border-b-0  pb-2 lg:pb-0">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
            activeCategory === cat
              ? "bg-primary text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => setActiveCategory(cat)}
        >
          {cat.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
