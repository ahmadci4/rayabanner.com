import {TOKO} from '../data'
import wa from '../lib/wa'

function Kontak(){
  const kirim=e=>{e.preventDefault();const d=new FormData(e.target);open(wa(`Nama: ${d.get('nama')}\n${d.get('pesan')}`),'_blank')}
  return <div className="wrap grid gap-8 md:grid-cols-2"><div><h2>Kontak</h2><p>{TOKO.alamat}<br/>{TOKO.email}<br/>{TOKO.jam}</p>
    <iframe title="Peta lokasi" className="mt-4 w-full h-72 rounded-lg" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(TOKO.alamat)}&output=embed`}/></div>
    <form onSubmit={kirim} className="space-y-4"><h2>Kirim pesan</h2><input name="nama" required className="input" placeholder="Nama" aria-label="Nama"/><textarea name="pesan" required rows="5" className="input" placeholder="Kebutuhan Anda" aria-label="Pesan"/><button className="btn">Kirim lewat WhatsApp</button></form></div>
}

export default Kontak
