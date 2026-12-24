

function CaraOrder(){
  const s=[['Pilih desain','Ambil dari katalog atau siapkan file sendiri.'],['Atur spesifikasi','Tentukan ukuran, bahan, finishing, dan jumlah.'],['Unggah file','Lampirkan desain dan catatan revisi di keranjang.'],['Konfirmasi','Kirim ringkasan lewat WhatsApp, lalu bayar.'],['Ambil atau kirim','Banner dicetak dan diserahkan sesuai jadwal.']]
  return <div className="wrap"><h2>Cara order</h2><ol className="space-y-4">{s.map(([j,k],i)=><li key={j} className="flex gap-4"><span className="size-10 shrink-0 rounded-full bg-oranye grid place-items-center font-black">{i+1}</span><div><h3>{j}</h3><p>{k}</p></div></li>)}</ol></div>
}

export default CaraOrder
