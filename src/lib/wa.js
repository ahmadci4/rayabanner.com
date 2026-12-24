import {TOKO} from '../data'

const wa=t=>`https://wa.me/${TOKO.wa}?text=${encodeURIComponent(t)}`

export default wa
