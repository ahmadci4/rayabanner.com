import {Link} from 'react-router-dom'
import {JENIS,rupiah} from '../data'

function Produk(){
  const ket={spanduk:'Untuk toko, acara, dan pengumuman.',rollup:'Berdiri sendiri, mudah digulung dan dibawa.',xbanner:'Ringan dan hemat untuk promosi di dalam ruangan.',baliho:'Ukuran besar untuk tepi jalan.'}
  return <div className="wrap"><h2>Produk</h2><div className="grid gap-5 sm:grid-cols-2">{Object.entries(JENIS).map(([k,p])=><div key={k} className="border-l-8 border-oranye bg-slate-100 p-5">
    <h3>{p.nama}</h3><p>{ket[k]}</p><p className="my-3 font-black text-navy">Mulai {rupiah(p.harga)}{p.tetap?' per unit':' per m²'}</p><Link className="btn2 text-navy" to="/kalkulator">Hitung harga</Link></div>)}</div></div>
}

export default Produk
