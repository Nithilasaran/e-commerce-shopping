export default function Filters({ search, category, sort, categories, onChange }) {
  return (
    <div className="filters">
      <input type="search" placeholder="Search by title" aria-label="Search by title"
        value={search} onChange={(e) => onChange('search', e.target.value)} />
      <select aria-label="Category" value={category} onChange={(e) => onChange('category', e.target.value)}>
        <option value="">All categories</option>
        {categories.map((name) => <option key={name} value={name}>{name}</option>)}
      </select>
      <select aria-label="Sort" value={sort} onChange={(e) => onChange('sort', e.target.value)}>
        <option value="">Default order</option>
        <option value="low">Price: low to high</option>
        <option value="high">Price: high to low</option>
      </select>
    </div>
  )
}
