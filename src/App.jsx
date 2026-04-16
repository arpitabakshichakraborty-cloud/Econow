import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Analytics } from '@vercel/analytics/react';

const co2Data = [
  { year: "2015", ppm: 400.8 }, { year: "2017", ppm: 406.5 }, { year: "2019", ppm: 411.4 },
  { year: "2021", ppm: 414.7 }, { year: "2023", ppm: 419.3 }, { year: "2025", ppm: 423.5 }
];
const renewableData = [
  { year: "2018", solar: 480, wind: 563, hydro: 1292 }, { year: "2020", solar: 714, wind: 733, hydro: 1330 },
  { year: "2022", solar: 1053, wind: 899, hydro: 1392 }, { year: "2024", solar: 1820, wind: 1130, hydro: 1450 }
];
const tempData = [
  { decade: "1970s", anomaly: 0.02 }, { decade: "1980s", anomaly: 0.26 }, { decade: "1990s", anomaly: 0.31 },
  { decade: "2000s", anomaly: 0.57 }, { decade: "2010s", anomaly: 0.82 }, { decade: "2020s", anomaly: 1.15 }
];

const ARTICLES = [
  { id:1, title:"Global Renewable Capacity Hits Record 4,500 GW in 2025", category:"Clean Energy", date:"Apr 12, 2026", summary:"Solar and wind drove a 15% increase in global renewable capacity, with emerging markets leading the charge.", readTime:"4 min" },
  { id:2, title:"Arctic Sea Ice Reaches Second-Lowest Extent on Record", category:"Climate", date:"Apr 10, 2026", summary:"Arctic summer sea ice shrunk to 3.74 million km², raising urgent concerns about climate feedback loops.", readTime:"5 min" },
  { id:3, title:"EU Unveils Ocean Restoration Act for 2026", category:"Oceans", date:"Apr 9, 2026", summary:"New EU legislation mandates restoration of 30% of degraded marine ecosystems by 2035.", readTime:"3 min" },
  { id:4, title:"Amazon Deforestation Drops 45% After New Policies", category:"Biodiversity", date:"Apr 8, 2026", summary:"Brazil's enforcement drive and indigenous land protections cut deforestation rates dramatically.", readTime:"6 min" },
  { id:5, title:"Solid-State Batteries Could Transform EVs by 2028", category:"Green Tech", date:"Apr 7, 2026", summary:"Researchers demonstrate solid-state batteries with double the energy density of lithium-ion.", readTime:"4 min" },
  { id:6, title:"Urban Farms Feed 1 Million People Across Asian Megacities", category:"Sustainable Living", date:"Apr 6, 2026", summary:"Vertical and rooftop farming in Tokyo, Singapore, and Bangalore is reshaping local food systems.", readTime:"5 min" },
  { id:7, title:"India Installs 50 GW of Solar in Record Single Year", category:"Clean Energy", date:"Apr 3, 2026", summary:"India's solar ambitions accelerate with massive utility-scale projects reaching rural communities.", readTime:"3 min" },
  { id:8, title:"Coral Reef Recovery Programs Show Promising Results", category:"Oceans", date:"Apr 4, 2026", summary:"Assisted evolution and 3D-printed reef structures enabling faster recovery of bleached coral.", readTime:"5 min" },
];

const TIPS = [
  { cat:"Energy", icon:"⚡", tip:"Switch to LED bulbs", detail:"LED bulbs use 75% less energy than incandescents and last 25x longer." },
  { cat:"Food", icon:"🌱", tip:"Eat less red meat", detail:"Replacing one weekly beef meal saves ~350kg CO₂/year." },
  { cat:"Transport", icon:"🚲", tip:"Cycle short trips", detail:"50% of car trips are under 5km — cycling saves ~0.3kg CO₂ per km." },
  { cat:"Home", icon:"🏠", tip:"Lower your thermostat", detail:"Reducing heating by 1°C saves ~10% on your heating bill." },
  { cat:"Water", icon:"💧", tip:"Fix leaky taps", detail:"A dripping tap wastes up to 5,400 litres/year." },
  { cat:"Shopping", icon:"♻️", tip:"Buy second-hand", detail:"Extending a garment's life by 9 months cuts its carbon footprint by 20–30%." },
];

const HOTSPOTS = [
  { name:"Amazon Rainforest", lat:-3.4, lng:-62.2, type:"Deforestation", status:"Critical", color:"#D85A30" },
  { name:"Arctic Ice Cap", lat:80, lng:0, type:"Ice Loss", status:"Critical", color:"#D85A30" },
  { name:"Great Barrier Reef", lat:-18.2, lng:147.6, type:"Coral Bleaching", status:"Warning", color:"#BA7517" },
  { name:"Sahel Region", lat:14, lng:10, type:"Desertification", status:"Warning", color:"#BA7517" },
  { name:"Mekong Delta", lat:10.5, lng:105.6, type:"Flooding Risk", status:"Watch", color:"#185FA5" },
  { name:"Ganges Basin", lat:25, lng:83, type:"Water Stress", status:"Warning", color:"#BA7517" },
  { name:"California Forests", lat:38, lng:-120, type:"Wildfire Risk", status:"Warning", color:"#BA7517" },
  { name:"Sundarbans", lat:21.9, lng:89.1, type:"Sea Level Rise", status:"Critical", color:"#D85A30" },
];

