import {useState} from 'react'
import {Link} from 'react-router-dom'
import {JENIS,rupiah,hitung} from '../data'
import wa from '../lib/wa'

function Keranjang({cart,setCart}){
  const [files,setFiles]=useState([]), [note,setNote]=useState(''), [over,setOver]=useState(false)
  const tambah=l=>setFiles(x=>[...x,...l])
  const total=cart.reduce((s,i)=>s+hitung(i),0)
  const pesan=`Halo Raya Banner, saya mau pesan:\n${cart.map(i=>`- ${i.desain}, ${JENIS[i.jenis].nama} ${i.w}x${i.h} m, ${i.bahan}, ${i.finishing}, ${i.qty} pcs`).join('\n')}\nEstimasi: ${rupiah(total)}\nCatatan: ${note}\nFile (akan saya lampirkan): ${files.map(f=>f.name).join(', ')}`
  return <div className="wrap"><h2>Keranjang</h2>
    {!cart.length&&<p className="mb-4">Keranjang masih kosong. <Link className="underline font-bold" to="/kustomisasi">Buat pesanan</Link></p>}
    {cart.map(i=><div key={i.key} className="flex justify-between gap-3 border-b py-3"><div><b>{i.desain}</b><p>{JENIS[i.jenis].nama} {i.w}×{i.h} m, {i.bahan}, {i.finishing}, {i.qty} pcs</p></div><div className="text-right"><b>{rupiah(hitung(i))}</b><br/><button className="underline" onClick={()=>setCart(c=>c.filter(x=>x.key!==i.key))}>Hapus</button></div></div>)}
    <p className="my-4 text-2xl font-black">Total {rupiah(total)}</p>
    <label onDragOver={e=>{e.preventDefault();setOver(true)}} onDragLeave={()=>setOver(false)} onDrop={e=>{e.preventDefault();setOver(false);tambah(e.dataTransfer.files)}} className={`block cursor-pointer rounded-xl border-4 border-dashed p-8 text-center font-bold ${over?'border-oranye bg-orange-50':'border-slate-300'}`}>Tarik file desain ke sini atau klik untuk memilih<input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.ai,.psd,.cdr" className="sr-only" onChange={e=>tambah([...e.target.files])}/></label>
    {files.map((f,n)=><p key={n}>{f.name} <button className="underline" onClick={()=>setFiles(x=>x.filter((_,m)=>m!==n))}>Hapus</button></p>)}
    <textarea className="input my-4" rows="4" placeholder="Catatan revisi" aria-label="Catatan revisi" value={note} onChange={e=>setNote(e.target.value)}/>
    {cart.length>0&&<a className="btn" href={wa(pesan)} target="_blank" rel="noreferrer">Kirim pesanan lewat WhatsApp</a>}</div>
}

export default Keranjang
