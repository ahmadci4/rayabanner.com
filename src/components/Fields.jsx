import {JENIS,BAHAN,FINISHING} from '../data'
import Field from './Field'

function Fields({f,set}){
  const sel=(k,l,o)=><Field label={l}><select className="input" value={f[k]} onChange={set(k)}>{o.map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></Field>
  const num=(k,l,step)=><Field label={l}><input className="input" type="number" min={step} step={step} value={f[k]} onChange={set(k)} disabled={k!=='qty'&&JENIS[f.jenis].tetap}/></Field>
  return <div className="grid gap-4 sm:grid-cols-2">
    {sel('jenis','Jenis',Object.entries(JENIS).map(([k,v])=>[k,v.nama]))}{sel('bahan','Bahan',Object.keys(BAHAN).map(k=>[k,k]))}
    {num('w','Lebar (m)',0.1)}{num('h','Tinggi (m)',0.1)}
    {sel('finishing','Finishing',Object.keys(FINISHING).map(k=>[k,k]))}{num('qty','Jumlah',1)}</div>
}

export default Fields
