import HomePage from "../pages/HomePage.jsx";
import NotfoundPage from "../pages/NotfoundPage.jsx";
import PlayListPage from "../pages/PlayListPage.jsx";

export const RouterModel = [
  {
    id: 0,
    routerName: "NotFound",
    routerPath: "*",
    routerComponent: <NotfoundPage />,
  },
  {
    id: 1,
    routerName: "Home",
    routerPath: "/",
    routerComponent: <HomePage />,
  },
    {
    id: 2,
    routerName: "Playlist",
    routerPath: "/playlist/:id",
    routerComponent: <PlayListPage />,
  },
];