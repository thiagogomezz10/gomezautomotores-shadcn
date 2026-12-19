import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router"

import "./index.css"
import App from "./App"
import { ThemeProvider } from "@/components/theme-provider"
import { CatalogoProvider } from "@/context/catalogo-provider"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <CatalogoProvider>
          <App />
        </CatalogoProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
)
