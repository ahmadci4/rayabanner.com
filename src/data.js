// Ganti dengan data asli toko
export const TOKO={wa:'6281234567890',alamat:'Jl. Contoh No. 1, Indonesia',email:'halo@rayabanner.example',jam:'Senin–Sabtu 08.00–20.00, Minggu 09.00–15.00'}
export const JENIS={spanduk:{nama:'Spanduk',harga:25000,w:3,h:1},rollup:{nama:'Roll-up',harga:250000,tetap:true,w:0.8,h:2},xbanner:{nama:'X-Banner',harga:90000,tetap:true,w:0.6,h:1.6},baliho:{nama:'Baliho',harga:35000,w:4,h:6}}
export const BAHAN={'Flexi 280 gsm':1,'Flexi 340 gsm':1.3,'Albatros':1.6}
export const FINISHING={'Tanpa finishing':0,'Mata ayam':5000,'Selongsong':10000,'Laminasi':20000}
export const DESAIN=[
['1','Promo Lebaran','spanduk','Diskon Raya'],['2','Grand Opening','spanduk','Kini Dibuka'],
['3','Menu Kafe','rollup','Menu Favorit'],['4','Seminar Nasional','rollup','Seminar 2027'],
['5','Penerimaan Siswa','xbanner','Daftar Sekarang'],['6','Produk UMKM','xbanner','Asli Buatan Lokal'],
['7','Properti','baliho','Hunian Impian'],['8','Acara Kampung','baliho','Pesta Rakyat']
].map(([id,nama,jenis,teks],i)=>({id,nama,jenis,teks,warna:['#0B3C96','#FF7A00','#0f766e','#9f1239'][i%4]}))
export const rupiah=n=>'Rp'+Math.round(n).toLocaleString('id-ID')
export function hitung({jenis,w,h,bahan,finishing,qty}){
  const j=JENIS[jenis], q=Math.max(1,+qty||1)
  const dasar=j.tetap?j.harga:j.harga*Math.max(1,(+w||0)*(+h||0))
  return (dasar*BAHAN[bahan]+FINISHING[finishing])*q
}