const CHALLENGES = [
  { title:"Zero Plastic Week", desc:"Avoid all single-use plastics for 7 days", points:100, icon:"🧴", duration:"7 days" },
  { title:"Meatless Month", desc:"Go plant-based for the entire month", points:200, icon:"🥗", duration:"30 days" },
  { title:"Walk & Cycle Week", desc:"Replace all car trips under 5km with walking or cycling", points:150, icon:"🚴", duration:"7 days" },
  { title:"Energy Audit", desc:"Reduce your home electricity bill by 20% this month", points:180, icon:"💡", duration:"30 days" },
  { title:"Plant a Tree", desc:"Plant and care for a tree in your community", points:250, icon:"🌳", duration:"Ongoing" },
  { title:"Zero Food Waste Week", desc:"Plan meals carefully and waste no food for a week", points:120, icon:"🍱", duration:"7 days" },
];

const AIR_QUALITY = [
  { city:"Delhi", aqi:156, level:"Unhealthy", color:"#D85A30", pm25:89 },
  { city:"Mumbai", aqi:72, level:"Moderate", color:"#BA7517", pm25:28 },
  { city:"Bangalore", aqi:45, level:"Good", color:"#0F6E56", pm25:12 },
  { city:"Chennai", aqi:58, level:"Moderate", color:"#BA7517", pm25:19 },
  { city:"Kolkata", aqi:112, level:"Unhealthy for Sensitive", color:"#993C1D", pm25:56 },
  { city:"Hyderabad", aqi:38, level:"Good", color:"#0F6E56", pm25:10 },
  { city:"Pune", aqi:64, level:"Moderate", color:"#BA7517", pm25:22 },
  { city:"Ahmedabad", aqi:95, level:"Moderate", color:"#BA7517", pm25:41 },
];

const catColors = { "Climate":"#185FA5","Clean Energy":"#0F6E56","Biodiversity":"#3B6D11","Oceans":"#378ADD","Sustainable Living":"#1D9E75","Green Tech":"#534AB7" };
const CATS = ["All","Climate","Clean Energy","Biodiversity","Oceans","Sustainable Living","Green Tech"];

function Badge({ cat }) {
  const c = catColors[cat] || "#888";
  return <span style={{ fontSize:11, fontWeight:500, padding:"3px 8px", borderRadius:6, background:c+"22", color:c, whiteSpace:"nowrap" }}>{cat}</span>;
}

function ArticleModal({ article, onClose }) {
  const [ai, setAi] = useState(""); const [loading, setLoading] = useState(false);
  const fetch_ = async () => {
    setLoading(true);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{ role:"user", content:`Give a 3-bullet expert analysis of: "${article.title} — ${article.summary}"` }] }) });
      const d = await r.json(); setAi(d.content?.[0]?.text || "");
    } catch { setAi("Failed to load."); } setLoading(false);
  };
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", display:"flex", alignItems:"flex-end", justifyContent:"center", zIndex:100 }} onClick={e => e.target===e.currentTarget&&onClose()}>
      <div style={{ background:"var(--color-background-primary)", borderRadius:"16px 16px 0 0", padding:"1.25rem", width:"100%", maxWidth:600, maxHeight:"80vh", overflowY:"auto" }}>
        <div style={{ width:36, height:4, background:"var(--color-border-secondary)", borderRadius:2, margin:"0 auto 16px" }} />
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}><Badge cat={article.category} /><button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--color-text-tertiary)", fontSize:18 }}>✕</button></div>
        <p style={{ margin:"0 0 6px", fontSize:16, fontWeight:500, lineHeight:1.4 }}>{article.title}</p>
        <p style={{ margin:"0 0 12px", fontSize:12, color:"var(--color-text-tertiary)" }}>{article.date} · {article.readTime}</p>
        <p style={{ fontSize:13, lineHeight:1.7, color:"var(--color-text-secondary)", margin:"0 0 14px" }}>{article.summary} This story is shaping environmental policy and investment decisions globally in 2026.</p>
        {!ai && <button onClick={fetch_} disabled={loading} style={{ padding:"8px 14px", borderRadius:8, border:"0.5px solid var(--color-border-secondary)", background:"var(--color-background-secondary)", cursor:"pointer", fontSize:13, width:"100%" }}>{loading?"Analysing...":"✦ Get AI analysis"}</button>}
        {ai && <div style={{ padding:"12px 14px", background:"var(--color-background-secondary)", borderRadius:10, fontSize:12, lineHeight:1.7, borderLeft:"3px solid #1D9E75", whiteSpace:"pre-wrap" }}><p style={{ margin:"0 0 6px", fontWeight:500, fontSize:11, color:"#0F6E56" }}>AI Analysis</p>{ai}</div>}
      </div>
    </div>
  );
}

