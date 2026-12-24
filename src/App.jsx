import {useEffect,useState} from 'react'
import {Routes,Route,Link,useLocation} from 'react-router-dom'
import Home from './pages/Home'
import Katalog from './pages/Katalog'
import Detail from './pages/Detail'
import Kustom from './pages/Kustom'
import Kalkulator from './pages/Kalkulator'
import Produk from './pages/Produk'
import CaraOrder from './pages/CaraOrder'
import Portofolio from './pages/Portofolio'
import Keranjang from './pages/Keranjang'
import Kontak from './pages/Kontak'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function App(){
  const loc=useLocation(), bg=loc.state?.bg
  const [cart,setCart]=useState([])
  useEffect(()=>{if(!loc.pathname.startsWith('/detail')&&!bg) scrollTo(0,0)},[loc.pathname])
  return <div className="min-h-screen flex flex-col pt-16">
    <Navbar jumlah={cart.length}/>
    <main className="flex-1">
      <Routes location={bg||loc}>
        <Route path="/" element={<Home/>}/>
        <Route path="/katalog" element={<Katalog/>}/>
        <Route path="/detail/:id" element={<Detail/>}/>
        <Route path="/kustomisasi" element={<Kustom key={loc.search} add={i=>setCart(c=>[...c,i])}/>}/>
        <Route path="/produk" element={<Produk/>}/>
        <Route path="/kalkulator" element={<Kalkulator/>}/>
        <Route path="/cara-order" element={<CaraOrder/>}/>
        <Route path="/portofolio" element={<Portofolio/>}/>
        <Route path="/keranjang" element={<Keranjang cart={cart} setCart={setCart}/>}/>
        <Route path="/kontak" element={<Kontak/>}/>
        <Route path="*" element={<div className="wrap"><h2>Halaman tidak ditemukan</h2><Link className="btn" to="/">Ke beranda</Link></div>}/>
      </Routes>
      {bg&&<Routes><Route path="/detail/:id" element={<Detail modal/>}/></Routes>}
    </main>
    <Footer/>
  </div>
}
