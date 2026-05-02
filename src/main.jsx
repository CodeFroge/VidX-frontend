// src/main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Redux
import { Provider } from "react-redux";
import store from "./redux/store";

// Router
import { BrowserRouter } from "react-router-dom";

// Global styles
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // For dropdowns, offcanvas, etc.
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css"; // Your custom global styles

// Google OAuth Provider (optional)
import { GoogleOAuthProvider } from "@react-oauth/google";

// Optional: Setup Google Client ID via .env
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

const AppWithProviders = () => {
  if (!GOOGLE_CLIENT_ID) {
    return <App />;
  }

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AppWithProviders />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
