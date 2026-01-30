import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import store from "./core/redux/store";
import { BrowserRouter } from "react-router-dom";
import ALLRoutes from "./feature-module/routes/router";
import { base_path } from "./environment";
import { I18nProvider } from "./core/i18n";
import "./core/services/apiSetup";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js";
import "../src/style/css/iconsax.css";
import "../src/style/css/feather.css";
import "../node_modules/@tabler/icons-webfont/dist/tabler-icons.css";
import "../node_modules/@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
import "./index.scss";
import DynamicTitle from "./feature-module/routes/dynamicTitle";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <I18nProvider>
        <BrowserRouter basename={base_path}>
          <DynamicTitle />
          <ALLRoutes />
        </BrowserRouter>
      </I18nProvider>
    </Provider>
  </StrictMode>
);