function CarbonCalc() {
  const [step, setStep] = useState(1);
  const [v, setV] = useState({ carKm:0, flights:0, meatMeals:0, dairy:0, electricity:0, gas:0, shopping:0 });
  const [result, setResult] = useState(null);
  const upd = (k, val) => setV(p => ({ ...p, [k]: Number(val) }));
  const calc = () => {
    const t = (v.carKm*52*0.21)+(v.flights*255);
    const f = (v.meatMeals*52*3.3)+(v.dairy*52*1.9);
    const e = (v.electricity*12*0.82)+(v.gas*12*2.04);
    const s = v.shopping*12*0.5;
    const total = Math.round((t+f+e+s)/100)/10;
    setResult({ total, t:Math.round(t/100)/10, f:Math.round(f/100)/10, e:Math.round(e/100)/10, s:Math.round(s/100)/10 });
    setStep(4);
  };
  const level = result ? (result.total<2?{label:"Excellent",c:"#0F6E56",bg:"#E1F5EE"}:result.total<5?{label:"Good",c:"#3B6D11",bg:"#EAF3DE"}:result.total<10?{label:"Average",c:"#BA7517",bg:"#FAEEDA"}:{label:"High",c:"#D85A30",bg:"#FAECE7"}) : null;
  const Slider = ({ label, min, max, st, unit, k, desc }) => (
    <div style={{ marginBottom:18 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
        <label style={{ fontSize:13, fontWeight:500 }}>{label}</label>
        <span style={{ fontSize:13, color:"#0F6E56", fontWeight:500 }}>{v[k]} {unit}</span>
      </div>
      {desc && <p style={{ fontSize:11, color:"var(--color-text-tertiary)", margin:"0 0 4px" }}>{desc}</p>}
      <input type="range" min={min} max={max} step={st} value={v[k]} onChange={e=>upd(k,e.target.value)} style={{ width:"100%" }} />
    </div>
  );
  const Bar = ({ label, val, max, color }) => (
    <div style={{ marginBottom:10 }}>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"var(--color-text-secondary)", marginBottom:3 }}><span>{label}</span><span>{val}t</span></div>
      <div style={{ height:7, background:"var(--color-background-primary)", borderRadius:4, overflow:"hidden" }}><div style={{ height:"100%", width:`${Math.min(100,(val/max)*100)}%`, background:color, borderRadius:4 }} /></div>
    </div>
  );
  return (
    <div>
      <p style={{ margin:"0 0 16px", fontSize:13, color:"var(--color-text-secondary)" }}>Discover your annual CO₂ footprint</p>
      {step<4 && <div style={{ display:"flex", gap:4, marginBottom:16 }}>{["Transport","Food","Energy"].map((s,i)=><div key={i} style={{ flex:1, height:4, borderRadius:2, background:step>i?"#0F6E56":"var(--color-background-secondary)" }}/>)}</div>}
      {step===1 && <div><p style={{ fontSize:13, fontWeight:500, color:"var(--color-text-secondary)", marginBottom:12 }}>🚗 Transport</p><Slider label="Car travel/week" min={0} max={500} st={10} unit="km" k="carKm" desc="Average weekly km driven"/><Slider label="Flights/year" min={0} max={20} st={1} unit="flights" k="flights" desc="Number of return flights"/><button onClick={()=>setStep(2)} style={{ width:"100%", padding:"10px", borderRadius:8, border:"none", background:"#0F6E56", color:"#fff", fontSize:14, cursor:"pointer", fontWeight:500 }}>Next — Food →</button></div>}
      {step===2 && <div><p style={{ fontSize:13, fontWeight:500, color:"var(--color-text-secondary)", marginBottom:12 }}>🌱 Food & Diet</p><Slider label="Meat meals/week" min={0} max={21} st={1} unit="meals" k="meatMeals" desc="Beef, lamb, pork or chicken"/><Slider label="Dairy servings/week" min={0} max={14} st={1} unit="servings" k="dairy" desc="Milk, cheese, yoghurt"/><div style={{ display:"flex", gap:8 }}><button onClick={()=>setStep(1)} style={{ flex:1, padding:"10px", borderRadius:8, border:"0.5px solid var(--color-border-secondary)", background:"transparent", fontSize:13, cursor:"pointer" }}>← Back</button><button onClick={()=>setStep(3)} style={{ flex:2, padding:"10px", borderRadius:8, border:"none", background:"#0F6E56", color:"#fff", fontSize:13, cursor:"pointer", fontWeight:500 }}>Next — Energy →</button></div></div>}
      {step===3 && <div><p style={{ fontSize:13, fontWeight:500, color:"var(--color-text-secondary)", marginBottom:12 }}>🏠 Home & Shopping</p><Slider label="Electricity bill/month" min={0} max={10000} st={100} unit="₹" k="electricity" desc="Monthly electricity bill"/><Slider label="Gas/LPG bill/month" min={0} max={5000} st={100} unit="₹" k="gas" desc="Monthly cooking gas cost"/><Slider label="Shopping/month" min={0} max={50000} st={500} unit="₹" k="shopping" desc="Clothes, electronics, etc"/><div style={{ display:"flex", gap:8 }}><button onClick={()=>setStep(2)} style={{ flex:1, padding:"10px", borderRadius:8, border:"0.5px solid var(--color-border-secondary)", background:"transparent", fontSize:13, cursor:"pointer" }}>← Back</button><button onClick={calc} style={{ flex:2, padding:"10px", borderRadius:8, border:"none", background:"#0F6E56", color:"#fff", fontSize:13, cursor:"pointer", fontWeight:500 }}>Calculate ✦</button></div></div>}
      {step===4 && result && level && <div>
        <div style={{ textAlign:"center", padding:"16px", background:level.bg, borderRadius:12, marginBottom:16 }}>
          <p style={{ margin:"0 0 4px", fontSize:12, color:level.c, fontWeight:500 }}>Your annual carbon footprint</p>
          <p style={{ margin:"0 0 4px", fontSize:36, fontWeight:500, color:level.c }}>{result.total}<span style={{ fontSize:14 }}> t CO₂</span></p>
          <span style={{ fontSize:11, padding:"3px 10px", borderRadius:20, background:level.c, color:"#fff", fontWeight:500 }}>{level.label}</span>
        </div>
        <div style={{ background:"var(--color-background-secondary)", borderRadius:10, padding:"12px", marginBottom:12 }}>
          <p style={{ margin:"0 0 10px", fontSize:13, fontWeight:500 }}>Breakdown</p>
          {[["Transport",result.t,"#378ADD"],["Food",result.f,"#1D9E75"],["Energy",result.e,"#EF9F27"],["Shopping",result.s,"#534AB7"]].map(([l,val,c])=><Bar key={l} label={l} val={val} max={Math.max(result.t,result.f,result.e,result.s,0.1)*1.2} color={c}/>)}
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <button onClick={()=>{setStep(1);setResult(null);setV({carKm:0,flights:0,meatMeals:0,dairy:0,electricity:0,gas:0,shopping:0});}} style={{ flex:1, padding:"9px", borderRadius:8, border:"0.5px solid var(--color-border-secondary)", background:"transparent", fontSize:12, cursor:"pointer" }}>Recalculate</button>
          <button onClick={()=>navigator.share&&navigator.share({title:"My Carbon Footprint",text:`My footprint is ${result.total}t CO₂/year! Check yours at econow.online`})} style={{ flex:1, padding:"9px", borderRadius:8, border:"none", background:"#0F6E56", color:"#fff", fontSize:12, cursor:"pointer" }}>Share 🌿</button>
        </div>
      </div>}
    </div>
  );
}

