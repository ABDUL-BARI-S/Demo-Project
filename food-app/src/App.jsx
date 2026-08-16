import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Home from "./components/Home";
import About from "./components/About";
import ContactUs from "./components/contactus";
import ErrorPage from "./components/ErrorPage";
import RestaurantMenu from "./components/RestaurantMenu";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/contactus", element:<ContactUs />},
      { path: "/restaurant/:resId", element: <RestaurantMenu /> },
    ],
  },
]);

const App = () => <RouterProvider router={appRouter} />;

export default App;
// http://localhost:5173/