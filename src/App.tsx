import { createBrowserRouter } from "react-router-dom";
import FilterPage, { filterLoader } from "./pages/FilterPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader: filterLoader,
  },
]);
