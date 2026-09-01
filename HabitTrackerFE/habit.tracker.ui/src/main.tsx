// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import App from "./App.tsx";
// import ThemeProvider from "./provider/ThemeProvider.tsx";
// import "./index.css";
// import { Provider } from "react-redux";
// import { store } from "./store/store.ts";
// import { Toaster } from "react-hot-toast";

// createRoot(document.getElementById("root")!).render(
//   <StrictMode>
//     <Provider store={store}>
//       {" "}
//       <ThemeProvider>
//         <App />
//         <Toaster />
//       </ThemeProvider>
//     </Provider>
//   </StrictMode>,
// );

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import ThemeProvider from "./provider/ThemeProvider.tsx";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./store/store.ts";
import { Toaster } from "react-hot-toast";
import { webConfig } from "./config/web-config.ts";

async function fetchConfig() {
  const response = await fetch("/config.json");
  console.log("Application Config:", response);
  if (!response.ok) {
    throw new Error(`Failed to fetch configuration: ${response.statusText}`);
  }
  return response.json();
}

async function bootstrap() {
  try {
    const config = await fetchConfig();
    Object.assign(webConfig, config);
    createRoot(document.getElementById("root")!).render(
      <StrictMode>
        <Provider store={store}>
          <ThemeProvider>
            <App />
            <Toaster />
          </ThemeProvider>
        </Provider>
      </StrictMode>,
    );
  } catch (error) {
    console.error("Application initialization failed:", error);
  }
}

bootstrap();
