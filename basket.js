function renderBasket() {
    const basket = JSON.parse(localStorage.getItem("basket")) || [];
    const basketList = document.getElementById("basketList");
    const emptyMsg = document.getElementById("emptyMsg");
    const totalSection = document.getElementById("totalSection");
    const totalPrice = document.getElementById("totalPrice");

    basketList.innerHTML = "";

    if (basket.length === 0) {
        emptyMsg.classList.remove("d-none");
        totalSection.classList.add("d-none");
        return;
    }

    emptyMsg.classList.add("d-none");
    totalSection.classList.remove("d-none");

    let total = 0;

    basket.forEach(function(item) {
        total += item.price * item.quantity;

        basketList.innerHTML += `
            <li class="list-group-item d-flex align-items-center gap-3">
                <img src="${item.image}" width="70" height="70" style="object-fit:cover; border-radius:8px;">
                <div class="flex-grow-1">
                    <h5 class="mb-0">${item.name}</h5>
                    <small class="text-muted">$${item.price} x ${item.quantity}</small>
                </div>
                <span class="fw-bold text-success">$${(item.price * item.quantity).toFixed(2)}</span>
                <button class="btn btn-danger btn-sm" onclick="removeItem(${item.id})">Remove</button>
            </li>
        `;
    });

    totalPrice.textContent = total.toFixed(2);
}

function removeItem(id) {
    let basket = JSON.parse(localStorage.getItem("basket")) || [];
    basket = basket.filter(item => item.id !== id);
    localStorage.setItem("basket", JSON.stringify(basket));
    renderBasket();
}

function clearBasket() {
    localStorage.removeItem("basket");
    renderBasket();
}

renderBasket();