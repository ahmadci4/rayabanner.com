import {Link} from 'react-router-dom'
import useForm from '../hooks/useForm'
import Fields from '../components/Fields'
import Total from '../components/Total'

function Kalkulator(){
  const [f,set]=useForm()
  return <div className="wrap"><h2>Kalkulator harga</h2><div className="grid gap-6 md:grid-cols-[2fr_1fr] items-start"><Fields f={f} set={set}/><Total f={f}><Link className="btn" to="/kustomisasi">Lanjut pesan</Link></Total></div></div>
}

export default Kalkulator
