"use client";
import {useMemo,useState,type CSSProperties} from "react";

const base="https://assets.zyrosite.com/AQEZD5p4RbtGqEZv/";
const packs=[
  {id:"intimate",name:"Intimate",min:10,max:80,accent:"#d8a893",image:"4n4a0379-ALpPkyBZr9u64Pjj.jpg"},
  {id:"signature",name:"Signature",min:90,max:160,accent:"#bd5b43",image:"dsc05787-AE0rkQ5GGbUnpa61.jpg"},
  {id:"grand",name:"Grand",min:170,max:300,accent:"#f1c95b",image:"dsc_8713-dJobkQe7RqIK0QW8.JPG"}
];
const locations=[
  {id:"garden",name:"Garden marquee",note:"Open, floral and daytime-friendly",floor:"#dfe2da",wall:"#667065"},
  {id:"ballroom",name:"Ballroom hall",note:"Formal evening layout with a central stage",floor:"#efe3d2",wall:"#252a25"},
  {id:"banquet",name:"Banquet lounge",note:"Warm family-style room with long service tables",floor:"#e8d9c4",wall:"#6b7468"}
];
const snacks=["Mini samosas","Paneer skewers","Fruit cups","Chaat cones","Spring rolls","Cheese board"];
const desserts=["Gulab jamun","Rasmalai cups","Macarons","Mini cheesecakes","Chocolate mousse","Fruit tartlets"];
const menus=["Vegetarian feast","Indo-fusion dinner","Classic buffet","Family-style thali","Elegant plated service"];

function toggle(list:string[],item:string){return list.includes(item)?list.filter(i=>i!==item):[...list,item]}

export function CustomizationEngine(){
  const [pack,setPack]=useState(packs[0]);
  const [guestCount,setGuestCount]=useState(10);
  const [location,setLocation]=useState(locations[1]);
  const [snack,setSnack]=useState([snacks[0],snacks[3]]);
  const [dessert,setDessert]=useState([desserts[0],desserts[2]]);
  const [menu,setMenu]=useState(menus[1]);
  const visualPeople=useMemo(()=>Array.from({length:Math.min(guestCount,48)},(_,i)=>i),[guestCount]);
  const tableCount=Math.max(2,Math.ceil(guestCount/10));
  const tables=useMemo(()=>Array.from({length:Math.min(tableCount,24)},(_,i)=>i),[tableCount]);
  const stationCount=Math.max(1,snack.length)+Math.max(1,dessert.length);
  const paxText=`${guestCount} guest${guestCount===1?"":"s"}`;
  const style={"--accent":pack.accent,"--floor":location.floor,"--wall":location.wall} as CSSProperties;

  return <section className="customStudio" style={style}>
    <div className="customControls" aria-label="Event customization controls">
      <div className="customGroup">
        <p className="eyebrow dark">Pax pack</p>
        <div className="segmented">{packs.map(p=><button key={p.id} className={p.id===pack.id?"selected":""} onClick={()=>{setPack(p);setGuestCount(p.min)}}><b>{p.name}</b><span>{p.min}-{p.max} pax</span></button>)}</div>
      </div>
      <label className="rangeControl"><span>{paxText}</span><input type="range" min={pack.min} max={pack.max} step="10" value={guestCount} onChange={e=>setGuestCount(Number(e.target.value))}/></label>
      <div className="customGroup">
        <p className="eyebrow dark">Preferred location</p>
        <div className="optionList">{locations.map(l=><button key={l.id} className={l.id===location.id?"selected":""} onClick={()=>setLocation(l)}><b>{l.name}</b><span>{l.note}</span></button>)}</div>
      </div>
      <div className="customGroup">
        <p className="eyebrow dark">Snacks</p>
        <div className="chips">{snacks.map(item=><button key={item} className={snack.includes(item)?"selected":""} onClick={()=>setSnack(toggle(snack,item))}>{item}</button>)}</div>
      </div>
      <div className="customGroup">
        <p className="eyebrow dark">Desserts</p>
        <div className="chips">{desserts.map(item=><button key={item} className={dessert.includes(item)?"selected":""} onClick={()=>setDessert(toggle(dessert,item))}>{item}</button>)}</div>
      </div>
      <label className="customSelect"><span>Menu style</span><select value={menu} onChange={e=>setMenu(e.target.value)}>{menus.map(m=><option key={m}>{m}</option>)}</select></label>
    </div>

    <div className="liveStage" aria-label="Live event presentation preview">
      <div className="stageHero"><img src={base+pack.image} alt={`${pack.name} event inspiration`}/><div><p>Live presentation</p><h2>{paxText} at the {location.name}</h2><span>{menu} with {snack.length || "no"} snack choices and {dessert.length || "no"} dessert choices.</span></div></div>
      <div className="hallPreview">
        <div className="hallBack"><span>{location.name}</span><i/><i/><i/></div>
        <div className="stageSign">SR Events</div>
        <div className="peopleLayer" aria-hidden="true">{visualPeople.map(i=><span key={i} style={{"--delay":`${i%9}`,"--x":`${(i*23)%92}%`,"--y":`${18+((i*37)%62)}%`} as CSSProperties}/>)}</div>
        <div className="tableGrid">{tables.map(i=><span key={i}><b>{i+1}</b></span>)}</div>
        <div className="station snackStation"><strong>Snacks</strong>{snack.slice(0,4).map(item=><em key={item}>{item}</em>)}</div>
        <div className="station dessertStation"><strong>Desserts</strong>{dessert.slice(0,4).map(item=><em key={item}>{item}</em>)}</div>
        <div className="serviceBar"><strong>{menu}</strong><small>{tableCount} guest tables / {stationCount} food moments / {paxText}</small></div>
      </div>
      <div className="menuPreview">
        <article><b>People In Scene</b><p>The preview represents {paxText}. Larger packs add more guests, more tables and a busier room.</p></article>
        <article><b>Snack Station</b><p>{snack.join(", ") || "Select snacks to build this station."}</p></article>
        <article><b>Dessert Table</b><p>{dessert.join(", ") || "Select desserts to build this table."}</p></article>
      </div>
    </div>
  </section>
}
