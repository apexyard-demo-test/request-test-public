export function lowStock(items) {
  return items
    .filter((item) => item.inStock < item.reorderAt)
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}
