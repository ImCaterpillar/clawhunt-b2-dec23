import {useRef, useState} from 'react'
import FilterBar from './components/FilterBar'
import ResultsGrid from './components/ResultsGrid'
import Facade from './components/Facade'
import {date, defaults, Filter, isReady, labels, listings, pending, percent, price, Property, scene_id, select, total, validCap} from './model'

function Review({p, change, close}:{p:Property;change:(next:Property)=>void;close:()=>void}) {
  const preview=useRef<HTMLDialogElement>(null)
  const [copied, mark]=useState('')
  const summary=`${p.name}（${p.id}）｜完整度 ${percent(p)}%｜待核：${pending(p).join('、')||'无'}`
  const values=[p.name,p.unit.toLocaleString('zh-CN')+' 元/㎡',p.area+' ㎡ · '+p.beds+' 室 · '+p.aspect+'向',p.district+' · '+p.level,p.cover,p.summary]
  async function copy(){
    try {await navigator.clipboard.writeText(summary); mark('已复制交接摘要')}
    catch {mark('请选中下方摘要手动复制')}
  }
  function toggle(i:number) {
    const bits=p.done.split('')
    bits[i]=bits[i]==='1'?'0':'1'
    change({...p,done:bits.join('')})
  }
  return <>
    <div className="row"><div className="overline">资料核对　/　{p.id}</div><button className="back" onClick={close}>返回列表</button></div>
    <div className="row review-title"><h2>{p.name}</h2><strong data-testid="percent">{percent(p)}%</strong></div>
    <div className="meter">{[...p.done].map((bit,i)=><i className={bit==='1'?'filled':''} key={i}/>)}</div>
    <p className="missing">{pending(p).length?'待核：'+pending(p).join('、'):'六项已齐，可以预览'}</p>
    <div className="checks">{labels.map((label,i)=><label key={label}>
      <input type="checkbox" checked={p.done[i]==='1'} aria-label={label} onChange={()=>toggle(i)}/>
      <span><b>{label}</b><span>{values[i]}</span></span>
    </label>)}</div>
    <div className="calc">挂牌总价　{p.area} × {p.unit} = <b>{price(p).toLocaleString('zh-CN')} 元</b></div>
    <div className="note">内部备注　{p.note}</div>
    <div className="actions"><button onClick={copy}>复制交接摘要</button>
      <button className="primary" disabled={!isReady(p)} onClick={()=>preview.current?.showModal()}>公开预览 ↗</button>
    </div>
    {copied&&<div className="receipt" role="status">{copied}<textarea readOnly aria-label="交接摘要" value={summary} onFocus={e=>e.currentTarget.select()}/></div>}
    <p className="warning">核对只确认资料齐全。产权及平台审核须另办。</p>
    <dialog ref={preview} aria-label="公开预览">
      <Facade p={p}/><div className="public">
        <div className="row"><h2>{p.name}</h2><strong>{total(p)} 万</strong></div>
        <p>{p.district} · {p.area} ㎡ · {p.beds} 室 · {p.aspect}向 · {p.level}</p>
        <p>{p.summary}</p><small>建筑示意图 · {p.cover}</small>
        <button className="primary" onClick={()=>preview.current?.close()}>关闭预览</button>
      </div>
    </dialog>
  </>
}
export default function App(){
  const [rows,setRows]=useState(listings)
  const [f,setFilter]=useState<Filter>(defaults)
  const [id,setId]=useState(rows[0].id)
  const [mobile,setMobile]=useState(false)
  const [message,notify]=useState('')
  const visible=select(rows,f), ready=rows.filter(isReady).length
  const current=visible.find(p=>p.id===id)??visible[0]
  function update(filter:Filter){
    setFilter(filter); setMobile(false); notify('')
    setId(select(rows,filter)[0]?.id??'')
  }
  function change(p:Property){
    const next=rows.map(r=>r.id===p.id?p:r)
    setRows(next)
    if (!select(next,f).some(r=>r.id===p.id)) {
      setFilter({...f,status:''})
      notify(p.name+' 已转为'+(isReady(p)?'可预览':'待核对')+'，已切回全部状态。')
    } else notify('')
  }
  return <div data-scene={scene_id} className={mobile?'page reviewing':'page'}>
    <header><div className="wrap row">
      <div className="brand"><svg viewBox="0 0 36 36" width="35" height="35" aria-hidden="true"><rect width="36" height="36" rx="10" fill="#18483d"/><path d="M7 26V15l11-8 11 8v11h-8V15m-6 11V15" stroke="#f0efcc" strokeWidth="2.5" fill="none"/></svg>
      栖居房产 <span>门店工作台</span></div><div className="date">样例批次　{date.replaceAll('-',' / ')}</div>
    </div></header>
    <main className="wrap">
      <div className="intro row"><div><h1>上架前核对</h1><p>按购房预算找房，核完资料后预览客户看到的内容。</p></div>
        <div className="counts" aria-live="polite"><div>全部房源<b>{rows.length}</b></div><div>待核对<b>{rows.length-ready}</b></div><div>可预览<b>{ready}</b></div></div>
      </div>
      <div className="workspace"><section className="list">
        <FilterBar f={f} update={update}/>
        {!validCap(f.cap)&&<div role="alert">总价上限请填 0.01 到 9999.99 万，最多两位小数。</div>}
        <div className="row tabs">
          <div>{['','todo','ready'].map((s,i)=><button key={s} aria-pressed={f.status===s} onClick={()=>update({...f,status:s})}>{['全部','待核对','可预览'][i]}</button>)}</div>
          <div><span className="count" aria-live="polite">{visible.length} 套</span>
          <select aria-label="排序" value={f.sort} onChange={e=>update({...f,sort:e.target.value})}><option value="">按编号</option><option value="price">总价从低到高</option><option value="area">面积从大到小</option><option value="missing">缺项优先</option></select></div>
        </div>
        {validCap(f.cap)&&<ResultsGrid rows={visible} selected={current?.id} open={p=>{setId(p.id);setMobile(true);notify('')}} reset={()=>update(defaults)}/>}
        <p className="warning">房源及价格均为合成样例 · 建筑插画仅作示意 · 刷新恢复本批初始状态</p>
      </section>
      <aside aria-label="资料核对">{message&&<div className="flash" role="status">{message}</div>}
        {current?<Review key={current.id+current.done} p={current} change={change} close={()=>setMobile(false)}/>:<div className="blank">暂无可核对的房源</div>}
      </aside></div>
    </main>
  </div>
}
