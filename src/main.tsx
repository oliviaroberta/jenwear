import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { CartProvider } from "./store/CartContext";
import { ReviewDataProvider } from "./store/ReviewDataContext";
import { SiteContentProvider } from "./store/SiteContentContext";
import { StorefrontDataProvider } from "./store/StorefrontDataContext";
import { WishlistProvider } from "./store/WishlistContext";
import { buildThemeCss } from "./lib/theme-css";
import "./styles.css";

// Inject the brand theme before the first render so the page never paints unthemed.
const themeStyle = document.createElement("style");
themeStyle.id = "brand-theme";
themeStyle.textContent = buildThemeCss();
document.head.appendChild(themeStyle);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <SiteContentProvider>
        <ReviewDataProvider>
          <StorefrontDataProvider>
            <CartProvider>
              <WishlistProvider>
                <App />
              </WishlistProvider>
            </CartProvider>
          </StorefrontDataProvider>
        </ReviewDataProvider>
      </SiteContentProvider>
    </BrowserRouter>
  </StrictMode>,
);
