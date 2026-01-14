import { createBrowserRouter } from "react-router-dom";
import UsersListPage from "../pages/UsersListPage";
import UserDetailPage from "../pages/UserDetailPage";

export const router = createBrowserRouter([
  { path: "/", element: <UsersListPage /> },
  { path: "/user/:id", element: <UserDetailPage /> },
]);
