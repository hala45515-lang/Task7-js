const products = [
    { name: "iPhone 14", brand: "Apple", category: "Mobile", price: 37000, inStock: true, rating: 4.8 },
    { name: "Galaxy S24", brand: "Samsung", category: "Mobile", price: 32000, inStock: true, rating: 4.5 },
    { name: "MacBook Air", brand: "Apple", category: "Laptop", price: 52000, inStock: true, rating: 4.9 },
    { name: "ThinkPad X1", brand: "Lenovo", category: "Laptop", price: 48000, inStock: false, rating: 4.6 },
    { name: "HP Pavilion", brand: "HP", category: "Laptop", price: 30000, inStock: true, rating: 4.2 },
    { name: "AirPods Pro", brand: "Apple", category: "Accessories", price: 12000, inStock: true, rating: 4.7 },
    { name: "Galaxy Watch", brand: "Samsung", category: "Smart Watch", price: 15000, inStock: true, rating: 4.4 },
    { name: "Fitbit Charge 6", brand: "Fitbit", category: "Smart Watch", price: 9000, inStock: true, rating: 4.3 }
  ]; 


//Gategory Filter
  const CategoryFilter = products.filter((product) => 
    product.category === "Laptop" 
  && product.rating > 4.5
  );

//Brand Filter
const BrandFilter = products.filter((product) => 
    product.brand === "Apple");

//Price Filter
const CheapProducts= products.filter((product) => product.price<10000 && product.inStock === true);
  

//price analysis
const totalAvaliablePrice = products
.filter((product) => product.inStock)
.reduce((sum, product) => sum + product.price, 0);


//Top Rated
const topRatedProduct = products.sort((hightestRatedP, lowestRatedP) => 
  lowestRatedP.rating - hightestRatedP.rating)[0];

//print function
function printProducts(title, arr) {
  console.log(title);
  arr.forEach((product) => console.log(` ${product.name} - ${product.brand} - ${product.category} - ${product.price} - ${product.rating}⭐`));
}

printProducts("Laptop list:", CategoryFilter);
printProducts("Apple Products:", BrandFilter);
printProducts("Cheap Products:", CheapProducts);

console.log("Total price of available products:", totalAvaliablePrice);
console.log("Top Rated Product:");
console.log(`${topRatedProduct.name} - ${topRatedProduct.brand} - ${topRatedProduct.category} - ${topRatedProduct.price} - ${topRatedProduct.rating}⭐`);

//Name map
const productNames = products.map(product => product.name);
console.log(productNames);