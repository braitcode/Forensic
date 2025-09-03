import { useLocation, matchPath } from "react-router-dom";
import Footer from "./Footer";
import Menu from "./Menu";

const LayoutWrapper = ({ children }) => {
  const location = useLocation();

  const pathname = location?.pathname || '';

  const noNavOrFooterRoutes = ["/login", "/register"];

  const definedRoutes = [
    "/",
    "/about",
    "/services",
    "/staff-login",
    "/blog",
    "/contact",
    "/investment",
    "/blockchain",
    "/onlinharrassment",
    "/website",
  ];

  const isKnownRoute = definedRoutes.some((route) =>
    matchPath({ path: route, exact: true }, pathname)
  );

  const ShowNavOrFooter = isKnownRoute && !noNavOrFooterRoutes.includes(pathname);

  return (
    <div className="2xl:container w-[100%] mx-auto h-auto min-h-[100vh] relative">
      {ShowNavOrFooter && <Menu />}
      {children}
      {ShowNavOrFooter && <Footer />}
    </div>
  );
};

export default LayoutWrapper;