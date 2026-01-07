import { createBrowserRouter } from "react-router-dom";

import AppLayout from "../layouts/AppLayout";
import ProtectedRoute from "../providers/ProtectedRoute";
import PublicOnlyRoute from "../providers/PublicOnlyRoute";

import Home from "../../../features/dashboard/screens/Home";
import Incidents from "../../../features/incidents/screens/Incidents";
import Support from "../../../features/support/screens/Support";
import NotFound from "../../../features/navigation/screens/NotFound";
import Login from "../../../features/auth/screens/Login";

export const router = createBrowserRouter([
  // Públicas (solo si NO estás logueado)
  {
    element: <PublicOnlyRoute />,
    children: [{ path: "/login", element: <Login /> }],
  },

  // Protegidas
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <AppLayout />,
        children: [
          { index: true, element: <Home /> },
          { path: "incidents", element: <Incidents /> },
          { path: "support", element: <Support /> },
        ],
      },
    ],
  },

  // 404
  { path: "*", element: <NotFound /> },
]);
