import './App.css';
// import { Navbar } from './Components/Navbar/Navbar';
import Navbar from './Components/Navbar/Navbar'; // ✅ CORRECT
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import  Product  from './Pages/Product';
import ShopCategory from './Pages/ShopCategory';
import  Cart  from './Pages/Cart'; // ✅ correct for named export
import LoginSignup from './Pages/LoginSignup';
import Shop from './Pages/Shop'; // ✅ Correct for default export
import Footer from './Components/Footer/Footer'; // ✅ Correct for default export 
import men_banner from './Components/Assets/banner_mens.png';
import women_banner from './Components/Assets/banner_women.png';
import kid_banner from './Components/Assets/banner_kids.png';
function App() {
  return (
    <div>
      <BrowserRouter>
     <Navbar/>
     <Routes>
       <Route path='/' element={<Shop/>}/>
       <Route path='/mens' element={<ShopCategory banner={men_banner}category="men"/>}/>
       <Route path='/Womens' element={<ShopCategory banner={women_banner} category="women"/>}/>
       <Route path='/Kids' element={<ShopCategory  banner={kid_banner}category="kids"/>}/>
       {/* <Route path='/product' element={<Product/>}/>
          <Route path=':productId' element={<Product/>}>
       </Route> */}
       <Route path="/product/:productId" element={<Product />} />
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/Login' element={<LoginSignup/>}/>
     </Routes>
     <Footer/>
      </BrowserRouter>

    </div>
  );
}

export default App;

