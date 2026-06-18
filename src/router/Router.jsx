import {
  createBrowserRouter
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Login from "../pages/auth/Login";
import SiksuList from "../pages/siksu/SiksuList";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: "/siksu/list",
        element: <SiksuList />
      }
    ]
  }
]);

export default router;