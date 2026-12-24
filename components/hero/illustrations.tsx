import { useImperativeHandle, useState, type Ref } from "react";

const ink = "#20201e", paper = "#fffdf5", side = "#bab9af", fire = "#ff591b";
const rows = (n: number) => Array.from({length:n}, (_,i)=>i);
const mix = (a:number,b:number,t:number) => a+(b-a)*t;
function phase(p:number, start:number, end:number) {
  const t = Math.min(1,Math.max(0,(p-start)/(end-start)));
  return t*t*(3-2*t);
}

// Each row follows one solid from the desktop through each assembly.
// Coordinates are for the front face, followed by its extrusion and shear.
type Pose = [x:number,y:number,w:number,h:number,r:number,dx:number,dy:number,skewX:number,skewY:number];
const shapes: Pose[][] = [
  [ // Mouse → right rack → rear case → data layer
    [475,464,63,82,28,6,7,-.28,.12],
    [451,390,160,135,9,42,-30,0,.18],
    [312,282,244,446,36,5,6,-.12,.12],
    [300,413,356,120,12,0,23,-.84,0],
    [300,350,324,106,162,0,85,0,0],
    [300,403,340,84,12,0,12,0,0],
    [450,410,204,132,12,16,-14,0,.09],
  ],
  [ // Keyboard → left rack → inner frame → business logic
    [235,434,322,100,9,0,13,-.41,.13],
    [104,390,160,135,9,42,-30,0,.18],
    [306,276,244,446,36,5,6,-.12,.12],
    [300,260,356,120,12,0,23,-.84,0],
    [300,235,324,106,162,0,85,0,0],
    [300,270,340,84,12,0,12,0,0],
    [130,410,204,132,12,16,-14,0,.09],
  ],
  [ // Monitor → upper rack → display → interface
    [285,189,388,261,18,30,-20,0,.13],
    [278,123,160,135,9,42,-30,0,.18],
    [300,270,244,446,36,5,6,-.12,.12],
    [300,107,356,120,12,0,23,-.84,0],
    [300,120,324,106,162,0,85,0,0],
    [300,137,340,84,12,0,12,0,0],
    [286,130,240,136,9,28,-22,0,.09],
  ],
];

function pose(index:number,p:number) {
  const keys = shapes[index];
  const step = Math.min(keys.length-2,Math.floor(p));
  const t = p-step;
  const delay = [.1,.05,0][index];
  const travel = phase(t,.04+delay,.88+delay);
  const resize = step===1 ? phase(t,.33,.91) : phase(t,.08,.76);
  const hinge = phase(t,.14,.84);
  const values = keys[step].map((v,i) => mix(v, keys[step+1][i],
    i<2 ? travel : i<5 ? resize : hinge)) as Pose;
  // Follow separate arcs so the casings don't hide one another in transit.
  const arc = 4*travel*(1-travel);
  values[0] += arc * [[41,-42,-25],[65,-65,0],[74,-65,0],[43,-43,20],[-45,32,45],[30,-60,65]][step][index];
  values[1] += arc * [[-48,-33,-22],[-43,-43,-40],[24,0,-24],[18,0,-18],[15,0,-15],[12,34,-20]][step][index];
  if (step===2) values[3] = mix(keys[2][3],keys[3][3],phase(t,.02,.59));
  return values;
}

function DesktopDetail({index,p}:{index:number;p:number}) {
  const close = phase(p,.05,.44);
  if (close===1) return null;
  if (index===0) return <g opacity={1-close} transform={`scale(${1-close*.65})`}>
    <path d="M-31 -6h62M0-41v26" />
    <rect x="-5" y="-31" width="10" height="20" rx="5" fill={fire}/>
  </g>;
  if (index===1) return <g strokeWidth="1.7">
    {rows(4).map(j=>rows(14).map(i=>{
      const fold = 1-phase(p,j*.035+i*.007,.25+j*.035+i*.007);
      return <rect key={j*14+i} transform={`translate(${(i-6.5)*21} ${(j-1.5)*21}) scale(${fold})`}
        x="-8.5" y="-8" width="17" height="16" rx="2" fill={i===13&&j===2?fire:paper}/>;
    }))}
  </g>;
  return <g opacity={1-close} transform={`scale(${1-close*.36} ${1-close})`}>
    <rect x="-179" y="-116" width="358" height="204" rx="12" fill={ink}/>
    <rect x="-169" y="-106" width="338" height="184" rx="8" fill={fire}/>
    <path className="terminal" d="M-36-49L-81-14l45 35M36-49l45 35-45 35M17-70l-34 112" strokeWidth="13" fill="none"/>
    <circle cx="0" cy="109" r="6" fill={ink}/>
    <circle className="signal" cx="158" cy="109" r="4" fill={fire}/>
  </g>;
}

