import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Login } from "./pages/Login"
import 'bootstrap/dist/css/bootstrap.min.css';
import { Register } from "./pages/Register";
import { MainLayout } from "./layout/MainLayout";
import { Banners } from "./components/Banners";
import { CardsPage } from "./pages/CardsPage";
import { WishListPage } from "./pages/WishListPage";
import { CartPage } from "./pages/CartPage";

function App() {
  return <>
  <BrowserRouter>
  <Routes>
    <Route element={<MainLayout/>}>
    <Route path="/" element={<Banners/>}/>
    <Route path="/wishlist" element={<WishListPage/>}/>
    <Route path="/cartpage" element={<CartPage/>}/>
    </Route>
    <Route path="/login" element={<Login/>}/>
    <Route path="/reg" element={<Register/>}/>
    <Route path="/details" element={<CardsPage/>}/>
  </Routes>
  </BrowserRouter>
  </>
}

export default App
