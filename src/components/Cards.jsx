import {Link,useLocation} from 'react-router-dom'
import {JENIS} from '../data'
import Art from './Art'

function Cards({list}){
  const loc=useLocation()
  return <div className="grid3">{list.map(d=><Link key={d.id} to={`/detail/${d.id}`} state={{bg:loc}} className="group">
    <div className="transition group-hover:-translate-y-1"><Art d={d}/></div>
    <h3 className="mt-2">{d.nama}</h3><p className="text-slate-600">{JENIS[d.jenis].nama}</p></Link>)}</div>
}

export default Cards
