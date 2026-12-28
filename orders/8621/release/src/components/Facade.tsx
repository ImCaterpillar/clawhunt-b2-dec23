import {Property} from '../model'

/** Draw an axonometric view of the listing with a second wing, parapet and balcony rails. */
function Wing({x,y,cols,floors,shade,depth}:{x:number;y:number;cols:number;floors:number;shade:string;depth:number}) {
  const w=cols*22, h=floors*19
  return <g transform={`translate(${x} ${y})`}>
    <g transform="skewY(-13)">
      <rect width={w} height={h} fill="#fcf6e6"/>
      {Array.from({length:floors},(_,i)=><g transform={`translate(0 ${i*19})`} key={i}>
        {Array.from({length:cols},(_,j)=><g transform={`translate(${j*22} 0)`} key={j}>
          <rect x="4" y="3" width="15" height="14" fill={j%2===0?shade:'#84a1a0'}/>
          <path d="M4 3h15L4 12Z" fill="#1e3841" opacity=".4"/>
          <path d="M11 3v14" stroke="#fffbeb"/>
          {j%2===0 && <path d="M1 12h20v5H1Z" fill="#e4d3b6"/>}
          {(j+i)%3===1 && <path d="M14 4v11h4V4Z" fill="#d0ded9"/>}
        </g>)}
        <rect y="17" width={w} height="2" fill="#c7bda5"/>
      </g>)}
      <rect width={w} height="3" y="-3" fill="#fffbef"/>
    </g>
    <g transform={`translate(${w} ${-.231*w}) skewY(26)`}>
      <rect y="-3" width={depth} height={h+3} fill={shade}/>
      {Array.from({length:floors},(_,i)=><g transform={`translate(0 ${i*19})`} key={i}>
        <rect x="4" y="3" width={depth-9} height="11" fill="#18393d"/>
        <path d={`M${depth/2} 3v11`} stroke="#becabd"/>
        <path d={`M0 17h${depth}`} stroke="#ebead3" strokeWidth="1.6"/>
      </g>)}
    </g>
  </g>
}
export default function Facade({p}:{p:Property}) {
  const k=Number(p.id.slice(-1)), tone=['#587678','#5d7481','#536e60','#8b6554'][k%4]
  return <svg className="facade" viewBox="0 0 320 150" role="img" aria-label={p.name+'，建筑示意图'} preserveAspectRatio="xMidYMid slice">
    <rect width="320" height="150" fill={p.color}/>
    <g transform={p.flip?'translate(320 0) scale(-1 1)':undefined}>
      <circle cx="255" cy="49" r={23+k} fill="#fffbe7"/>
      <path d="M0 114Q70 65 146 99T320 87V150H0" fill="#91a69e" opacity=".37"/>
      <path d="M0 127Q100 78 234 113T320 104V150H0" fill="#6f8f83" opacity=".4"/>
      <Wing x={141+k*3} y={p.level==='高层'?53:80} cols={p.beds+1} floors={7} shade={tone} depth={22+k}/>
      <Wing x={51+k} y={42+(k%4)*8} cols={p.beds+2} floors={8} shade={tone} depth={34}/>
      {Array.from({length:21},(_,i)=>{
        const x=(i*47+k*3)%339-8, h=12+(i*13+k)%35
        return <g key={i} transform={`translate(${x} ${154-h})`}>
          <ellipse rx={h*.32} ry={h*.56} fill={['#436856','#67846c','#94a57e'][i%3]}/>
          <path d={`M0 -7V${h}M0 6L-6 -1M0 11L7 1`} stroke="#314d42" fill="none" strokeWidth="1.3"/>
        </g>
      })}
      <path d="M0 148Q55 126 129 145T320 132V150H0" fill="#3f6859"/>
    </g>
  </svg>
}
