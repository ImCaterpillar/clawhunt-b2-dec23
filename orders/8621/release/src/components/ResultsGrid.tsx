import {Property} from '../model'
import PropertyCard from './PropertyCard'

type Props={rows:Property[]; selected?:string; open:(p:Property)=>void; reset:()=>void}
export default function ResultsGrid({rows,selected,open,reset}:Props) {
  return rows.length ? <div className="grid">{rows.map(p=>
    <PropertyCard key={p.id} p={p} selected={p.id===selected} open={()=>open(p)}/>
  )}</div> : <div className="empty"><strong>没有符合条件的房源</strong><p>可以放宽预算，或者换一个区域。</p><button onClick={reset}>清除条件</button></div>
}
