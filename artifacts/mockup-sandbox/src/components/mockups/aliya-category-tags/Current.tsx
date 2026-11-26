import "./_group.css";

const categories = [
  { label: "Beauty", tone: "tag-beauty" },
  { label: "Fashion", tone: "tag-fashion" },
  { label: "Lifestyle", tone: "tag-lifestyle" },
  { label: "Tech & Software", tone: "tag-tech" },
];

export function Current() {
  return (
    <main className="category-stage">
      <div className="category-tags" aria-label="Content categories">
        {categories.map((category) => (
          <span className={`category-tag ${category.tone}`} key={category.label}>
            {category.label}
          </span>
        ))}
      </div>
    </main>
  );
}
