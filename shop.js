const products = [
    { id: 1, name: "Headphones", price: 49.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
    { id: 2, name: "Keyboard", price: 29.99, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400" },
    { id: 3, name: "Mouse", price: 19.99, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400" },
    { id: 4, name: "Monitor", price: 199.99, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400" },
    { id: 5, name: "Webcam", price: 39.99, image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400" },
    { id: 6, name: "USB Hub", price: 14.99, image: "https://images.unsplash.com/photo-1618641986557-1ecd230959aa?w=400" },
    { id: 7, name: "Mousepad", price: 9.99, image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400" },
    { id: 8, name: "Laptop Stand", price: 34.99, image: "https://images.unsplash.com/photo-1611186871525-25057b4b1d8b?w=400" },
    { id: 9, name: "Phone Stand", price: 12.99, image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400" },
    { id: 10, name: "Desk Lamp", price: 24.99, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400" },
];


const productList = document.getElementById("productList");

products.forEach(function(product) {
    productList.innerHTML += `
        <div class="col-md-3 mb-4">
            <div class="card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-success fw-bold">$${product.price}</p>
                    <button class="btn btn-primary mt-auto" onclick="addToBasket(${product.id})">
                        Add to Basket
                    </button>
                </div>
            </div>
        </div>
    `;
});

function updateCount() {
    const basket = JSON.parse(localStorage.getItem("basket")) || [];
    const total = basket.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("basketCount").textContent = total;
}

function addToBasket(id) {
    const product = products.find(p => p.id === id);
    let basket = JSON.parse(localStorage.getItem("basket")) || [];

    const existing = basket.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        basket.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("basket", JSON.stringify(basket));
    updateCount();
}


updateCount();