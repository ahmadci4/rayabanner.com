import {rupiah,hitung} from '../data'

const Total=({f,children})=><div className="rounded-xl bg-navy text-white p-6" aria-live="polite"><p>Estimasi harga</p><p className="text-4xl font-black my-2">{rupiah(hitung(f))}</p><p className="text-sm mb-4">Harga contoh, minimal 1 m² per lembar untuk spanduk dan baliho.</p>{children}</div>

export default Total
