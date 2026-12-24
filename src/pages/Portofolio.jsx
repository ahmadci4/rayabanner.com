import {DESAIN} from '../data'
import Cards from '../components/Cards'

function Portofolio(){
  const t=[['Pelanggan A','Warnanya sesuai dengan file desain.'],['Pelanggan B','Selesai tepat waktu untuk acara kami.'],['Pelanggan C','Proses revisinya mudah.']]
  return <div className="wrap"><h2>Portofolio</h2><Cards list={DESAIN.slice(0,6)}/><h2 className="mt-10">Testimoni (contoh)</h2><div className="grid3">{t.map(([n,x])=><blockquote key={n} className="bg-slate-100 rounded-lg p-5"><p>“{x}”</p><b>{n}</b></blockquote>)}</div></div>
}

export default Portofolio
