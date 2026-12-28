import {isReady, pending, percent, Property, total} from '../model'
import Facade from './Facade'

export default function PropertyCard({p,selected,open}:{p:Property;selected:boolean;open:()=>void}) {
  const missing=pending(p)
  return <button type="button" data-id={p.id} className="card" aria-pressed={selected} onClick={open}>
    <span className="art"><Facade p={p}/><span className="tag">{p.id}</span></span>
    <span className="copy">
      <span className="row"><strong>{p.name}</strong><span className="total">{total(p)} <small>万</small></span></span>
      <span className="details">{p.district} · {p.beds} 室 · {p.area} ㎡ · {p.aspect}向</span>
      <span className="row state">
        <span className={isReady(p)?'good':'todo'}>{isReady(p)?'✓ 可预览':'待核 '+missing.length+' 项'}</span>
        <span className="rail"><span style={{width:percent(p)+'%'}}/></span><b>{percent(p)}%</b>
      </span>
    </span>
  </button>
}
