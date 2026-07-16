# 🚀 RESTify - Interactive REST API Learning Hub

An interactive, premium, dark-themed single-page web application designed to help developers and students learn the core concepts of **REST APIs** (Representational State Transfer). 

This app features a fully functional client-side mock database server, meaning it runs entirely in the browser without any backend setup!

---

## ✨ Features

1. **REST API Playground (HTTP Simulator)**
   - Build request calls by selecting methods (`GET`, `POST`, `PUT`, `DELETE`).
   - Interact with local mock endpoints.
   - Enter JSON request bodies with a built-in real-time validation checker.
   - View detailed response components including status codes, latency timings, response headers, and syntax-highlighted response bodies.
   - Load pre-configured **Quick Presets** to see instantly how requests are constructed.

2. **🔋 Real-time Mock Database Visualizer**
   - Displays database state synchronized to `localStorage`.
   - Sends real-time CRUD calls to update records on the screen with CSS micro-animations.
   - Includes a **Reset DB** action to return to the seeded state at any time.

3. **📚 Comprehensive REST Guide**
   - **What is REST?**: History, core characteristics (statelessness, client-server structure).
   - **HTTP Verbs**: Detailed guidelines on safety and idempotency for `GET`, `POST`, `PUT`, and `DELETE`.
   - **HTTP Status Codes**: Structured reference for `2xx`, `3xx`, `4xx`, and `5xx` categories.
   - **Anatomy of Request/Response**: Structural breakdown of headers, parameters, and bodies.
   - **Best Practices**: Naming conventions (plural nouns, nesting, consistent error structures).

4. **🎓 Practice Quiz**
   - Interactive, multiple-choice quiz wizard consisting of 6 scenario-based questions.
   - Real-time scoring progress.
   - Explanations for correct and incorrect answers to reinforce understanding.
   - Custom completion badge assessment.

---

## 🛠️ Technology Stack

- **Structure**: Semantic HTML5
- **Style**: Modern Vanilla CSS3 (Custom properties, dark mode, glassmorphism, keyframe glow animation, layout grids, micro-interactions)
- **Logic**: Vanilla JavaScript (ES6+, DOM routing, JSON highlighting, simulated latency, `localStorage` database sync)
- **Icons**: FontAwesome 6

---

## 🚀 Getting Started

No servers, Node packages, or configuration files are required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/atzartech-prog/learningrestapi.git
   ```
2. **Open the project:**
   Simply double-click `index.html` or open it with your web browser. Or, run a local development server:
   ```bash
   # If you have python installed
   python -m http.server 8000
   
   # Or using VS Code Live Server extension
   ```

---

## 📡 Supported Mock Endpoints

Our local simulator routes requests made to the host `http://localhost`:

| HTTP Method | Endpoint Path | Payload / Body | Response Status | Description |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/users` | *None* | `200 OK` | Fetch all user records. |
| **GET** | `/api/users/:id` | *None* | `200 OK` / `404 Not Found` | Fetch a single user by their numeric ID. |
| **POST** | `/api/users` | `{ "name": "...", "email": "...", "role": "..." }` | `201 Created` / `400 Bad Request` | Insert a new user (generates an auto-incremented ID). |
| **PUT** | `/api/users/:id` | `{ "name": "...", "email": "...", "role": "..." }` | `200 OK` / `404 Not Found` | Replace or merge user fields for the specified ID. |
| **DELETE** | `/api/users/:id` | *None* | `200 OK` / `404 Not Found` | Remove the user with the specified ID. |

---

## 📂 Project Structure

```
learningrestapi/
├── index.html     # Main application structure, layouts, and containers
├── styles.css     # UI components, responsiveness, themes, and animations
├── app.js         # REST Mock server router, simulator controller, database management, and quiz engine
└── README.md      # Project documentation
```

---

## 📝 License

This project is licensed under the MIT License - feel free to use and adapt it for educational purposes.
