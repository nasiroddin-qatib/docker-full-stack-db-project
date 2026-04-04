# 🚀 Docker Full Stack Web Application (Frontend + Backend + MySQL)

---

## 📌 Project Overview

This project demonstrates a **containerized full-stack web application** using **Docker and Docker Compose**.

The application consists of:

* Frontend (HTML + Nginx)
* Backend (Node.js + Express API)
* Database (MySQL)

All components run inside separate containers and communicate with each other.

---

## 🧭 Architecture Overview

Frontend (Nginx - Port 80)
│
▼
Backend (Node.js - Port 3000)
│
▼
MySQL Database

👉 Frontend sends API requests to Backend
👉 Backend processes data and interacts with MySQL

---

## ⚙️ Tech Stack

* HTML
* Nginx
* Node.js
* Express.js
* MySQL
* Docker
* Docker Compose
* AWS EC2
* Linux

---

## 📂 Project Structure

```
docker-full-stack-db-project
│
├── backend
│   ├── Dockerfile
│   ├── app.js
│   └── package.json
│
├── frontend
│   ├── Dockerfile
│   └── index.html
│
├── screenshots
│   ├── aws-ec2-instance.png
│   ├── backend-api-response.png
│   ├── frontend-user-interface.png
│   └── project-folder-structure.png
│
├── docker-compose.yml
├── dockercompose.sh
└── README.md
```

---

## ⚙️ Application Flow

1️⃣ User enters data in frontend UI
2️⃣ Frontend sends request to backend API
3️⃣ Backend processes request
4️⃣ Backend stores/fetches data from MySQL
5️⃣ Data is returned to frontend
6️⃣ User sees updated data

---

## 🐳 Docker Setup

### 🔹 Services

* **Frontend**

  * Built using Nginx
  * Runs on port 80

* **Backend**

  * Node.js application
  * Runs on port 3000

* **MySQL**

  * Stores user data
  * Uses volume for data persistence

---

## ▶️ How to Run the Project

```
# Clone repository
git clone <your-repo-url>

# Move into project
cd docker-full-stack-db-project

# Run containers
docker-compose up -d
```

---

## 🌐 Access Application

* Frontend →

```
http://<EC2-PUBLIC-IP>
```

* Backend API →

```
http://<EC2-PUBLIC-IP>:3000/users
```

---

## 📸 Project Screenshots

### 🟢 AWS EC2 Instance

![EC2](screenshots/aws-ec2-instance.png)

---

### 🟢 Project Folder Structure

![Structure](screenshots/project-folder-structure.png)

---

### 🟢 Frontend User Interface

![Frontend](screenshots/frontend-user-interface.png)

---

### 🟢 Backend API Response

![API](screenshots/backend-api-response.png)

---

## 🎯 What This Project Demonstrates

* Docker containerization
* Multi-container application using Docker Compose
* Frontend + Backend + Database integration
* Container communication
* Data persistence using volumes
* Deployment on AWS EC2
* Real-world full-stack architecture

---


## 👨‍💻 Author

Developed as part of hands-on practice to strengthen **Docker, AWS, and DevOps concepts** and build real-world deployment experience.

---
