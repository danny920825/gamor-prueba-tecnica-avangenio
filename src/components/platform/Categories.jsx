const categories = [
  { id: "01", title: "Action Games", featured: true },
  { id: "02", title: "Sports Games" },
  { id: "03", title: "Adventure Games" },
  { id: "04", title: "Arcade Games" },
  { id: "05", title: "Fantasy Game" },
  { id: "06", title: "Strategy Game" },
  { id: "07", title: "Shooter Games" },
  { id: "08", title: "All Categories", viewAll: true },
];

export default function Categories() {
  return (
    <section className="categories">
      <div className="categories__head">
        <h3 className="sectionTitle">Trending Categories</h3>
      </div>

      <div className="categories__grid">
        {categories.map((category) => (
          <article
            key={category.id}
            className={[
              "catCard",
              category.featured ? "catCard--featured" : "",
              category.viewAll ? "catCard--viewAll" : "",
            ].join(" ")}
          >
            <span className="catCard__id">/{category.id}</span>
            <h4 className="catCard__title">{category.title}</h4>
            <span className="catCard__arrow">→</span>
          </article>
        ))}
      </div>
    </section>
  );
}
