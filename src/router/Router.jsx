import {
  createBrowserRouter
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Login from "../pages/auth/Login";
import UserList from "../pages/admin/user/UserList";
import CompanyList from "../pages/company/CompanyList";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: "/user/list",
        element: <UserList />
      }
      ,{
        path: "/company/list",
        element: <CompanyList />
      }
    ]
  }
]);

export default router;