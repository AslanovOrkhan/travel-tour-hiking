import ClientLayout from "../layout/client";
import Contact from "../pages/client/Contact";
import Home from "../pages/client/Home";
import Tours from "../pages/client/Tours";

const ROUTES = [
  // client
  {
    path: "/",
    element: <ClientLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "tours",
        element: <Tours />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
];

export default ROUTES;