function PhoneDetail({p,w,h}:{p:number;w:number;h:number}) {
  const visible = phase(p,1.68,1.94)*(1-phase(p,2.04,2.32));
  if (!visible) return null;
  return <g opacity={visible} transform={`scale(${w/244} ${h/446}) translate(-117 -216)`}>
    <rect x="4" y="4" width="226" height="424" rx="30" fill={paper}/>
    <rect x="85" y="18" width="64" height="11" rx="6" fill={ink}/>
    <text x="24" y="75">SplitTrip</text>
    <rect x="22" y="95" width="190" height="112" rx="14" fill={fire}/>
    <text x="38" y="129" fontSize="16">Trip total</text>
    <text x="38" y="175" fontSize="36">$360.00</text>
    {["Stay","Food","Travel"].map((name,i)=><g key={name} transform={`translate(27 ${248+i*55})`}>
      <text fontSize="18">{name}</text>
      <text x="178" textAnchor="end" fontSize="18">{["$180","$120","$60"][i]}</text>
      <rect y="11" width="180" height="8" stroke="none" fill={side}/>
      <rect className="bar" y="11" width={150-i*50} height="8" stroke="none" fill={fire} style={{animationDelay:i*.18+"s"}}/>
    </g>)}
    <path d="M84 403h66" strokeWidth="6"/>
  </g>;
}

function StackDetail({index,p,w,h,dy}:{index:number;p:number;w:number;h:number;dy:number}) {
  const database = phase(p,3.33,3.88)*(1-phase(p,4.1,4.62));
  const stream = phase(p,4.36,4.88)*(1-phase(p,5.1,5.52));
  const deploy = phase(p,5.48,5.9);
  return <>
    {database>0 && <g opacity={database}>
      <path d={`M${-w*.34} ${h*.41+dy*.46}l44 10`} strokeWidth="7"/>
      {[0,1,2].map(i=><circle key={i} cx={w*.18+i*22} cy={h*.46+dy*.49-i*4} r="6"
        fill={i===0?fire:paper} className="signal" style={{animationDelay:i*.28+"s"}}/>)}
      {index===2 && <ellipse rx={w*.37} ry={h*.33} fill={fire}/>}
    </g>}
    {stream>0 && <g opacity={stream} transform={`scale(${w/340} ${h/84})`}>
      <text x="-146" y="7" fontSize="20">Q{3-index}</text>
      {rows(5).map(i=><g key={i} transform={`translate(${-82+49*i} 0)`}>
        <rect x="-18" y="-22" width="37" height="44" rx="5" fill={i===(4-index)?fire:paper}/>
        <path d="M-9 -7h18M-9 2h11" strokeWidth="3"/>
      </g>)}
    </g>}
    {deploy>0 && <g opacity={deploy} transform={`scale(${w/200} ${h/128})`}>
      {index===2 && <>
        {rows(10).map(i=><path key={i} d={`M${-81+i*18} -50v100`} strokeWidth="5" stroke="#b93908"/>)}
        <rect x="-64" y="-24" width="128" height="48" rx="5"/>
        <text textAnchor="middle" y="8" fontSize="23">Docker</text>
      </>}
      {index===1 && <>
        <path d="M-39 11a19 19 0 0 1-1-38 31 31 0 0 1 60-2 21 21 0 1 1 16 40Z" fill={fire}/>
        <text textAnchor="middle" y="47" fontSize="23">AWS</text>
      </>}
      {index===0 && <>
        {[-44,-12].map(y=><g key={y} transform={`translate(0 ${y})`}>
          <rect x="-68" width="136" height="24" rx="4"/>
          <path d="M-56 12h48" strokeWidth="5"/>
          <circle cx="51" cy="12" r="5" fill={fire} className="signal"/>
        </g>)}
        <text textAnchor="middle" y="46" fontSize="21">On-premises</text>
      </>}
    </g>}
  </>;
}

