
async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products?limit=20");
        if (!response.ok) {
            throw new Error("API fetching failure");
        }
        const data = await response.json();
        display(data.products); // callback function

    } catch (error) {
        console.error(error);
    }
}
function display(products) {
    const container = document.getElementById("products-container");
    products.forEach(singleProduct => {                  // forEach = create column for every products
        const column = document.createElement("div");   // create div element for every column or products
        column.className = "col-md-4 col-lg-3";

        // create HTML tags inside the products
        column.innerHTML = `
    <div class= "card product-card shadow-sm h-100">
    
    <img src="${singleProduct.thumbnail}" class="card-img-top p-3" />
    <div class="card-body d-flex flex-column">
    <h6 class="card-title text-truncate">${singleProduct.title}</h6> 
      <div class="d-flex align-items-center justify-content-between">
            <h6 class="card-text fw-bold text-success mb-2">$${singleProduct.price}</h6>
             <p class="fw-bold">⭐${singleProduct.rating}</p>
      </div>
            <h6 class="card-title text-truncate">${singleProduct.description}</h6>
            <button class="btn btn-primary mt-auto">Add to Cart</button>
    </div>
    </div>
        
    `;
        container.appendChild(column);
    })
}
fetchProducts();


















