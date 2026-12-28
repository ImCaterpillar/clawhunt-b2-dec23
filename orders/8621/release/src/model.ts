import source from './data/listings.json'

export type Property = (typeof source.listings)[number]
export type Filter = { text:string; district:string; beds:string; cap:string; status:string; sort:string }
export const defaults:Filter = {text:'', district:'', beds:'', cap:'', status:'', sort:''}
export const {scene_id, listings, districts, date} = source
export const price = (p:Property) => Math.round(p.area * p.unit)
export const total = (p:Property) => (price(p) / 10000).toFixed(2)
export const labels = ['房源名称','挂牌单价','面积与户型','片区与楼层','封面说明','对外介绍']
export const pending = (p:Property) => labels.filter((_,i) => p.done[i] !== '1')
export const percent = (p:Property) => Math.round((6 - pending(p).length) * 100 / 6)
export const isReady = (p:Property) => p.done === '111111'
export function validCap(cap:string) {
  return cap === '' || (/^\d{1,4}(\.\d{1,2})?$/.test(cap) && Number(cap) > 0)
}
export function select(rows:Property[], f:Filter) {
  if (!validCap(f.cap)) return []
  const text = f.text.trim().toLowerCase()
  return rows.filter(p =>
    (p.name.toLowerCase().includes(text) || p.id.toLowerCase().includes(text)) &&
    (!f.district || p.district === f.district) &&
    (!f.beds || p.beds === Number(f.beds)) &&
    (!f.cap || price(p) <= Math.round(Number(f.cap) * 10000)) &&
    (!f.status || isReady(p) === (f.status === 'ready'))
  ).sort((a,b) => {
    const diff = f.sort === 'area' ? b.area - a.area :
      f.sort === 'price' ? price(a) - price(b) :
      f.sort === 'missing' ? pending(b).length - pending(a).length : 0
    return diff || a.id.localeCompare(b.id)
  })
}
