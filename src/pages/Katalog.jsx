import {useState} from 'react'
import {JENIS,DESAIN} from '../data'
import Cards from '../components/Cards'

function Katalog(){
  const [tab,setTab]=useState('semua'), [q,setQ]=useState('')
  const list=DESAIN.filter(d=>(tab==='semua'||d.jenis===tab)&&d.nama.toLowerCase().includes(q.toLowerCase()))
  return <div className="wrap"><h2>Katalog desain</h2>
    <div className="flex flex-wrap gap-2 mb-4">{['semua',...Object.keys(JENIS)].map(k=><button key={k} onClick={()=>setTab(k)} className={tab===k?'btn':'btn2'}>{JENIS[k]?.nama||'Semua'}</button>)}</div>
    <input className="input mb-6" placeholder="Cari desain" aria-label="Cari desain" value={q} onChange={e=>setQ(e.target.value)}/>
    {list.length?<Cards list={list}/>:<p>Tidak ada desain yang cocok. Coba kata lain atau pilih Semua.</p>}</div>
}

export default Katalog