function Routes({p,parts}:{p:number;parts:Pose[]}) {
  const stream = phase(p,4.43,4.94)*(1-phase(p,5.08,5.52));
  const release = phase(p,5.33,5.92);
  return <>
    {stream>0 && <g opacity={stream}>
      {parts.map(([,y],i)=><g key={i}>
        <path d={`M51 270V${y}H549`} stroke="currentColor" fill="none" strokeWidth="5"/>
        <path d={`M51 270V${y}H549`} fill="none" stroke={fire} strokeWidth="8" strokeDasharray="12 38" className="packets" style={{animationDelay:i*.35+"s"}}/>
        <path d={`M95 ${y-8}l10 8-10 8M499 ${y-8}l10 8-10 8`} stroke="currentColor" fill="none" strokeWidth="4"/>
        <g transform={`translate(549 ${y}) scale(${stream})`}>
          <circle r="27" fill={paper}/>
          <path d="M-12 0l8 9 16-18" fill="none" strokeWidth="5"/>
        </g>
      </g>)}
      <g transform={`translate(51 270) scale(${stream})`}>
        <path d="M0-39L39 0 0 39-39 0Z" fill={fire}/>
        <path d="M-15 0H0V-12h12M0 0h12M0 0v12h12" fill="none" strokeWidth="4"/>
      </g>
      <text x="300" y="64" textAnchor="middle" className="diagram-label">RabbitMQ queues</text>
      <text x="51" y="487" textAnchor="middle" fontSize="18" className="diagram-label">Exchange</text>
      <text x="549" y="487" textAnchor="middle" fontSize="18" className="diagram-label">Workers</text>
    </g>}
    {release>0 && <g opacity={release}>
      {parts.slice(0,2).map(([x,y],i)=>{
        const d = `M${parts[2][0]} ${parts[2][1]}V266H${x}V${y}`;
        return <g key={i}>
          <path d={d} stroke="currentColor" fill="none" strokeWidth="6"/>
          <path d={d} fill="none" className="packets" stroke={fire} strokeWidth="8" strokeDasharray="14 36"/>
          <circle cx={x} cy="266" r="21" fill={fire}/>
          <path d={`M${x-10} 265l7 7 14-15`} fill="none" strokeWidth="5"/>
        </g>;
      })}
    </g>}
  </>;
}