function NewsletterSignup() {
  const [email, setEmail] = useState(""); const [name, setName] = useState(""); const [freq, setFreq] = useState("weekly"); const [done, setDone] = useState(false); const [topics, setTopics] = useState([]);
  const toggleTopic = t => setTopics(p => p.includes(t) ? p.filter(x=>x!==t) : [...p,t]);
  const allTopics = ["Climate","Clean Energy","Biodiversity","Oceans","Green Tech","Sustainable Living"];
  const submit = () => { if(email) setDone(true); };
  if(done) return <div style={{ textAlign:"center", padding:"2rem 1rem" }}><div style={{ fontSize:40, marginBottom:12 }}>🌿</div><p style={{ fontSize:16, fontWeight:500, margin:"0 0 8px" }}>You&apos;re subscribed!</p><p style={{ fontSize:13, color:"var(--color-text-secondary)" }}>Welcome to the EcoNow community, {name||"friend"}! Your first newsletter arrives soon.</p></div>;
  return (
    <div>
      <p style={{ margin:"0 0 16px", fontSize:13, color:"var(--color-text-secondary)" }}>Get the latest eco news delivered to your inbox</p>
      <div style={{ marginBottom:12 }}><label style={{ fontSize:12, color:"var(--color-text-secondary)", display:"block", marginBottom:4 }}>Your name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Arpita Bakshi Chakraborty" style={{ width:"100%", boxSizing:"border-box", padding:"9px 12px", borderRadius:8, border:"0.5px solid var(--color-border-tertiary)", background:"var(--color-background-secondary)", color:"var(--color-text-primary)", fontSize:13 }}/></div>
      <div style={{ marginBottom:12 }}><label style={{ fontSize:12, color:"var(--color-text-secondary)", display:"block", marginBottom:4 }}>Email address</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" style={{ width:"100%", boxSizing:"border-box", padding:"9px 12px", borderRadius:8, border:"0.5px solid var(--color-border-tertiary)", background:"var(--color-background-secondary)", color:"var(--color-text-primary)", fontSize:13 }}/></div>
      <div style={{ marginBottom:14 }}><label style={{ fontSize:12, color:"var(--color-text-secondary)", display:"block", marginBottom:8 }}>Topics you care about</label><div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>{allTopics.map(t=><button key={t} onClick={()=>toggleTopic(t)} style={{ padding:"4px 10px", borderRadius:20, border:"0.5px solid", borderColor:topics.includes(t)?"#0F6E56":"var(--color-border-tertiary)", background:topics.includes(t)?"#E1F5EE":"transparent", color:topics.includes(t)?"#0F6E56":"var(--color-text-secondary)", fontSize:11, cursor:"pointer" }}>{t}</button>)}</div></div>
      <div style={{ marginBottom:16 }}><label style={{ fontSize:12, color:"var(--color-text-secondary)", display:"block", marginBottom:8 }}>Frequency</label><div style={{ display:"flex", gap:6 }}>{["daily","weekly","monthly"].map(f=><button key={f} onClick={()=>setFreq(f)} style={{ flex:1, padding:"6px", borderRadius:8, border:"0.5px solid", borderColor:freq===f?"#0F6E56":"var(--color-border-tertiary)", background:freq===f?"#E1F5EE":"transparent", color:freq===f?"#0F6E56":"var(--color-text-secondary)", fontSize:12, cursor:"pointer", textTransform:"capitalize" }}>{f}</button>)}</div></div>
      <button onClick={submit} disabled={!email} style={{ width:"100%", padding:"10px", borderRadius:8, border:"none", background:email?"#0F6E56":"var(--color-background-secondary)", color:email?"#fff":"var(--color-text-tertiary)", fontSize:14, cursor:email?"pointer":"not-allowed", fontWeight:500 }}>Subscribe to EcoNow 🌿</button>
    </div>
  );
}

