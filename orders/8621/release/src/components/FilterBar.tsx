import {defaults, districts, Filter, validCap} from '../model'

export default function FilterBar({f, update}:{f:Filter;update:(next:Filter)=>void}) {
  function field(key:keyof Filter) {
    return {value:f[key], onChange:(e:React.ChangeEvent<HTMLSelectElement|HTMLInputElement>)=>update({...f,[key]:e.target.value})}
  }
  return <div className="filters" role="search" aria-label="查找房源">
    <label className="search"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15L21 21"/></svg>
      <input type="search" aria-label="名称或编号" placeholder="搜索名称或编号" {...field('text')}/></label>
    <select aria-label="区域" {...field('district')}><option value="">全部区域</option>{districts.map(s=><option key={s}>{s}</option>)}</select>
    <select aria-label="户型" {...field('beds')}><option value="">全部户型</option>{[1,2,3].map(i=><option key={i} value={i}>{i} 室</option>)}</select>
    <label className="budget"><input aria-label="总价上限" inputMode="decimal" aria-invalid={!validCap(f.cap)} placeholder="总价上限" {...field('cap')}/><span>万</span></label>
    <button className="reset" onClick={()=>update(defaults)}>重置筛选</button>
  </div>
}
