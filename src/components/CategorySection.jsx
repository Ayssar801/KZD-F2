import { useEffect, useState } from 'react';

function CategorySection() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('/categories.json')
      .then(response => {
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }
        return response.json();
      })
      .then(setCategories)
      .catch(error => {
        console.error('Fout bij ophalen:', error);
      });
  }, []);

  return (
    <section className="categories-section page-width" id="categories" aria-label="Categories">
      <div className="category-grid">
        {categories.map(category => (
          <a
            className="category-card"
            href="#visit"
            id={`category-${category.id}`}
            key={category.id}
          >
            <span className="category-title">{category.title}</span>
            <span className="category-description">{category.description}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
