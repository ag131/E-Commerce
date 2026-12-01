# 🛒 MERN Stack E-Commerce Platform

A full-stack **E-Commerce Web Application** built using modern web technologies that provides a seamless online shopping experience. The platform allows users to browse products, place orders, make secure online payments, track orders, and manage their purchases.

It also includes a powerful **Admin Dashboard** that enables administrators to manage products, monitor orders, update order statuses, and access customer information.

The application integrates multiple payment methods, including **Cash on Delivery (COD), Razorpay, and Stripe**, and uses **Cloudinary** for efficient product image storage and management.

---

## 🚀 Features

### 👤 User Features

- **User Authentication:** Secure user registration and login.
- **Browse Products:** View all available products with detailed descriptions and information.
- **Product Details:** Explore individual product information, images, and pricing.
- **Shopping Experience:** Select products and place orders easily.
- **Multiple Payment Methods:**
  - Cash on Delivery (COD)
  - Razorpay Payment Gateway
  - Stripe Payment Gateway
- **Order Management:** View and manage placed orders.
- **Order Tracking:** Track order status and monitor order progress.
- **Order Cancellation:** Cancel orders according to the application's cancellation rules.
- **Responsive Design:** Access the platform across desktop, tablet, and mobile devices.

### 🔐 Admin Dashboard Features

- **Admin Authentication:** Secure access to the admin panel.
- **Product Management:**
  - Add new products.
  - Remove existing products.
  - View the complete product list.
  - Manage product details and information.
- **Order Management:**
  - View all customer orders.
  - Check order details and payment information.
  - Monitor order status.
  - Update order status (Processing, Shipped, Delivered, etc.).
- **User Management:**
  - View registered users.
  - Access customer information.
  - Monitor customer orders and activities.
- **Dashboard Overview:** Manage products, orders, and customers from a centralized interface.

### ☁️ Cloudinary Integration

The application uses **Cloudinary** for cloud-based image storage and management.

- Upload product images directly to Cloudinary.
- Cloudinary generates a unique image URL for each uploaded image.
- Store the generated image URLs in MongoDB.
- Retrieve and display product images using their stored URLs.
- Reduces the need to store image files directly in the database.

### 💳 Payment Integration

The platform supports three payment methods:

| Payment Method | Description |
|---|---|
| Cash on Delivery | Customers pay when the product is delivered. |
| Razorpay | Secure online payments through Razorpay. |
| Stripe | Online payments using Stripe's payment gateway. |

---

## 🛠️ Technologies Used

### Frontend
- React.js
- Next.js
- HTML5
- CSS3
- JavaScript
- Tailwind CSS (if used)

### Backend
- Node.js
- Express.js
- RESTful APIs

### Database
- MongoDB
- Mongoose

### Cloud Storage
- Cloudinary

### Payment Gateways
- Razorpay
- Stripe

### Development Tools
- Git
- GitHub
- VS Code
- Postman

---

## 🏗️ Application Architecture

The application follows a full-stack architecture in which the frontend communicates with the backend through REST APIs.

1. **Frontend:** Provides the user interface for customers and administrators.
2. **Backend:** Handles authentication, business logic, product management, and order processing.
3. **Database:** MongoDB stores user details, product information, orders, and Cloudinary image URLs.
4. **Cloudinary:** Stores and delivers product images through generated URLs.
5. **Payment Gateways:** Razorpay and Stripe handle online payment processing.

---

## 🔄 How Cloudinary Works in This Project

1. The admin selects and uploads a product image.
2. The backend processes the image upload.
3. The image is uploaded to Cloudinary.
4. Cloudinary generates a secure image URL.
5. The generated URL is saved in MongoDB along with the product details.
6. The frontend retrieves the URL from MongoDB and displays the product image.

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd your-project-folder
```

### 3. Install Dependencies

Install the frontend and backend dependencies separately, depending on your project structure.

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the appropriate backend/frontend directories and configure the required environment variables.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

STRIPE_SECRET_KEY=your_stripe_secret_key
```

Add any additional environment variables required by your project.

**Important:** Never upload your `.env` files or secret API keys to GitHub.

### 5. Run the Application

Start the backend:

```bash
npm run server
```

Start the frontend:

```bash
npm run dev
```

*Note: Use the scripts defined in your respective `package.json` files.*

---

## 🔒 Security

- Secure authentication and authorization.
- Protected admin routes.
- Environment variables for sensitive credentials.
- Secure payment gateway integration.
- Backend validation for important operations.

---

## 🎯 Future Improvements

- Product reviews and ratings.
- Wishlist functionality.
- Advanced product search and filtering.
- Email notifications for order updates.
- Improved analytics and sales reports.
- Enhanced inventory management.

---

## 👨‍💻 Developer

**Abhishek Gupta**

Computer Science Graduate | Full-Stack Developer
---
