import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { onCLS, onINP, onLCP } from "web-vitals";
import { theme } from "./theme";
import App from "./app/App";
import ErrorBoundary from "./components/ErrorBoundary";
import { log } from "./lib/logger";
const client = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30000, retry: 1, refetchOnWindowFocus: false },
  },
});

[onCLS, onINP, onLCP].forEach((fn) =>
  fn(({ name, value }) => log("web.vital", { name, value })),
);

window.addEventListener("unhandledrejection", () => log("promise.unhandled"));

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <QueryClientProvider client={client}>
          <App />
        </QueryClientProvider>
      </ErrorBoundary>
    </ThemeProvider>
  </React.StrictMode>,
);
