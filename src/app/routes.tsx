import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/soluciones",
    Component: Solutions,
  },
  {
    path: "/industrias",
    Component: Industries,
  },
  {
    path: "/contacto",
    Component: Contact,
  },
]);
