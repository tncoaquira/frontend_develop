import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { LayoutAdmin } from "./common/componentes/layouts/layoutAdmin.tsx";
import { ThemeProvider } from "@mui/material";
import theme from "./common/constants/theme.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <LayoutAdmin>
          <App />
        </LayoutAdmin>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
