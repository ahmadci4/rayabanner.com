import {useEffect,useState} from 'react'
import {Link,useNavigate,useParams} from 'react-router-dom'
import {DESAIN} from '../data'
import Art from '../components/Art'

function Detail({modal}){
  const {id}=useParams(), nav=useNavigate(), [z,setZ]=useState(1)
  const d=DESAIN.find(x=>x.id===id)
  const tutup=()=>modal?nav(-1):nav('/katalog')
  useEffect(()=>{const f=e=>e.key==='Escape'&&tutup(); addEventListener('keydown',f); if(modal)document.body.style.overflow='hidden'; return()=>{removeEventListener('keydown',f);document.body.style.overflow=''}},[])
  if(!d) return <div className="wrap"><p>Desain tidak ditemukan.</p><Link to="/katalog" className="btn">Ke katalog</Link></div>
  const isi=<div role="dialog" aria-label={d.nama} onClick={e=>e.stopPropagation()} className="pop w-full max-w-3xl rounded-xl bg-white p-4">
    <div className="flex justify-between items-center mb-3"><h3>{d.nama}</h3><button autoFocus className="btn2" onClick={tutup}>Tutup</button></div>
    <div className="overflow-auto max-h-[55vh]"><div style={{width:`${z*100}%`}} className="transition-all"><Art d={d}/></div></div>
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <button className="btn2" aria-label="Perkecil" onClick={()=>setZ(Math.max(1,z-.5))}>−</button><b>{z*100}%</b>
      <button className="btn2" aria-label="Perbesar" onClick={()=>setZ(Math.min(3,z+.5))}>+</button>
      <Link className="btn ml-auto" to={`/kustomisasi?design=${d.id}`}>Pilih Jenis Banner ini</Link></div></div>
  return modal?<div onClick={tutup} className="fixed inset-0 z-40 grid place-items-center bg-black/80 p-3">{isi}</div>:<div className="wrap flex justify-center">{isi}</div>
}

export default Detail
