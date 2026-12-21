import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route } from "react-router";

import "@repo/ui/globals.css";
import { ThemeProvider } from "./layouts/theme-provider.tsx";
import { AppRoutes } from "./router/router.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        {AppRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);