function WorldMap() {
  const [selected, setSelected] = useState(null);
  const statusCounts = { Critical: HOTSPOTS.filter(h=>h.status==="Critical").length, Warning: HOTSPOTS.filter(h=>h.status==="Warning").length, Watch: HOTSPOTS.filter(h=>h.status==="Watch").length };
  return (
    <div>
      <p style={{ margin:"0 0 12px", fontSize:13, color:"var(--color-text-secondary)" }}>Global environmental hotspots requiring urgent attention</p>
      <div style={{ display:"flex", gap:8, marginBottom:14, flexWrap:"wrap" }}>
        {[["Critical","#D85A30"],["Warning","#BA7517"],["Watch","#185FA5"]].map(([s,c])=><span key={s} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:"var(--color-text-secondary)" }}><span style={{ width:8, height:8, borderRadius:"50%", background:c }}></span>{s} ({statusCounts[s]})</span>)}
      </div>
      <div style={{ display:"grid", gap:8 }}>
        {HOTSPOTS.map((h,i)=>(
          <div key={i} onClick={()=>setSelected(selected===i?null:i)} style={{ background:"var(--color-background-secondary)", borderRadius:10, padding:"12px 14px", cursor:"pointer", border:"0.5px solid", borderColor:selected===i?h.color:"var(--color-border-tertiary)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:h.color, flexShrink:0 }}></div>
                <div>
                  <p style={{ margin:0, fontSize:13, fontWeight:500, color:"var(--color-text-primary)" }}>{h.name}</p>
                  <p style={{ margin:0, fontSize:11, color:"var(--color-text-tertiary)" }}>{h.type}</p>
                </div>
              </div>
              <span style={{ fontSize:10, padding:"2px 8px", borderRadius:10, background:h.color+"22", color:h.color, fontWeight:500 }}>{h.status}</span>
            </div>
            {selected===i && <div style={{ marginTop:10, paddingTop:10, borderTop:"0.5px solid var(--color-border-tertiary)", fontSize:12, color:"var(--color-text-secondary)", lineHeight:1.6 }}>
              <p style={{ margin:"0 0 4px" }}>📍 Coordinates: {h.lat}°, {h.lng}°</p>
              <p style={{ margin:0 }}>This region is experiencing significant {h.type.toLowerCase()} impacts that require immediate global attention and coordinated environmental action.</p>
            </div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function EcoChallenge() {
  const [joined, setJoined] = useState([]);
  const [points, setPoints] = useState(0);
  const toggle = (i, pts) => {
    if(joined.includes(i)) { setJoined(p=>p.filter(x=>x!==i)); setPoints(p=>p-pts); }
    else { setJoined(p=>[...p,i]); setPoints(p=>p+pts); }
  };
  const badge = points>=500?"🏆 Planet Champion":points>=300?"🥈 Eco Warrior":points>=100?"🥉 Green Starter":"🌱 Just Starting";
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <p style={{ margin:0, fontSize:13, color:"var(--color-text-secondary)" }}>Join monthly sustainability challenges</p>
        <div style={{ textAlign:"right" }}><p style={{ margin:0, fontSize:18, fontWeight:500, color:"#0F6E56" }}>{points} pts</p><p style={{ margin:0, fontSize:11, color:"var(--color-text-tertiary)" }}>{badge}</p></div>
      </div>
      <div style={{ display:"grid", gap:10 }}>
        {CHALLENGES.map((c,i)=>(
          <div key={i} style={{ background:"var(--color-background-secondary)", borderRadius:10, padding:"12px 14px", border:"0.5px solid", borderColor:joined.includes(i)?"#0F6E56":"var(--color-border-tertiary)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div style={{ display:"flex", gap:10, alignItems:"flex-start", flex:1 }}>
                <span style={{ fontSize:20 }}>{c.icon}</span>
                <div>
                  <p style={{ margin:"0 0 2px", fontSize:13, fontWeight:500, color:"var(--color-text-primary)" }}>{c.title}</p>
                  <p style={{ margin:"0 0 4px", fontSize:11, color:"var(--color-text-secondary)" }}>{c.desc}</p>
                  <div style={{ display:"flex", gap:8 }}>
                    <span style={{ fontSize:10, color:"#0F6E56" }}>+{c.points} pts</span>
                    <span style={{ fontSize:10, color:"var(--color-text-tertiary)" }}>⏱ {c.duration}</span>
                  </div>
                </div>
              </div>
              <button onClick={()=>toggle(i,c.points)} style={{ padding:"5px 10px", borderRadius:8, border:"0.5px solid", borderColor:joined.includes(i)?"#0F6E56":"var(--color-border-secondary)", background:joined.includes(i)?"#0F6E56":"transparent", color:joined.includes(i)?"#fff":"var(--color-text-secondary)", fontSize:11, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0 }}>
                {joined.includes(i)?"✓ Joined":"Join"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AirQuality() {
  const [selected, setSelected] = useState("Delhi");
  const city = AIR_QUALITY.find(c=>c.city===selected);
  const getAqiWidth = aqi => Math.min(100, (aqi/300)*100);
  return (
    <div>
      <p style={{ margin:"0 0 12px", fontSize:13, color:"var(--color-text-secondary)" }}>Real-time air quality index for Indian cities</p>
      <div style={{ display:"flex", gap:6, overflowX:"auto", paddingBottom:8, marginBottom:16, scrollbarWidth:"none" }}>
        {AIR_QUALITY.map(c=>(
          <button key={c.city} onClick={()=>setSelected(c.city)} style={{ padding:"5px 12px", borderRadius:20, border:"0.5px solid", borderColor:selected===c.city?c.color:"var(--color-border-tertiary)", background:selected===c.city?c.color+"22":"transparent", color:selected===c.city?c.color:"var(--color-text-secondary)", fontSize:12, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0 }}>{c.city}</button>
        ))}
      </div>
      {city && <div>
        <div style={{ background:city.color+"15", borderRadius:12, padding:"20px", textAlign:"center", marginBottom:16 }}>
          <p style={{ margin:"0 0 4px", fontSize:12, color:city.color, fontWeight:500 }}>Air Quality Index — {city.city}</p>
          <p style={{ margin:"0 0 4px", fontSize:48, fontWeight:500, color:city.color }}>{city.aqi}</p>
          <span style={{ fontSize:12, padding:"3px 12px", borderRadius:20, background:city.color, color:"#fff", fontWeight:500 }}>{city.level}</span>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
          {[["PM2.5", `${city.pm25} µg/m³`],["AQI", city.aqi],["Status", city.level],["Updated", "Live"]].map(([l,v])=>(
            <div key={l} style={{ background:"var(--color-background-secondary)", borderRadius:8, padding:"10px 12px" }}>
              <p style={{ margin:"0 0 2px", fontSize:11, color:"var(--color-text-tertiary)" }}>{l}</p>
              <p style={{ margin:0, fontSize:13, fontWeight:500, color:"var(--color-text-primary)" }}>{v}</p>
            </div>
          ))}
        </div>
        <div style={{ marginBottom:8 }}>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"var(--color-text-tertiary)", marginBottom:4 }}><span>Good</span><span>Hazardous</span></div>
          <div style={{ height:10, borderRadius:5, background:"linear-gradient(to right, #0F6E56, #EF9F27, #D85A30)", position:"relative" }}>
            <div style={{ position:"absolute", top:-3, left:`${getAqiWidth(city.aqi)}%`, width:16, height:16, borderRadius:"50%", background:city.color, border:"2px solid white", transform:"translateX(-50%)" }}></div>
          </div>
        </div>
        <div style={{ background:"var(--color-background-secondary)", borderRadius:10, padding:"12px", marginTop:12 }}>
          <p style={{ margin:"0 0 6px", fontSize:12, fontWeight:500, color:"var(--color-text-primary)" }}>Health advice</p>
          <p style={{ margin:0, fontSize:12, color:"var(--color-text-secondary)", lineHeight:1.6 }}>
            {city.aqi<50?"Air quality is good. Great day for outdoor activities! 🌿":city.aqi<100?"Air quality is moderate. Sensitive individuals should limit prolonged outdoor activity.":city.aqi<150?"Unhealthy for sensitive groups. Wear a mask outdoors and limit exercise.":"Air quality is unhealthy. Avoid outdoor activities and keep windows closed. Wear N95 mask if going out."}
          </p>
        </div>
      </div>}
      <div style={{ marginTop:16 }}>
        <p style={{ margin:"0 0 8px", fontSize:12, fontWeight:500, color:"var(--color-text-secondary)" }}>All cities overview</p>
        <div style={{ display:"grid", gap:6 }}>
          {AIR_QUALITY.map(c=>(
            <div key={c.city} style={{ display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:12, color:"var(--color-text-secondary)", width:80, flexShrink:0 }}>{c.city}</span>
              <div style={{ flex:1, height:6, background:"var(--color-background-secondary)", borderRadius:3, overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${getAqiWidth(c.aqi)}%`, background:c.color, borderRadius:3 }}></div>
              </div>
              <span style={{ fontSize:11, color:c.color, fontWeight:500, width:30, textAlign:"right" }}>{c.aqi}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EcoNow() {
  const [tab, setTab] = useState("news");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [tipCat, setTipCat] = useState("All");
  const [aiTip, setAiTip] = useState(""); const [loadingTip, setLoadingTip] = useState(false);
  const [subTab, setSubTab] = useState("carbon");

  const filtered = ARTICLES.filter(a =>
    (catFilter==="All"||a.category===catFilter) &&
    (!search||a.title.toLowerCase().includes(search.toLowerCase())||a.category.toLowerCase().includes(search.toLowerCase()))
  );
  const tipCats = ["All",...Array.from(new Set(TIPS.map(t=>t.cat)))];
  const filteredTips = tipCat==="All"?TIPS:TIPS.filter(t=>t.cat===tipCat);

  const getAiTip = async () => {
    setLoadingTip(true); setAiTip("");
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{role:"user",content:"Give one specific actionable sustainable living tip for someone in India in 2026. Bold title (5 words max), then 2-3 sentences. No bullet points."}] }) });
      const d = await r.json(); setAiTip(d.content?.[0]?.text||"");
    } catch { setAiTip("Could not load tip."); } setLoadingTip(false);
  };

  const tabs = [{ id:"news",label:"News" },{ id:"data",label:"Data" },{ id:"tips",label:"Tips" },{ id:"tools",label:"Tools" }];
  const subTabs = [{ id:"carbon",label:"🧮 Carbon" },{ id:"map",label:"🌍 Map" },{ id:"air",label:"🌤️ Air" },{ id:"challenge",label:"🏆 Challenge" },{ id:"newsletter",label:"📧 Newsletter" }];

  return (
    <div style={{ fontFamily:"var(--font-sans)", maxWidth:600, margin:"0 auto", padding:"0 0 3rem" }}>
      <div style={{ position:"sticky", top:0, background:"var(--color-background-primary)", zIndex:10, borderBottom:"0.5px solid var(--color-border-tertiary)", padding:"12px 0 10px" }}>
        <div style={{ display:"flex", alignItems:"baseline", gap:8, marginBottom:10 }}>
          <span style={{ fontSize:20, fontWeight:500, color:"#0F6E56" }}>EcoNow</span>
          <span style={{ fontSize:12, color:"var(--color-text-tertiary)" }}>Sustainable living & environmental science</span>
        </div>
        <div style={{ display:"flex", gap:6 }}>
          {tabs.map(t=><button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"5px 14px", borderRadius:20, border:"0.5px solid", borderColor:tab===t.id?"#0F6E56":"var(--color-border-tertiary)", background:tab===t.id?"#0F6E56":"transparent", color:tab===t.id?"#fff":"var(--color-text-secondary)", fontSize:13, cursor:"pointer", fontWeight:tab===t.id?500:400 }}>{t.label}</button>)}
        </div>
      </div>

      <div style={{ padding:"14px 0 0" }}>
        {tab==="news" && <div>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search articles..." style={{ width:"100%", boxSizing:"border-box", padding:"9px 12px", borderRadius:8, border:"0.5px solid var(--color-border-tertiary)", background:"var(--color-background-secondary)", color:"var(--color-text-primary)", fontSize:13, marginBottom:10 }}/>
          <div style={{ display:"flex", gap:6, overflowX:"auto", paddingBottom:10, scrollbarWidth:"none" }}>
            {CATS.map(c=><button key={c} onClick={()=>setCatFilter(c)} style={{ padding:"4px 10px", borderRadius:20, border:"0.5px solid", borderColor:catFilter===c?"#0F6E56":"var(--color-border-tertiary)", background:catFilter===c?"#E1F5EE":"transparent", color:catFilter===c?"#0F6E56":"var(--color-text-secondary)", fontSize:11, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0 }}>{c}</button>)}
          </div>
          <div style={{ display:"grid", gap:10 }}>
            {filtered.length?filtered.map(a=>(
              <div key={a.id} onClick={()=>setSelected(a)} style={{ background:"var(--color-background-primary)", border:"0.5px solid var(--color-border-tertiary)", borderRadius:12, padding:"12px 14px", cursor:"pointer" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6, gap:8 }}><Badge cat={a.category}/><span style={{ fontSize:11, color:"var(--color-text-tertiary)", whiteSpace:"nowrap" }}>{a.date}</span></div>
                <p style={{ margin:"0 0 4px", fontSize:14, fontWeight:500, lineHeight:1.4, color:"var(--color-text-primary)" }}>{a.title}</p>
                <p style={{ margin:0, fontSize:12, color:"var(--color-text-secondary)", lineHeight:1.6 }}>{a.summary}</p>
              </div>
            )):<p style={{ color:"var(--color-text-tertiary)", textAlign:"center", padding:"2rem 0", fontSize:13 }}>No articles found.</p>}
          </div>
        </div>}

        {tab==="data" && <div style={{ display:"grid", gap:24 }}>
          {[
            { label:"Atmospheric CO₂ (ppm)", sub:"Mauna Loa · 2015–2025", chart:<ResponsiveContainer width="100%" height={180}><AreaChart data={co2Data}><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#D85A30" stopOpacity={0.18}/><stop offset="95%" stopColor="#D85A30" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)"/><XAxis dataKey="year" tick={{fontSize:10,fill:"var(--color-text-tertiary)"}}/><YAxis domain={[395,428]} tick={{fontSize:10,fill:"var(--color-text-tertiary)"}} width={35}/><Tooltip contentStyle={{background:"var(--color-background-primary)",border:"0.5px solid var(--color-border-tertiary)",borderRadius:8,fontSize:11}}/><Area type="monotone" dataKey="ppm" stroke="#D85A30" fill="url(#g1)" strokeWidth={2} dot={false}/></AreaChart></ResponsiveContainer> },
            { label:"Renewable Energy Capacity (GW)", sub:"Solar · Wind · Hydro 2018–2024", legend:[["Solar","#EF9F27"],["Wind","#1D9E75"],["Hydro","#378ADD"]], chart:<ResponsiveContainer width="100%" height={180}><BarChart data={renewableData}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)"/><XAxis dataKey="year" tick={{fontSize:10,fill:"var(--color-text-tertiary)"}}/><YAxis tick={{fontSize:10,fill:"var(--color-text-tertiary)"}} width={35}/><Tooltip contentStyle={{background:"var(--color-background-primary)",border:"0.5px solid var(--color-border-tertiary)",borderRadius:8,fontSize:11}}/><Bar dataKey="solar" stackId="a" fill="#EF9F27"/><Bar dataKey="wind" stackId="a" fill="#1D9E75"/><Bar dataKey="hydro" stackId="a" fill="#378ADD" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer> },
            { label:"Temperature Anomaly (°C)", sub:"vs 1951–1980 baseline · NASA GISS", chart:<ResponsiveContainer width="100%" height={160}><BarChart data={tempData}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)"/><XAxis dataKey="decade" tick={{fontSize:10,fill:"var(--color-text-tertiary)"}}/><YAxis tick={{fontSize:10,fill:"var(--color-text-tertiary)"}} width={32}/><Tooltip contentStyle={{background:"var(--color-background-primary)",border:"0.5px solid var(--color-border-tertiary)",borderRadius:8,fontSize:11}} formatter={v=>[`+${v}°C`,"Anomaly"]}/><Bar dataKey="anomaly" fill="#D85A30" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer> }
          ].map((d,i)=>(
            <div key={i}>
              <p style={{ margin:"0 0 2px", fontSize:13, fontWeight:500, color:"var(--color-text-secondary)" }}>{d.label}</p>
              <p style={{ margin:"0 0 10px", fontSize:11, color:"var(--color-text-tertiary)" }}>{d.sub}</p>
              {d.legend && <div style={{ display:"flex", gap:12, marginBottom:8 }}>{d.legend.map(([l,c])=><span key={l} style={{ display:"flex", alignItems:"center", gap:4, fontSize:11, color:"var(--color-text-secondary)" }}><span style={{ width:10, height:10, borderRadius:2, background:c }}></span>{l}</span>)}</div>}
              {d.chart}
            </div>
          ))}
        </div>}

        {tab==="tips" && <div>
          <div style={{ display:"flex", gap:6, marginBottom:16, flexWrap:"wrap" }}>
            {tipCats.map(c=><button key={c} onClick={()=>setTipCat(c)} style={{ padding:"4px 12px", borderRadius:20, border:"0.5px solid", borderColor:tipCat===c?"#0F6E56":"var(--color-border-tertiary)", background:tipCat===c?"#E1F5EE":"transparent", color:tipCat===c?"#0F6E56":"var(--color-text-secondary)", fontSize:12, cursor:"pointer" }}>{c}</button>)}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))", gap:10, marginBottom:20 }}>
            {filteredTips.map((t,i)=>(
              <div key={i} style={{ background:"var(--color-background-secondary)", borderRadius:10, padding:"1rem", border:"0.5px solid var(--color-border-tertiary)" }}>
                <div style={{ fontSize:16, marginBottom:6 }}>{t.icon}</div>
                <p style={{ margin:"0 0 4px", fontSize:13, fontWeight:500 }}>{t.tip}</p>
                <p style={{ margin:0, fontSize:12, color:"var(--color-text-secondary)", lineHeight:1.6 }}>{t.detail}</p>
                <span style={{ display:"inline-block", marginTop:8, fontSize:11, padding:"2px 7px", borderRadius:5, background:"#E1F5EE", color:"#0F6E56" }}>{t.cat}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop:"0.5px solid var(--color-border-tertiary)", paddingTop:16 }}>
            <p style={{ margin:"0 0 10px", fontSize:13, fontWeight:500 }}>Get a personalised AI tip</p>
            <button onClick={getAiTip} disabled={loadingTip} style={{ padding:"8px 16px", borderRadius:8, border:"0.5px solid var(--color-border-secondary)", background:"var(--color-background-secondary)", cursor:"pointer", fontSize:13 }}>{loadingTip?"Thinking...":"✦ Generate tip for India"}</button>
            {aiTip && <div style={{ marginTop:12, padding:"12px 14px", background:"var(--color-background-secondary)", borderRadius:10, fontSize:13, lineHeight:1.7, borderLeft:"3px solid #1D9E75", whiteSpace:"pre-wrap" }}>{aiTip}</div>}
          </div>
        </div>}

        {tab==="tools" && <div>
          <div style={{ display:"flex", gap:6, overflowX:"auto", paddingBottom:10, marginBottom:16, scrollbarWidth:"none" }}>
            {subTabs.map(t=><button key={t.id} onClick={()=>setSubTab(t.id)} style={{ padding:"5px 12px", borderRadius:20, border:"0.5px solid", borderColor:subTab===t.id?"#0F6E56":"var(--color-border-tertiary)", background:subTab===t.id?"#E1F5EE":"transparent", color:subTab===t.id?"#0F6E56":"var(--color-text-secondary)", fontSize:12, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0 }}>{t.label}</button>)}
          </div>
          <div style={{ background:"var(--color-background-primary)", border:"0.5px solid var(--color-border-tertiary)", borderRadius:12, padding:"16px" }}>
            {subTab==="carbon" && <CarbonCalc/>}
            {subTab==="map" && <WorldMap/>}
            {subTab==="air" && <AirQuality/>}
            {subTab==="challenge" && <EcoChallenge/>}
            {subTab==="newsletter" && <NewsletterSignup/>}
          </div>
        </div>}
      </div>

      <div style={{ marginTop:"2.5rem", borderTop:"0.5px solid var(--color-border-tertiary)", paddingTop:"1.25rem" }}>
        <p style={{ margin:"0 0 4px", fontSize:13, color:"var(--color-text-secondary)" }}><span style={{ fontWeight:500, color:"var(--color-text-primary)" }}>Founder</span> — Arpita Bakshi Chakraborty</p>
        <p style={{ margin:0, fontSize:12, color:"var(--color-text-tertiary)" }}>© 2026 EcoNow · Arpita Bakshi Chakraborty. All rights reserved.</p>
      </div>

      {selected && <ArticleModal article={selected} onClose={()=>setSelected(null)}/>}
      <Analytics />
    </div>
  );
}
