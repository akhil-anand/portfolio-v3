import { useImperativeHandle, useState, type Ref } from "react";

const ink = "#20201e", paper = "#fffdf5", side = "#bab9af", fire = "#ff591b";
const rows = (n: number) => Array.from({length:n}, (_,i)=>i);
const mix = (a:number,b:number,t:number) => a+(b-a)*t;
function phase(p:number, start:number, end:number) {
  const t = Math.min(1,Math.max(0,(p-start)/(end-start)));
  return t*t*(3-2*t);
}

// Each row follows one solid from the desktop through all four assemblies.
// Coordinates are for the front face, followed by its extrusion and shear.
type Pose = [x:number,y:number,w:number,h:number,r:number,dx:number,dy:number,skewX:number,skewY:number];
const shapes: Pose[][] = [
  [ // Mouse → right rack → rear case → data layer
    [475,464,63,82,28,6,7,-.28,.12],
    [451,390,160,135,9,42,-30,0,.18],
    [312,282,244,446,36,5,6,-.12,.12],
    [300,413,356,120,12,0,23,-.84,0],
  ],
  [ // Keyboard → left rack → inner frame → business logic
    [235,434,322,100,9,0,13,-.41,.13],
    [104,390,160,135,9,42,-30,0,.18],
    [306,276,244,446,36,5,6,-.12,.12],
    [300,260,356,120,12,0,23,-.84,0],
  ],
  [ // Monitor → upper rack → display → interface
    [285,189,388,261,18,30,-20,0,.13],
    [278,123,160,135,9,42,-30,0,.18],
    [300,270,244,446,36,5,6,-.12,.12],
    [300,107,356,120,12,0,23,-.84,0],
  ],
];

function pose(index:number,p:number) {
  const keys = shapes[index];
  const step = Math.min(2,Math.floor(p));
  const t = p-step;
  const delay = [.1,.05,0][index];
  const travel = phase(t,.04+delay,.88+delay);
  const resize = step===1 ? phase(t,.33,.91) : phase(t,.08,.76);
  const hinge = phase(t,.14,.84);
  const values = keys[step].map((v,i) => mix(v, keys[step+1][i],
    i<2 ? travel : i<5 ? resize : hinge)) as Pose;
  // Follow separate arcs so the casings don't hide one another in transit.
  const arc = 4*travel*(1-travel);
  values[0] += arc * [[41,-42,-25],[65,-65,0],[74,-65,0]][step][index];
  values[1] += arc * [[-48,-33,-22],[-43,-43,-40],[24,0,-24]][step][index];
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

function Solid({index,p,shape}:{index:number;p:number;shape:Pose}) {
  const [x,y,w,h,r,dx,dy,sx,sy] = shape;
  const phone = phase(p,1.42,1.88)*(1-phase(p,2.1,2.68));
  const layer = phase(p,2.53,2.92);
  const exposed = Math.max(
    phase(p,1.23,1.52)*(1-phase(p,1.62,1.87)),
    phase(p,2.1,2.39)*(1-phase(p,2.56,2.8)),
  );
  const finish = index===1 ? fire : index===2 ? ink : side;
  const face = {x:-w/2,y:-h/2,width:w,height:h,rx:r};
  return <g transform={`matrix(1 ${sy} ${sx} 1 ${x} ${y})`}>
    {/* Sweep the rounded silhouette along the depth vector. */}
    {rows(19).map(i=><rect key={i} {...face} transform={`translate(${dx*(18-i)/18} ${dy*(18-i)/18})`}
      fill={side} stroke={i===0||i===18?ink:side} strokeWidth={i===0||i===18?3:1}/>)}
    <rect {...face} fill={index===2 ? paper : "#e5e3d9"}/>
    <rect {...face} fill={finish} opacity={index===1 ? Math.max(phone,layer) : phone}/>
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
  const cables = phase(p,2.32,2.85);
  return <svg viewBox="0 0 600 540" aria-hidden="true" stroke={ink} strokeWidth="3" fill={paper} strokeLinejoin="round" strokeLinecap="round">
    {stand>0 && <g transform={`translate(285 281) skewY(7) scale(1 ${stand})`}>
      <path d="M-34 0h68l10 78h42v14H-86V78h42z" fill={side}/>
      <path d="M-86 78H86"/>
    </g>}
    {network>0 && <g>
      {parts.map(([x,y],i)=>{
        const path = `M300 263V${(263+y)/2} L${x} ${y}`;
        return <g key={i}>
          <path d={path} pathLength="1" strokeDasharray={`${network} 1`} strokeWidth="6" fill="none"/>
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
    {parts.map((shape,i)=><Solid key={i} index={i} shape={shape} p={p}/>)}
  </svg>;
}

