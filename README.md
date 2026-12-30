# 🎶 OTRO ROLLO! — Record Shop

**Music is universal. No matter where you're from or what you listen to, there's a record for everyone.**

Welcome to **OTRO ROLLO!**, a full-stack record shop project built around the love of music and the experience of discovering something new.

This repository contains the **frontend** of the application. It connects to a Java Spring Boot REST API to retrieve products, manage shopping carts, and complete purchases.

## 🔗 Project Repositories

| Project | Repository |
|---|---|
| Frontend | [OTRO ROLLO! Client](https://github.com/myrkagonzales/capstone-client-recordshop) |
| Backend | [OTRO ROLLO! API](https://github.com/myrkagonzales/record-shop-api) |

The frontend and backend are maintained in separate repositories and communicate through REST API requests.

## 🛍️ Features

- **Storefront:** Browse the available music collection.
- **Product Filtering:** Filter products by category, genre, and price.
- **Product Details:** View individual album information, descriptions, prices, and availability.
- **Shopping Cart:** Add products, update quantities, and remove items.
- **Vinyl Crate Deal:** Receive a 10% discount on vinyl records when purchasing three or more.
- **Checkout:** Submit an order through the backend API.
- **Order Confirmation:** View order details after a successful checkout.
- **User Accounts:** Log in and access account-related features.

## 📸 Application Screenshots

### Storefront & Product Browsing

![OTRO ROLLO Storefront](https://raw.githubusercontent.com/myrkagonzales/record-shop-api/master/images/OTRO-ROLLO-Storefront.png)

### Shopping Cart & Vinyl Crate Deal

![OTRO ROLLO Shopping Cart](https://raw.githubusercontent.com/myrkagonzales/record-shop-api/master/images/OTRO-ROLLO-Cart-Crate-Deal.png)

### Checkout Response

![Insomnia Checkout Response](https://raw.githubusercontent.com/myrkagonzales/record-shop-api/master/images/Insomnia%20Checkout.png)

## 🎨 Design & Branding

OTRO ROLLO! uses a Mexican-inspired visual identity with warm colors, bold accents, and a playful storefront design.

**Color palette:**
- Sunset Gold — `#E6A23C`
- Burnt Orange — `#D95735`
- Turquoise — `#168C8C`
- Espresso — `#30251F`
- Sandy Beige — `#E9CBA8`
- Golden Cream — `#F2D6A2`

## 🧰 Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript
- Axios
- Handlebars
- Bootstrap

**Development Tools**
- IntelliJ IDEA
- Git & GitHub
- Insomnia

## ⚙️ Running the Frontend

The frontend communicates with the backend API, so the backend must be running before using the application.

1. Clone this repository:
   ```bash
   git clone https://github.com/myrkagonzales/capstone-client-recordshop.git
   ```

2. Open the project in IntelliJ IDEA.

3. Make sure the backend API is running at:
   ```text
   http://localhost:8080
   ```

4. Check the frontend configuration to make sure the API base URL points to the running backend.

5. Open `index.html` using your local development server.

## 🔌 Backend Connection

The frontend uses Axios to send HTTP requests to the Spring Boot API.

The backend handles product data, user authentication, shopping cart operations, inventory updates, and order processing.

For backend implementation details, visit the [OTRO ROLLO! API repository](https://github.com/myrkagonzales/record-shop-api).

## 🌟 About This Project

OTRO ROLLO! was developed as part of my software development capstone experience. Building both the frontend and backend gave me the opportunity to bring together the concepts I learned throughout the course, from working with APIs and databases to creating an interactive application.

This project represents more than just a record shop. It reflects the progress I've made, the challenges I've worked through, and what I've learned along the way.

**Music is universal. Welcome to OTRO ROLLO!** 🎵
