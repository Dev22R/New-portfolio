import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import { store } from "./store";
import { AppRoutes } from "./App.jsx";

/**
 * Server/SSG render entry used at build time by scripts/prerender.mjs.
 */
export function render(url) {
  return renderToString(
    <Provider store={store}>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <StaticRouter location={url}>
            <AppRoutes />
          </StaticRouter>
        </ThemeProvider>
      </MotionConfig>
    </Provider>
  );
}
