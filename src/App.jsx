import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/helpers/ScrollToTop";
import Page404 from "./pages/Page404";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import StaffLogin from "./pages/StaffLogin";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import BlockChainF from './components/BlockChainF'
import InvestmentFraud from "./components/InvestmentFraud";
import Diligence from './components/Diligence'
import OnlineHarassment from './components/OnlineHarassment'
import Website from './components/Website'
import Service from "./components/Service";

function App() { 
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Add your routes here */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route path="/staff-login" element={<StaffLogin />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/investment" element={<InvestmentFraud/>} />
        <Route path="/blockchain" element={<BlockChainF/>} />
        <Route path="/diligence" element={<Diligence/>} />
        <Route path="/onlineharassment" element={<OnlineHarassment/>} />
        <Route path="/website" element={<Website/>} />
        <Route path="/*" element={<Page404/>} />
      </Routes>
    </> 
  );
}

export default App;