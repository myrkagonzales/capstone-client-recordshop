let cartService;

class ShoppingCartService {

    cart = {
        items: [],
        total: 0
    };

    addToCart(productId) {
        const url = `${config.baseUrl}/cart/products/${productId}`;
        // const headers = userService.getHeaders();

        axios.post(url, {})// ,{headers})
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

                templateBuilder.append("success", {
                    message: "Added to your cart!"
                }, "errors");

            })
            .catch(error => {

                const data = {
                    error: "Add to cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })
    }

    removeFromCart(productId, quantity) {
        const url = `${config.baseUrl}/cart/products/${productId}`;

        axios.put(url, {
            quantity: quantity - 1
        })
            .then(response => {
                this.setCart(response.data);
                this.updateCartDisplay();
                this.loadCartPage();
            })
            .catch(error => {
                templateBuilder.append("error", {
                    error: "Removing product from cart failed."
                }, "errors");
                });
    }

    setCart(data) {
        this.cart = {
            items: [],
            total: 0
        }

        this.cart.total = data.total;

        for (const [key, value] of Object.entries(data.items)) {
            this.cart.items.push(value);
        }
    }

    loadCart() {

        const url = `${config.baseUrl}/cart`;

        axios.get(url)
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Load cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })

    }

    loadCartPage() {
        // templateBuilder.build("cart", this.cart, "main");

        const main = document.getElementById("main")
        main.innerHTML = "";

        let div = document.createElement("div");
        div.classList = "filter-box";
        main.appendChild(div);

        const contentDiv = document.createElement("div")
        contentDiv.id = "content";
        contentDiv.classList.add("content-form");

        const cartHeader = document.createElement("div")
        cartHeader.classList.add("cart-header")

        const h1 = document.createElement("h1")
        h1.innerText = "Cart";
        cartHeader.appendChild(h1);

        if (this.cart.items.length > 0) {
            const button = document.createElement("button");
            button.classList.add("btn")
            button.classList.add("btn-danger")
            button.innerText = "Clear";
            button.addEventListener("click", () => this.clearCart());
            cartHeader.appendChild(button)
        }

        contentDiv.appendChild(cartHeader)
        main.appendChild(contentDiv);

        // Myrka's add message when the cart has no items
        if (this.cart.items.length === 0) {
            const emptyDiv = document.createElement("p");
            emptyDiv.innerText = "Your cart is empty.";
            contentDiv.appendChild(emptyDiv);

            const shoppingLink = document.createElement("a");
            shoppingLink.href = "#"
            shoppingLink.innerText = "Continue Shopping";
            shoppingLink.addEventListener("click", (event) => {
                event.preventDefault();
                loadHome();
            });
            contentDiv.appendChild(shoppingLink);
        }

        // let parent = document.getElementById("cart-item-list");
        this.cart.items.forEach(item => {
            this.buildItem(item, contentDiv)
        });

        // MYRKA'S ADD: display the cart total using the existing .cart-total CSS class
        const totalDiv = document.createElement("h3");
        totalDiv.classList.add("cart-total");
        totalDiv.innerText = `Total: $${Number(this.cart.total || 0).toFixed(2)}`;
        contentDiv.appendChild(totalDiv);

        // let the customer place an order after reviewing their cart
        if (this.cart.items.length > 0 ) {
            const checkoutButton = document.createElement("button");
            checkoutButton.classList.add("btn", "btn-success");
            checkoutButton.innerText = "Proceed to Checkout";

            checkoutButton.addEventListener("click", () => {
                this.checkout();
            });
            contentDiv.appendChild(checkoutButton);
        }
    }

    buildItem(item, parent) {
        let outerDiv = document.createElement("div");
        outerDiv.classList.add("cart-item");

        let div = document.createElement("div");
        outerDiv.appendChild(div);
        let h4 = document.createElement("h4")
        h4.innerText = item.product.name;
        div.appendChild(h4);

        let photoDiv = document.createElement("div");
        photoDiv.classList.add("photo")
        let img = document.createElement("img");
        img.src = `/images/products/${item.product.imageUrl}`
        img.addEventListener("click", () => {
            showImageDetailForm(item.product.name, img.src)
        })
        photoDiv.appendChild(img)
        let priceH4 = document.createElement("h4");
        priceH4.classList.add("price");
        priceH4.innerText = `$${item.product.price}`;
        photoDiv.appendChild(priceH4);
        outerDiv.appendChild(photoDiv);

        let descriptionDiv = document.createElement("div");
        descriptionDiv.innerText = item.product.description;
        outerDiv.appendChild(descriptionDiv);

        let quantityDiv = document.createElement("div")
        quantityDiv.innerText = `Quantity: ${item.quantity}`;
        outerDiv.appendChild(quantityDiv)

        // MYRKA'S ADD: show the crate deal discount if this item has discount percent > 0
        const discountPercent = Number(item.discountPercent || 0);
        if (discountPercent > 0) {
            const discountDiv = document.createElement("div");
            discountDiv.innerText = `Discount: ${Math.round(discountPercent * 100)}% off (Crate Deal)`;
            outerDiv.appendChild(discountDiv);
        }
        // MYRKA'S ADD: show the discounted line total returned by the API
        const lineTotal = Number(item.lineTotal ?? (item.product.price * item.quantity));
        const lineTotalDiv = document.createElement("div");
        lineTotalDiv.innerText = `Line Total: $${lineTotal.toFixed(2)}`;
        outerDiv.appendChild(lineTotalDiv);

        const removeButton = document.createElement("button");
        removeButton.classList.add("btn", "btn-danger");
        removeButton.innerText = "Remove";
        removeButton.addEventListener("click", () => {
            this.removeFromCart(item.product.productId, item.quantity);
        });
        outerDiv.appendChild(removeButton);

        parent.appendChild(outerDiv);
    }
    // sends the customer's cart to the backend to create an order
    checkout()

    {
        const url = `${config.baseUrl}/orders`;

        axios.post(url, {})
            .then(response => {
                // backend clears the cart after successfully creating the order
            this.cart = {
                items: [],
                total: 0
    };
            this.updateCartDisplay();

            // show the order  confirmation returned by the backend
    templateBuilder.build("order-confirmation", response.data, "main");
})
    .catch(error => {
        console.log(error);

        templateBuilder.append("error", {
            error: "Checkout failed. Please check your cart and try again."
        }, "errors");
});
    }
    clearCart()

    {

        const url = `${config.baseUrl}/cart`;

        axios.delete(url)
             .then(response => {
                 this.cart = {
                     items: [],
                     total: 0
                 }

                 this.cart.total = response.data.total;

                 for (const [key, value] of Object.entries(response.data.items)) {
                     this.cart.items.push(value);
                 }

                 this.updateCartDisplay()
                 this.loadCartPage()

             })
             .catch(error => {

                 const data = {
                     error: "Empty cart failed."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }

    updateCartDisplay()
    {
        try {
            const itemCount = this.cart.items.reduce((total, item) => total + item.quantity, 0);
            const cartControl = document.getElementById("cart-items")

            cartControl.innerText = itemCount;
        }
        catch (e) {

        }
    }
}





document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if(userService.isLoggedIn())
    {
        cartService.loadCart();
    }

});
