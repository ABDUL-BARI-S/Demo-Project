import {createBrowserRouter,  RouterProvider} from "react-router-dom";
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

// function App() {
//   return (
    
//       <Routes>
//   <Route path="/" element={<AppLayout/>}/>
//    <Route  index element={<Home />} />
//   <Route path="about" element= {<About/>}/>
//   <Route path="contact" element= {<ContactUs/>}/>
//   <Route path="restaurant:resId" element= {<RestaurantMenu/>}/>
//    <Route path="*" element={<ErrorPage />} />
//   </Routes>
    
//   );
// }

// export default App;





// const App = () => <RouterProvider router={appRouter} />;

// import { Routes, Route } from "react-router-dom";
// import AppLayout from "./components/AppLayout";
// import Home from "./components/Home";
// import About from "./components/About";
// import ContactUs from "./components/contactus";
// import RestaurantMenu from "./components/RestaurantMenu";
// import ErrorPage from "./components/ErrorPage";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<AppLayout />}>
//         <Route index element={<Home />} />
//         <Route path="about" element={<About />} />
//         <Route path="contactus" element={<ContactUs />} />
//         <Route path="restaurant/:resId" element={<RestaurantMenu />} />
//       </Route>

//       <Route path="*" element={<ErrorPage />} />
//     </Routes>
//   );
// }
