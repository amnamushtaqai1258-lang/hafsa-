let defaultProducts = [

  {
    name:"Face Wash",
    price:"Rs. 1200",
    image:"https://images.unsplash.com/photo-1556228578-8c89e6adf883"
  },

  {
    name:"Skin Serum",
    price:"Rs. 2500",
    image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
  }

];

let savedProducts =
JSON.parse(localStorage.getItem("products"));

let products = [];

if(savedProducts){

  products = defaultProducts.concat(savedProducts);

}else{

  products = defaultProducts;
}

let container =
document.getElementById("productsContainer");

container.innerHTML = "";

products.forEach(function(product){

  container.innerHTML += `

  <div class="product-card">

    <img src="${product.image}" width="200">

    <h2>${product.name}</h2>

    <h3>${product.price}</h3>

  </div>

  `;
});