function Solid({index,p,shape}:{index:number;p:number;shape:Pose}) {
  const [x,y,w,h,r,dx,dy,sx,sy] = shape;
  const phone = phase(p,1.42,1.88)*(1-phase(p,2.1,2.68));
  const layer = phase(p,2.53,2.92)*(1-phase(p,3.06,3.46));
  const accent = index===1 ? phase(p,2.53,2.92)*(1-phase(p,4.1,4.65))
    : index===2 ? phase(p,5.3,5.87) : 0;
  const exposed = Math.max(
    phase(p,1.23,1.52)*(1-phase(p,1.62,1.87)),
    phase(p,2.1,2.39)*(1-phase(p,2.56,2.8)),
  );
  const finish = index===1 ? fire : index===2 ? ink : side;
  const face = {x:-w/2,y:-h/2,width:w,height:h,rx:r,ry:Math.min(r,h/2)};
  return <g transform={`matrix(1 ${sy} ${sx} 1 ${x} ${y})`}>
    {/* Sweep the rounded silhouette along the depth vector. */}
    {rows(19).map(i=><rect key={i} {...face} transform={`translate(${dx*(18-i)/18} ${dy*(18-i)/18})`}
      fill={side} stroke={i===0||i===18?ink:side} strokeWidth={i===0||i===18?3:1}/>)}
    <rect {...face} fill={index===2 ? paper : "#e5e3d9"}/>
    <rect {...face} fill={finish} opacity={phone}/>
    <rect {...face} fill={fire} opacity={accent}/>
    {p>3 && <StackDetail index={index} p={p} w={w} h={h} dy={dy}/>}
    <DesktopDetail index={index} p={p}/>
    {rows(3).map(i=>{
      const open = phase(p,.28+.07*i,.7+.07*i)*(1-phase(p,1.12+.07*i,1.48+.07*i));
      if (!open) return null;
      return <g key={i} transform={`translate(0 ${(i-1)*h*.29}) scale(${open} ${open})`}>
        <rect x={-w*.43} y="-15" width={w*.86} height="30" rx="5" fill={i===0?fire:paper}/>
        <path d={`M${-w*.34} 0h40`} strokeWidth="6"/>
        <circle cx={w*.32} r="5" fill={ink} className="signal" style={{animationDelay:i*.3+"s"}}/>
        <circle cx={w*.22} r="3" fill={ink}/>
      </g>;
    })}
    {exposed>0 && <g opacity={exposed} stroke={index===2 ? fire : ink} strokeWidth="2">
      {rows(4).map(i=><g key={i} transform={`rotate(${i*90})`}>
        {[-1,0,1].map(lane=>{
          const length = (i%2 ? w : h)*.37;
          return <g key={lane}>
            <path d={`M${lane*10} 23v10L${lane*22} ${length*.82}V${length}`}
              fill="none" pathLength="1" strokeDasharray={`${exposed} 1`}/>
            <circle cx={lane*22} cy={length} r="3" fill={paper}/>
          </g>;
        })}
      </g>)}
      <rect x="-23" y="-23" width="46" height="46" rx="6" fill={ink}/>
      <rect x="-13" y="-13" width="26" height="26" rx="2" fill={fire}/>
    </g>}
    {index===2 && <PhoneDetail p={p} w={w} h={h}/>}
    {layer>0 && <g opacity={layer}>
      <path d={`M${-w/2+24} ${h/2+11}h32`} strokeWidth="6"/>
      <rect x={-w/2+12} y={-h/2+12} width={w-24} height={h-24} rx="6" fill="none" strokeWidth="1.5" strokeDasharray="5 6"/>
      <text transform={`matrix(1 0 ${-sx} 1 0 9)`} textAnchor="middle">{["Data access","Business logic","Interface"][index]}</text>
    </g>}
  </g>;
}

export type MorphHandle = { renderAt: (position:number)=>void };

export function Illustration({index,ref}:{index:number;ref:Ref<MorphHandle>}) {
  const [p,setPosition] = useState(index);
  useImperativeHandle(ref,()=>({renderAt:setPosition}),[]);
  const parts = shapes.map((_,i)=>pose(i,p));
  const network = phase(p,.26,.79)*(1-phase(p,1.19,1.65));
  const stand = 1-phase(p,0,.35);
  const cables = phase(p,2.32,2.85)*(1-phase(p,3.12,3.58));
  return <svg viewBox="0 0 600 540" aria-hidden="true" stroke={ink} strokeWidth="3" fill={paper} strokeLinejoin="round" strokeLinecap="round">
    {stand>0 && <g transform={`translate(285 281) skewY(7) scale(1 ${stand})`}>
      <path d="M-34 0h68l10 78h42v14H-86V78h42z" fill={side}/>
      <path d="M-86 78H86"/>
    </g>}
    {network>0 && <g>
      {parts.map(([x,y],i)=>{
        const path = `M300 263V${(263+y)/2} L${x} ${y}`;
        return <g key={i}>
          <path d={path} stroke="currentColor" pathLength="1" strokeDasharray={`${network} 1`} strokeWidth="6" fill="none"/>
          <path d={path} className="packets" stroke={fire} strokeWidth="8" strokeDasharray="14 36" fill="none" opacity={network**4}/>
        </g>;
      })}
      <g transform={`translate(300 263) scale(${network})`}>
        <path d="M-70 0v18l70 33 70-33V0" fill={ink}/>
        <path d="M-70 0L0-33 70 0 0 33z" fill={fire}/>
        <path d="M-27 0h54m-9-9 9 9-9 9m-36-18-9 9 9 9" fill="none" strokeWidth="4"/>
      </g>
    </g>}
    {cables>0 && [-120,0,120].map(x=><path key={x} d={`M${300+x} ${parts[2][1]}V${parts[0][1]}`} strokeDasharray="8 10" className="packets" stroke={fire} opacity={cables}/>)}
    {p>4 && <Routes p={p} parts={parts}/>}
    {parts.map((shape,i)=><Solid key={i} index={i} shape={shape} p={p}/>)}
  </svg>;
}


