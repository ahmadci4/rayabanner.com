import {useNavigate,useSearchParams} from 'react-router-dom'
import {DESAIN} from '../data'
import useForm from '../hooks/useForm'
import Fields from '../components/Fields'
import Total from '../components/Total'

function Kustom({add}){
  const d=DESAIN.find(x=>x.id===useSearchParams()[0].get('design')), nav=useNavigate()
  const [f,set]=useForm(d?.jenis)
  return <div className="wrap"><h2>Kustomisasi banner</h2>{d&&<p className="mb-4">Desain dipilih: <b>{d.nama}</b></p>}
    <div className="grid gap-6 md:grid-cols-[2fr_1fr] items-start"><Fields f={f} set={set}/>
    <Total f={f}><button className="btn" onClick={()=>{add({...f,qty:Math.max(1,Math.floor(+f.qty)||1),desain:d?.nama||'Desain sendiri',key:Date.now()});nav('/keranjang')}}>Tambah ke keranjang</button></Total></div></div>
}

export default Kustom
