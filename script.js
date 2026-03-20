let products = [
    {name: "Phone", price: 1000},
    {name: "Mouse", price: 300},
    {name: "Keyboard", price: 700},
    {name: "Headphones", price: 400}
];

function display(data) {
    let list = document.getElementById("productList");
    list.innerHTML = "";

    data.forEach(p => {
        list.innerHTML += `<li>${p.name} - ₹${p.price}</li>`;
    });
}

function filterProducts(type) {
    if (type === "low") {
        display(products.filter(p => p.price < 500));
    } else if (type === "high") {
        display(products.filter(p => p.price > 500));
    } else {
        display(products);
    }
}

function sortProducts() {
    products.sort((a, b) => a.price - b.price);
    display(products);
}

display(products);