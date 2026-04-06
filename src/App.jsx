
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './layout/Header';
import Footer from './layout/Footer';
import Home from './pages/Home';
import Category from './pages/Category';
import Contact from './pages/Contact';
// import Contact from './pages/Contact';
// import MainLayout from './layout/MainLayout'
// import Home from './pages/Home';

function App() {

  return (

    <BrowserRouter>
    <Header/>
      <Routes>


        <Route path='/' element={<Home/>}/>
        <Route path='/category' element={<Category/>}/>
        <Route path='/contact' element={<Contact/>}/>


          
      </Routes>
      <Footer/>
    </BrowserRouter>

  )
}

export default App
