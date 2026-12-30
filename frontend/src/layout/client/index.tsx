import { Outlet } from "react-router-dom";
import TopBar from "./Topbar";
import Header from "./Header";
import Footer from "./Footer";

const ClientLayout = () => {
  return (
    <div>
      <TopBar />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default ClientLayout;
