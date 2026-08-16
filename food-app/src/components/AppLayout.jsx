import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />  {/* Renders child components */}
      <Footer />
    </div>
  );
};

export default AppLayout;