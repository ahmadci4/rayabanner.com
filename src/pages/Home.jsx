import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {DESAIN} from '../data'
import Art from '../components/Art'

function Home(){
  const [i,setI]=useState(0), [jeda,setJeda]=useState(false)
  const geser=n=>setI(x=>(x+n+4)%4)
  useEffect(()=>{if(jeda)return; const t=setInterval(()=>geser(1),4000); return()=>clearInterval(t)},[jeda])
  return <>
    <section className="bg-navy text-white"><div className="wrap grid gap-8 md:grid-cols-2 items-center md:py-20">
      <div><h1>Pesan Anda, terlihat dari seberang jalan</h1><p className="my-5 text-lg">Spanduk, roll-up, x-banner, dan baliho dengan warna tajam.</p>
        <Link to="/katalog" className="btn">Lihat katalog</Link> <Link to="/kalkulator" className="btn2 ml-2">Hitung harga</Link></div>
      <div onMouseEnter={()=>setJeda(true)} onMouseLeave={()=>setJeda(false)}>
        <div className="overflow-hidden"><div className="flex transition-transform duration-500" style={{transform:`translateX(-${i*100}%)`}}>
          {DESAIN.slice(0,4).map(d=><div key={d.id} className="w-full shrink-0"><Art d={d} className="aspect-[4/3]"/></div>)}</div></div>
        <div className="mt-3 flex justify-between"><button className="btn2" onClick={()=>geser(-1)}>Sebelumnya</button><button className="btn2" onClick={()=>geser(1)}>Berikutnya</button></div>
      </div></div></section>
    <section className="wrap"><h2>Tentang kami</h2><p className="max-w-2xl text-lg">Raya Banner membantu UMKM, sekolah, dan penyelenggara acara mencetak media promosi: dari memilih desain, mengatur ukuran, sampai siap dipasang.</p></section>
  </>
}

export default Home
