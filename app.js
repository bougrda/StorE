document.addEventListener("DOMContentLoaded", () => {
    const stockCount = document.getElementById("stock-count");
    const buyButton = document.getElementById("buy-button");
    const message = document.getElementById("message");

    let stock = 10; // المخزون الابتدائي

    // تحديث المخزون على الصفحة
    const updateStock = () => {
        stockCount.textContent = stock;
        if (stock <= 0) {
            buyButton.disabled = true;
            message.textContent = "Sorry, the product is out of stock!";
            message.classList.remove("hidden");
        } else {
            message.classList.add("hidden");
        }
    };

    // عملية الشراء
    buyButton.addEventListener("click", () => {
        if (stock > 0) {
            stock--;
            message.textContent = "Purchase successful! Thank you.";
            message.classList.remove("hidden");
            updateStock();
        }
    });

    updateStock(); // تحديث المخزون عند تحميل الصفحة لأول مرة
});