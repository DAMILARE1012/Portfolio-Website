export default function SkillCategoryList({ categories }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {categories.map((category) => (
        <div key={category.id} className="border-t border-line pt-5">
          <h3 className="font-semibold text-ink">{category.title}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {category.items.map((item) => (
              <li key={item} className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
