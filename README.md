# 📰 News Portal - A Professional MERN Stack Application

**News Portal** is a complete Full-Stack web application where registered users can publish breaking news articles and general readers can explore news from various categories. It is built following the **MVC (Model-View-Controller)** architecture and modern security protocols.

---

## 🚀 Features

### **Core Functionalities**
*   **User Authentication:** Secure login and registration system using JWT (JSON Web Tokens) and password hashing with Bcrypt.
*   **Home Page Hero:** Automatically fetches and displays the top 6 trending news articles on the homepage.
*   **Dynamic News Feed:** Users can browse all news articles by category in a responsive grid layout.
*   **Detailed View:** Each news article has a dedicated details page including image, description, full content, and author information.
*   **User Dashboard:** Registered users can create, update, and delete their own news articles from the dashboard.
*   **Profile Management:** Users can update their name, email, and password.

### **Technical Highlights**
*   **Professional API Design:** Built with Restful API endpoints.
*   **State Management:** Global user authentication handled using Redux Toolkit.
*   **Middleware Security:** Protected routes secured with custom authMiddleware.
*   **Responsive UI:** Fully responsive design using Tailwind CSS 4 (Mobile, Tablet, and Desktop friendly).

---

## 🛠️ Tech Stack

**Frontend:**
- React 19 (Vite)
- Redux Toolkit (State Management)
- React Router Dom 7 (Routing)
- Axios (API Calls)
- Tailwind CSS 4 (Styling)

**Backend:**
- Node.js & Express.js
- MongoDB Atlas (Database)
- Mongoose (ODM)
- JWT (Authentication)
- Bcrypt.js (Security)

---

## ⚙️ Installation & Setup

### **1. Clone the repository**
```bash
git clone [https://github.com/yourusername/news-portal.git](https://github.com/yourusername/news-portal.git)
cd news-portal
```

### **2. Server Setup**
cd server
npm install

### **3. Client Setup**
cd client
npm install

## 📡 API Endpoints
```bash
Auth Routes
Method	Endpoint	Description
POST	/api/auth/register	Register a new user
POST	/api/auth/login	Login user & get token
```
```bash
News Routes
Method	Endpoint	Description
GET	/api/news	Get all news articles
GET	/api/news/top	Get top 6 news for home page
GET	/api/news/:id	Get single news details
POST	/api/news	Create news (Protected)
DELETE	/api/news/:id	Delete news (Protected/Owner)
```
```bash
news-portal/
├── client/           # React Frontend
│   ├── src/
│   │   ├── app/      # Redux Store
│   │   ├── features/ # Redux Slices
│   │   ├── components/
│   │   └── pages/    # Main Views
├── server/           # Express Backend
│   ├── config/       # DB Connection
│   ├── controllers/  # Business Logic
│   ├── models/       # Database Schemas
│   ├── routes/       # API Endpoints
│   └── middleware/   # Auth Protection
```
---
📝 License
This project is licensed under the MIT License.
👤 Author
Md Nabil al Rahman