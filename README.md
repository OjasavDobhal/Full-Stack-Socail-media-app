
# Full Stack Social Media App

A full-stack social media application built with **React.js** (frontend), **Node.js + Express** (backend), and **Microsoft SQL Server** (database).
The app includes authentication, posts, likes, comments, relationships (followers/following), stories.

---

## 🚀 Features

### 👥 Authentication

* User registration & login with **JWT authentication**
* Secure password storage using **bcrypt**
* Cookie-based authentication

### 📝 Posts & Feed

* Create, edit, and delete posts
* Like & comment on posts
* Fetch timeline posts of followed users

### 🤝 Relationships

* Follow & unfollow users
* View follower/following lists

### 📖 Stories

* Upload & view stories (temporary content)


### 🎨 Frontend (React.js)

* Context API for authentication & dark mode
* Responsive UI
* Image/file upload support

### 🗄 Backend (Node.js + Express)

* RESTful APIs for all features
* SQL Server as database
* Middleware for authentication & validation

---

## 🛠 Tech Stack

* **Frontend**: React.js, Context API, Axios
* **Backend**: Node.js, Express.js
* **Database**: Microsoft SQL Server (`mssql` package)
* **Authentication**: JWT + bcrypt
* **Other Tools**: Multer (file uploads), Cookie-parser

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/Full-Stack-Socail-media-app.git
cd Full-Stack-Socail-media-app
```

### 2️⃣ Backend Setup (Node.js + Express)

```bash
cd api
npm install
```

* Create a `.env` file in `/api` with the following:

  ```env
  PORT=5000
  JWT_SECRET=your_jwt_secret
  DB_SERVER=ASUS\SOLEXPRESS
  DB_DATABASE=SocialMediaApp
  DB_PORT=1433
  DB_ENCRYPT=false
  ```

* Start backend:

  ```bash
  npm start
  ```

---

### 3️⃣ Frontend Setup (React.js)

```bash
cd client
npm install
npm start
```

---

## 📂 Project Structure

```
Full-Stack-Socail-media-app/
│── api/                 # Backend (Node.js + Express + SQL Server)
│   ├── routes/          # API routes (auth, posts, comments, likes, users, etc.)
│   ├── middleware/      # Auth middleware
│   ├── connect.js       # Database connection (SQL Server)
│   └── index.js         # Server entry point
│
│── client/              # Frontend (React.js)
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── context/     # Auth & dark mode context
│   │   └── pages/       # Pages (Home, Profile, Login, etc.)
│
│── .gitignore
│── README.md
```

---

## 📸 Screenshots 


<img width="1553" height="965" alt="image" src="https://github.com/user-attachments/assets/a685839f-7299-4b08-b7a2-7f8cbc340a24" />


## 👨‍💻 Author

Developed by Ojasav  🚀

---

