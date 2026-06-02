import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Actividades } from "./pages/Actividades";
import { Conocenos } from "./pages/Conocenos";
import { Contactanos } from "./pages/Contactanos";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "actividades", Component: Actividades },
      { path: "conocenos", Component: Conocenos },
      { path: "contactanos", Component: Contactanos },
    ],
  },
]);
