import {useEffect,useState} from 'react'
import {NavLink,Link,useLocation} from 'react-router-dom'

const MENU=[['/','Beranda'],['/katalog','Katalog'],['/produk','Produk'],['/kustomisasi','Kustomisasi'],['/kalkulator','Kalkulator'],['/cara-order','Cara Order'],['/portofolio','Portofolio'],['/kontak','Kontak']]
export default function Navbar({jumlah}){
  const loc=useLocation(), [open,setOpen]=useState(false)
  useEffect(()=>setOpen(false),[loc.pathname])
  return <header className="fixed inset-x-0 top-0 z-30 bg-navy text-white">
      <div className="mx-auto max-w-6xl h-16 px-4 flex items-center justify-between gap-3">
        <Link to="/" className="text-xl font-black">Raya Banner</Link>
        <nav className={`${open?'flex':'hidden'} lg:flex absolute lg:static top-16 inset-x-0 flex-col lg:flex-row gap-4 bg-navy p-4 lg:p-0 text-sm font-bold`}>
          {MENU.map(([to,n])=><NavLink key={to} to={to} className={({isActive})=>isActive?'text-oranye':'hover:text-oranye'}>{n}</NavLink>)}
        </nav>
        <div className="flex gap-3 items-center">
          <Link to="/keranjang" className="rounded bg-oranye px-3 py-1 font-bold text-slate-900">Keranjang {jumlah}</Link>
          <button className="lg:hidden text-2xl" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button>
        </div>
      </div>
    </header>
}
