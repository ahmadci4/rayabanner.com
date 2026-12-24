import {useState} from 'react'
import {JENIS} from '../data'

function useForm(awal='spanduk'){
  const dasar=j=>({jenis:j,w:JENIS[j].w,h:JENIS[j].h,bahan:'Flexi 280 gsm',finishing:'Mata ayam',qty:1})
  const [f,setF]=useState(()=>dasar(awal))
  const set=k=>e=>{const v=e.target.value; setF(x=>k==='jenis'?{...x,jenis:v,w:JENIS[v].w,h:JENIS[v].h}:{...x,[k]:v})}
  return [f,set]
}

export default useForm
