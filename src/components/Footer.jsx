import {TOKO} from '../data'

export default function Footer(){
  return <footer className="bg-navy text-white"><div className="wrap grid gap-4 sm:grid-cols-3">
      <div><h3>Raya Banner</h3><p>Cetak spanduk dan banner sesuai kebutuhan Anda.</p></div>
      <p>{TOKO.alamat}<br/>{TOKO.email}</p><p>{TOKO.jam}</p>
    </div></footer>
}
