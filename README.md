# Pharmacy Admin Dashboard (In Development)

A React-based administrative panel for managing pharmaceutical inventory. This project was built to explore the interaction between a frontend UI and a RESTful inventory management backend.

## 🚀 Technologies
* **Frontend:** React.js
* **Styling:** CSS / Material UI 
* **API Interaction:** Axios
* **Package Manager:** NPM

## 🛠 Key Features
* **Authentication:** Secure login and session handling.
* **Inventory Management:** Comprehensive overview of pharmaceutical products.
* **Data Operations:** Full support for adding and editing drug specifications.

## 🚧 Known Issues & Challenges (Development Notes)
I am currently focusing on solving the following architectural challenge:

* **State Synchronization:** After a successful "Update" request, the UI occasionally displays a generic error notification and requires a manual page refresh to reflect the changes.
* **Technical Analysis:** The backend successfully processes and persists the data. However, the frontend state management (React Hooks) does not consistently trigger a re-render upon receiving the server's success response.
* **Next Steps:** 1. Refining the asynchronous response handling logic.
  2. Exploring more robust data-fetching tools like React Query for automatic cache invalidation.
  3. Implementing better "optimistic UI" updates to improve user experience.

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/bekassyl01/pharmacy-admin-panel.git