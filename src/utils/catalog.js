export function filterCatalog(display, categories, filters, saved) {
  const f = filters;
  const list = display.filter(p =>
    (!f.cat || p.category === f.cat) &&
    (!f.favorites || saved.includes(p.id)) &&
    (!f.stock || p.stock) &&
    p.price >= Number(f.min) &&
    (f.max === "" || p.price <= Number(f.max)) &&
    [p.name, p.type, p.spec, categories[p.category]]
      .join(" ").toLowerCase().includes(f.query.trim().toLowerCase())
  );
  if (f.sort !== "featured") {
    list.sort((a, b) => (a.price - b.price) * (f.sort === "low" ? 1 : -1));
  }
  return list;
}
