const categoriesListRef = document.querySelectorAll("#categories .item");
console.log(`Number of categories: ${categoriesListRef.length}`);

categoriesListRef.forEach((item) => {
  const categoryTitle = item.querySelector("h2").textContent;
  const categoryItems = item.querySelectorAll("ul li").length;
  console.log(`Category: ${categoryTitle}`);
  console.log(`Elements: ${categoryItems}`);
});
