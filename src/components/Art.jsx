

// Pratinjau berbasis CSS; ganti dengan <img> foto asli
const Art=({d,className='aspect-[16/9]'})=><div className={`${className} rounded-lg flex flex-col justify-end p-5 text-white border-4 border-dashed border-white/60`} style={{background:d.warna}}>
  <span className="text-3xl font-black leading-none">{d.teks}</span><span className="font-bold">Raya Banner</span></div>

export default Art
