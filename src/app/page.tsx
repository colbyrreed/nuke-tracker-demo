"use client"
import { useState, useEffect } from "react"

const PLAYERS = [
  { rank:1,  name:"Aaron Judge",        team:"NYY", opp:"BOS", pos:"RF", bats:"R", prob:28.4, score:94, conf:"High",   wx:"+8%",  park:"+12%", val:"+9.2%",  edge:9.2,  barrel:27.3, ev:97.1, xslg:0.712, pitcher:"M. Wacha",    vuln:91 },
  { rank:2,  name:"Shohei Ohtani",      team:"LAD", opp:"SF",  pos:"DH", bats:"L", prob:24.1, score:89, conf:"High",   wx:"+5%",  park:"+7%",  val:"+6.8%",  edge:6.8,  barrel:23.1, ev:95.4, xslg:0.681, pitcher:"L. Webb",      vuln:32 },
  { rank:3,  name:"Pete Alonso",        team:"NYM", opp:"MIA", pos:"1B", bats:"R", prob:21.7, score:85, conf:"High",   wx:"+4%",  park:"+9%",  val:"+11.3%", edge:11.3, barrel:19.8, ev:94.2, xslg:0.644, pitcher:"S. Alcantara", vuln:58 },
  { rank:4,  name:"Freddie Freeman",    team:"LAD", opp:"SF",  pos:"1B", bats:"L", prob:19.3, score:81, conf:"High",   wx:"+5%",  park:"+7%",  val:"+4.1%",  edge:4.1,  barrel:18.2, ev:93.8, xslg:0.621, pitcher:"L. Webb",      vuln:32 },
  { rank:5,  name:"Adolis Garcia",      team:"TEX", opp:"CLE", pos:"RF", bats:"R", prob:17.8, score:78, conf:"Med",    wx:"—",    park:"+3%",  val:"+7.5%",  edge:7.5,  barrel:16.9, ev:92.4, xslg:0.594, pitcher:"S. Bieber",    vuln:44 },
  { rank:6,  name:"Matt Olson",         team:"ATL", opp:"PHI", pos:"1B", bats:"L", prob:17.2, score:77, conf:"Med",    wx:"+2%",  park:"+11%", val:"+2.9%",  edge:2.9,  barrel:16.1, ev:91.9, xslg:0.578, pitcher:"Z. Wheeler",   vuln:38 },
  { rank:7,  name:"Kyle Tucker",        team:"HOU", opp:"OAK", pos:"RF", bats:"L", prob:16.9, score:75, conf:"High",   wx:"+3%",  park:"+2%",  val:"+8.1%",  edge:8.1,  barrel:15.8, ev:91.6, xslg:0.562, pitcher:"C. Flexen",    vuln:74 },
  { rank:8,  name:"V. Guerrero Jr.",    team:"TOR", opp:"DET", pos:"1B", bats:"R", prob:15.6, score:73, conf:"Med",    wx:"—",    park:"+4%",  val:"+3.2%",  edge:3.2,  barrel:14.9, ev:91.1, xslg:0.541, pitcher:"T. Skubal",    vuln:29 },
  { rank:9,  name:"Corey Seager",       team:"TEX", opp:"CLE", pos:"SS", bats:"L", prob:14.8, score:71, conf:"Med",    wx:"—",    park:"+3%",  val:"+5.7%",  edge:5.7,  barrel:14.2, ev:90.8, xslg:0.528, pitcher:"S. Bieber",    vuln:44 },
  { rank:10, name:"Yordan Alvarez",     team:"HOU", opp:"OAK", pos:"DH", bats:"L", prob:14.2, score:70, conf:"High",   wx:"+3%",  park:"+2%",  val:"+1.8%",  edge:1.8,  barrel:13.8, ev:90.4, xslg:0.514, pitcher:"C. Flexen",    vuln:74 },
  { rank:11, name:"Marcus Semien",      team:"TEX", opp:"CLE", pos:"2B", bats:"R", prob:13.9, score:68, conf:"Med",    wx:"—",    park:"+3%",  val:"+4.4%",  edge:4.4,  barrel:13.1, ev:89.9, xslg:0.498, pitcher:"S. Bieber",    vuln:44 },
  { rank:12, name:"Trea Turner",        team:"PHI", opp:"ATL", pos:"SS", bats:"R", prob:13.4, score:66, conf:"Low",    wx:"+2%",  park:"+11%", val:"+3.1%",  edge:3.1,  barrel:12.7, ev:89.5, xslg:0.481, pitcher:"C. Sale",       vuln:24 },
  { rank:13, name:"Rafael Devers",      team:"BOS", opp:"NYY", pos:"3B", bats:"L", prob:13.1, score:64, conf:"Med",    wx:"↓-3%", park:"+6%",  val:"+5.9%",  edge:5.9,  barrel:12.4, ev:89.2, xslg:0.471, pitcher:"G. Cole",      vuln:22 },
  { rank:14, name:"Manny Machado",      team:"SD",  opp:"LAA", pos:"3B", bats:"R", prob:12.8, score:63, conf:"Low",    wx:"↓-2%", park:"—",    val:"+2.3%",  edge:2.3,  barrel:12.1, ev:88.9, xslg:0.462, pitcher:"R. Detmers",   vuln:61 },
  { rank:15, name:"Austin Riley",       team:"ATL", opp:"PHI", pos:"3B", bats:"R", prob:12.4, score:61, conf:"Med",    wx:"+2%",  park:"+11%", val:"+1.7%",  edge:1.7,  barrel:11.8, ev:88.6, xslg:0.451, pitcher:"Z. Wheeler",   vuln:38 },
]

const GAMES = [
  { away:"NYY", home:"BOS", time:"7:10 PM", temp:"71°F", wind:"SW 12mph ↑", boost:"+8%", env:82, proj:3.4, wxClass:"green" },
  { away:"ATL", home:"PHI", time:"7:05 PM", temp:"79°F", wind:"SW 9mph ↑",  boost:"+6%", env:88, proj:4.1, wxClass:"green" },
  { away:"HOU", home:"OAK", time:"9:40 PM", temp:"62°F", wind:"Out 14mph ↑",boost:"+5%", env:74, proj:2.9, wxClass:"green" },
  { away:"LAD", home:"SF",  time:"9:45 PM", temp:"58°F", wind:"NW 6mph —",  boost:"—",   env:59, proj:2.1, wxClass:"neutral" },
  { away:"TEX", home:"CLE", time:"7:10 PM", temp:"68°F", wind:"In 8mph ↓",  boost:"↓-3%",env:51, proj:1.9, wxClass:"red" },
]

const LIVE_HRS = [
  { time:"2:41 PM", inning:"B7", player:"Aaron Judge",    team:"NYY", ev:"117.3", dist:447, angle:"28°", pitch:"4-Seam" },
  { time:"1:58 PM", inning:"T5", player:"Shohei Ohtani",  team:"LAD", ev:"112.8", dist:461, angle:"31°", pitch:"Slider" },
  { time:"12:34 PM",inning:"B3", player:"V. Guerrero Jr.",team:"TOR", ev:"108.4", dist:409, angle:"24°", pitch:"Changeup" },
  { time:"11:50 AM",inning:"T2", player:"Pete Alonso",    team:"NYM", ev:"111.2", dist:428, angle:"27°", pitch:"Sinker" },
]

const VALUE = PLAYERS.filter(p => p.edge >= 5).sort((a,b) => b.edge - a.edge).slice(0,8)

const TABS = ["Dashboard","Live Feed","Game Center","Value Finder","Pitcher Targets","Park Center"]

export default function NukeTracker() {
  const [tab, setTab] = useState(0)
  const [hrCount, setHrCount] = useState(4)
  const [lastUpdate, setLastUpdate] = useState("just now")
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<"score"|"prob"|"edge">("score")
  const [confFilter, setConfFilter] = useState<"All"|"High"|"Med"|"Low">("All")

  useEffect(() => {
    const t = setInterval(() => {
      setHrCount(c => c + (Math.random() < 0.08 ? 1 : 0))
      const s = Math.floor(Math.random() * 58) + 2
      setLastUpdate(`${s}s ago`)
    }, 4000)
    return () => clearInterval(t)
  }, [])

  const filtered = PLAYERS
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => confFilter === "All" || p.conf === confFilter)
    .sort((a,b) => sortKey === "prob" ? b.prob - a.prob : sortKey === "edge" ? b.edge - a.edge : b.score - a.score)

  const probColor = (p: number) => p >= 20 ? "text-green-400" : p >= 14 ? "text-yellow-400" : "text-slate-400"
  const scoreColor = (s: number) => s >= 80 ? "#22c97e" : s >= 60 ? "#f5b940" : "#f04a2a"
  const boostColor = (b: string) => b.includes("↑") || b.startsWith("+") ? "bg-green-500/10 text-green-400 border border-green-500/20" : b.includes("↓") ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-white/5 text-slate-500 border border-white/10"

  return (
    <div style={{minHeight:"100vh",background:"#080c14",color:"#e8f0fe",fontFamily:"system-ui,sans-serif"}}>
      {/* NAV */}
      <nav style={{background:"#06090f",borderBottom:"1px solid #1e2f45",padding:"0 16px",display:"flex",alignItems:"center",height:52,position:"sticky",top:0,zIndex:100,gap:0}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginRight:24,flexShrink:0}}>
          <div style={{width:28,height:28,background:"#f04a2a",borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>💣</div>
          <span style={{fontWeight:900,fontSize:17,letterSpacing:1,color:"#fff"}}>NUKE TRACKER</span>
        </div>
        <div style={{display:"flex",gap:0,flex:1,overflowX:"auto"}}>
          {TABS.map((t,i) => (
            <button key={t} onClick={() => setTab(i)} style={{padding:"0 14px",height:52,fontSize:11,fontWeight:600,letterSpacing:.5,color:tab===i?"#fff":"#8098b8",cursor:"pointer",borderBottom:`2px solid ${tab===i?"#f04a2a":"transparent"}`,background:"none",border:"none",borderBottom:`2px solid ${tab===i?"#f04a2a":"transparent"}`,whiteSpace:"nowrap",textTransform:"uppercase",transition:"color .15s"}}>
              {t}
            </button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginLeft:"auto",flexShrink:0}}>
          <div style={{background:"#f04a2a",color:"#fff",fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:3,letterSpacing:.5,animation:"pulse 2s infinite"}}>● LIVE</div>
          <div style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:4,padding:"3px 10px",fontSize:11,fontFamily:"monospace",color:"#f5b940"}}>💣 {hrCount} HRs</div>
          <div style={{fontSize:10,color:"#607090",fontFamily:"monospace"}}>{lastUpdate}</div>
        </div>
      </nav>

      <main style={{padding:16}}>

        {/* ── DASHBOARD ── */}
        {tab === 0 && (
          <div>
            {/* Hero strip */}
            <div style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:8,padding:"14px 20px",marginBottom:14,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
              <div>
                <div style={{fontWeight:900,fontSize:22,letterSpacing:1}}>Today's <span style={{color:"#f04a2a"}}>Nuke</span> Board</div>
                <div style={{fontSize:12,color:"#607090",marginTop:2}}>June 8, 2026 · 15 games · Updated {lastUpdate}</div>
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {[["15","Games"],["312","Hitters"],`${hrCount} 💣|HRs Today`,"↑ Wind|Avg Boost"].map((s,i) => {
                  const parts = typeof s === "string" ? s.split("|") : s
                  return (
                    <div key={i} style={{background:"#111d2e",border:"1px solid #243347",borderRadius:5,padding:"6px 12px",textAlign:"center"}}>
                      <div style={{fontFamily:"monospace",fontSize:15,color:i===2?"#f04a2a":i===3?"#22c97e":"#f5b940"}}>{parts[0]}</div>
                      <div style={{fontSize:10,color:"#607090",marginTop:1,textTransform:"uppercase",letterSpacing:.5}}>{parts[1]}</div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Filters */}
            <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search player…" style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:4,padding:"5px 12px",fontSize:12,color:"#e8f0fe",outline:"none",minWidth:160}} />
              {["All","High","Med","Low"].map(c => (
                <button key={c} onClick={()=>setConfFilter(c as any)} style={{padding:"5px 12px",fontSize:11,fontWeight:600,borderRadius:4,border:`1px solid ${confFilter===c?"#f04a2a":"#1e2f45"}`,background:confFilter===c?"#f04a2a":"#0d1520",color:confFilter===c?"#fff":"#8098b8",cursor:"pointer",textTransform:"uppercase",letterSpacing:.3}}>
                  {c==="All"?"All Conf":`${c} Conf`}
                </button>
              ))}
              <div style={{display:"flex",gap:6,marginLeft:"auto",fontSize:11,color:"#607090"}}>
                Sort:
                {(["score","prob","edge"] as const).map(k=>(
                  <button key={k} onClick={()=>setSortKey(k)} style={{padding:"3px 8px",borderRadius:3,border:`1px solid ${sortKey===k?"#f04a2a":"#1e2f45"}`,background:sortKey===k?"#f04a2a22":"transparent",color:sortKey===k?"#f04a2a":"#8098b8",cursor:"pointer",fontSize:10,fontWeight:600,textTransform:"uppercase"}}>
                    {k==="score"?"Nuke":k==="prob"?"HR%":"Edge"}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:8,overflow:"hidden"}}>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                  <thead>
                    <tr style={{background:"#0a1220"}}>
                      {["#","Player","HR Prob","Nuke Score","Conf","Weather","Park","Edge","Pitcher"].map(h=>(
                        <th key={h} style={{padding:"9px 12px",textAlign:"left",fontSize:10,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,color:"#607090",borderBottom:"1px solid #1e2f45",whiteSpace:"nowrap"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p,i) => (
                      <tr key={p.rank} style={{borderBottom:"1px solid #0f1e30",transition:"background .1s"}} onMouseEnter={e=>(e.currentTarget.style.background="#ffffff08")} onMouseLeave={e=>(e.currentTarget.style.background="")}>
                        <td style={{padding:"10px 12px"}}><span style={{fontWeight:700,fontSize:16,color:p.rank<=3?"#f5b940":"#607090"}}>{p.rank}</span></td>
                        <td style={{padding:"10px 12px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:10}}>
                            <div style={{width:30,height:30,borderRadius:"50%",background:"#111d2e",border:"1px solid #1e2f45",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:"#607090",flexShrink:0}}>
                              {p.name.split(" ").map((n:string)=>n[0]).join("").slice(0,2)}
                            </div>
                            <div>
                              <div style={{fontWeight:600,color:"#e8f0fe"}}>{p.name}</div>
                              <div style={{fontSize:10,color:"#607090"}}>{p.team} · vs {p.pitcher}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{padding:"10px 12px"}}><span style={{fontFamily:"monospace",fontWeight:500,fontSize:13,color:probColor(p.prob)}}>{p.prob}%</span></td>
                        <td style={{padding:"10px 12px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:8}}>
                            <div style={{flex:1,height:6,background:"#1e2f45",borderRadius:3,overflow:"hidden",minWidth:60}}>
                              <div style={{height:"100%",borderRadius:3,background:scoreColor(p.score),width:`${p.score}%`,transition:"width .6s ease"}} />
                            </div>
                            <span style={{fontFamily:"monospace",fontSize:11,color:"#e8f0fe",minWidth:20}}>{p.score}</span>
                          </div>
                        </td>
                        <td style={{padding:"10px 12px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:5}}>
                            <span style={{width:7,height:7,borderRadius:"50%",background:p.conf==="High"?"#22c97e":p.conf==="Med"?"#f5b940":"#607090",display:"inline-block"}} />
                            <span style={{fontSize:11,color:p.conf==="High"?"#22c97e":p.conf==="Med"?"#f5b940":"#607090"}}>{p.conf}</span>
                          </div>
                        </td>
                        <td style={{padding:"10px 12px"}}><span style={{fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:3,whiteSpace:"nowrap"}} className={boostColor(p.wx)}>{p.wx}</span></td>
                        <td style={{padding:"10px 12px"}}><span style={{fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:3,whiteSpace:"nowrap"}} className={boostColor(p.park)}>{p.park}</span></td>
                        <td style={{padding:"10px 12px"}}><span style={{fontFamily:"monospace",fontSize:12,fontWeight:500,color:p.edge>=8?"#22c97e":p.edge>=4?"#f5b940":"#607090"}}>+{p.edge}%</span></td>
                        <td style={{padding:"10px 12px",fontSize:11,color:"#8098b8",whiteSpace:"nowrap"}}><span style={{background:"rgba(240,74,42,.08)",border:"1px solid rgba(240,74,42,.2)",color:"#f87171",borderRadius:3,padding:"1px 6px",fontSize:10,fontWeight:700}}>{p.vuln}</span> {p.pitcher}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── LIVE FEED ── */}
        {tab === 1 && (
          <div>
            <div style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:8,padding:"14px 20px",marginBottom:14,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
              <div>
                <div style={{fontWeight:900,fontSize:22}}>Live <span style={{color:"#f04a2a"}}>HR</span> Tracker</div>
                <div style={{fontSize:12,color:"#607090",marginTop:2}}>Real-time feed · Updates every pitch</div>
              </div>
              <div style={{display:"flex",gap:8}}>
                {[["4 💣","HRs Today"],["113.2","Avg EV mph"],["418ft","Avg Dist"]].map(([v,l])=>(
                  <div key={l} style={{background:"#111d2e",border:"1px solid #1e2f45",borderRadius:5,padding:"6px 12px",textAlign:"center"}}>
                    <div style={{fontFamily:"monospace",fontSize:15,color:"#f5b940"}}>{v}</div>
                    <div style={{fontSize:10,color:"#607090",marginTop:1,textTransform:"uppercase",letterSpacing:.5}}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {LIVE_HRS.map((e,i)=>(
                <div key={i} style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:6,padding:"12px 14px",display:"flex",alignItems:"center",gap:14,position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:"#f04a2a",borderRadius:"0 2px 2px 0"}} />
                  <div style={{fontFamily:"monospace",fontSize:10,color:"#607090",minWidth:52}}>
                    {e.time}<br/><span style={{fontSize:9}}>{e.inning}</span>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600,fontSize:13,color:"#fff"}}>{e.player}</div>
                    <div style={{fontSize:10,color:"#607090",marginTop:2}}>{e.team} · {e.pitch} pitch</div>
                  </div>
                  {[["EV mph",e.ev],["Dist",`${e.dist}ft`],["LA",e.angle]].map(([l,v])=>(
                    <div key={l} style={{textAlign:"right"}}>
                      <div style={{fontFamily:"monospace",fontSize:13,fontWeight:500,color:"#f5b940"}}>{v}</div>
                      <div style={{fontSize:9,color:"#607090",textTransform:"uppercase",letterSpacing:.4}}>{l}</div>
                    </div>
                  ))}
                  <div style={{background:"#f04a2a",color:"#fff",fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:3,flexShrink:0}}>HR 💣</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── GAME CENTER ── */}
        {tab === 2 && (
          <div>
            <div style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:8,padding:"14px 20px",marginBottom:14}}>
              <div style={{fontWeight:900,fontSize:22}}>Game <span style={{color:"#f04a2a"}}>Center</span></div>
              <div style={{fontSize:12,color:"#607090",marginTop:2}}>HR environment ratings for every game today</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:12}}>
              {GAMES.map((g,i)=>{
                const envColor = g.env>=80?"#22c97e":g.env>=65?"#f5b940":"#8098b8"
                return (
                  <div key={i} style={{background:"#0d1520",border:`1px solid ${g.env>=80?"rgba(34,201,126,.2)":"#1e2f45"}`,borderRadius:8,padding:16}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                      <div style={{fontWeight:700,fontSize:18,color:"#fff"}}>{g.away} <span style={{color:"#607090",fontSize:14,fontWeight:400}}>@</span> {g.home}</div>
                      <div style={{fontSize:11,color:"#607090"}}>{g.time} ET</div>
                    </div>
                    <div style={{fontSize:11,color:"#8098b8",marginBottom:4}}>🌤 {g.temp} · {g.wind}</div>
                    <div style={{textAlign:"center",padding:"8px 0",marginBottom:10,borderRadius:6,fontSize:11,fontWeight:700,background:g.wxClass==="green"?"rgba(34,201,126,.08)":g.wxClass==="red"?"rgba(240,74,42,.08)":"rgba(255,255,255,.04)",color:g.wxClass==="green"?"#22c97e":g.wxClass==="red"?"#f87171":"#8098b8",border:`1px solid ${g.wxClass==="green"?"rgba(34,201,126,.2)":g.wxClass==="red"?"rgba(240,74,42,.2)":"#1e2f45"}`}}>
                      {g.boost} HR Weather Boost
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
                      <div>
                        <div style={{fontSize:10,color:"#607090",textTransform:"uppercase",letterSpacing:.4}}>HR Environment</div>
                        <div style={{fontWeight:800,fontSize:36,color:envColor,lineHeight:1,marginTop:2}}>{g.env}</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:10,color:"#607090",textTransform:"uppercase",letterSpacing:.4}}>Proj HRs</div>
                        <div style={{fontFamily:"monospace",fontSize:22,color:"#f5b940",marginTop:2}}>{g.proj}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── VALUE FINDER ── */}
        {tab === 3 && (
          <div>
            <div style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:8,padding:"14px 20px",marginBottom:14,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
              <div>
                <div style={{fontWeight:900,fontSize:22}}>Value <span style={{color:"#f04a2a"}}>Finder</span></div>
                <div style={{fontSize:12,color:"#607090",marginTop:2}}>Model probability vs. sportsbook · Find your edge</div>
              </div>
              <div style={{display:"flex",gap:8}}>
                {[["8","+ Edge Plays"],["+9.4%","Avg Edge Today"]].map(([v,l])=>(
                  <div key={l} style={{background:"#111d2e",border:"1px solid #1e2f45",borderRadius:5,padding:"6px 12px",textAlign:"center"}}>
                    <div style={{fontFamily:"monospace",fontSize:15,color:"#22c97e"}}>{v}</div>
                    <div style={{fontSize:10,color:"#607090",marginTop:1,textTransform:"uppercase",letterSpacing:.5}}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {VALUE.map((p,i)=>{
                const bookProb = p.prob - p.edge
                const barW = Math.min(p.edge / 15 * 100, 100)
                return (
                  <div key={i} style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:6,padding:"12px 16px",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
                    <span style={{fontWeight:700,fontSize:18,color:i<3?"#f5b940":"#607090",minWidth:24,textAlign:"right"}}>{i+1}</span>
                    <div style={{minWidth:140}}>
                      <div style={{fontWeight:600,fontSize:13,color:"#fff"}}>{p.name}</div>
                      <div style={{fontSize:10,color:"#607090",marginTop:2}}>{p.team}</div>
                    </div>
                    {[["Model",`${p.prob}%`,"#e8f0fe"],["Book",`${bookProb.toFixed(1)}%`,"#8098b8"],["Edge",`+${p.edge}%`,"#22c97e"]].map(([l,v,c])=>(
                      <div key={l} style={{textAlign:"center",minWidth:65}}>
                        <div style={{fontSize:9,color:"#607090",textTransform:"uppercase",letterSpacing:.4}}>{l}</div>
                        <div style={{fontFamily:"monospace",fontSize:14,fontWeight:600,color:c,marginTop:2}}>{v}</div>
                      </div>
                    ))}
                    <div style={{flex:1,minWidth:80,height:8,background:"#1e2f45",borderRadius:4,overflow:"hidden"}}>
                      <div style={{height:"100%",borderRadius:4,background:"#22c97e",width:`${barW}%`,transition:"width .8s ease"}} />
                    </div>
                    <div style={{fontSize:11,color:"#22c97e",fontWeight:600,minWidth:72}}>DraftKings</div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── PITCHER TARGETS ── */}
        {tab === 4 && (
          <div>
            <div style={{background:"#f04a2a10",border:"1px solid rgba(240,74,42,.25)",borderRadius:8,padding:"14px 20px",marginBottom:14,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
              <div>
                <div style={{fontWeight:900,fontSize:22}}>🎯 Today's #1 Target</div>
                <div style={{fontWeight:700,fontSize:20,color:"#fff",marginTop:4}}>Michael Wacha</div>
                <div style={{fontSize:12,color:"#607090",marginTop:2}}>BOS · vs NYY · Yankee Stadium</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontWeight:900,fontSize:48,color:"#f04a2a",lineHeight:1}}>91</div>
                <div style={{fontSize:12,color:"#607090"}}>Vuln Score</div>
                <div style={{fontFamily:"monospace",fontSize:14,color:"#f5b940",marginTop:2}}>1.80 HR/9</div>
              </div>
            </div>
            <div style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:8,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead>
                  <tr style={{background:"#0a1220"}}>
                    {["#","Pitcher","Vuln","HR/9","Barrel%","FB%","xERA","Game"].map(h=>(
                      <th key={h} style={{padding:"9px 12px",textAlign:"left",fontSize:10,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,color:"#607090",borderBottom:"1px solid #1e2f45",whiteSpace:"nowrap"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {r:1,n:"M. Wacha",    tm:"BOS",vuln:91,hr9:1.80,brl:14.2,fb:42.1,xera:5.21,g:"NYY@BOS"},
                    {r:2,n:"T. Williams", tm:"WSH",vuln:87,hr9:1.60,brl:13.1,fb:44.1,xera:4.98,g:"ATL@WSH"},
                    {r:3,n:"M. Gonzales", tm:"SEA",vuln:82,hr9:1.40,brl:11.8,fb:40.0,xera:4.71,g:"LAA@SEA"},
                    {r:4,n:"J. Berrios",  tm:"TOR",vuln:78,hr9:1.30,brl:11.2,fb:39.0,xera:4.54,g:"BAL@TOR"},
                    {r:5,n:"C. Flexen",   tm:"OAK",vuln:74,hr9:1.20,brl:10.9,fb:41.0,xera:4.42,g:"HOU@OAK"},
                  ].map(p=>(
                    <tr key={p.r} style={{borderBottom:"1px solid #0f1e30"}} onMouseEnter={e=>(e.currentTarget.style.background="#ffffff05")} onMouseLeave={e=>(e.currentTarget.style.background="")}>
                      <td style={{padding:"10px 12px"}}><span style={{fontWeight:700,fontSize:16,color:p.r<=3?"#f5b940":"#607090"}}>{p.r}</span></td>
                      <td style={{padding:"10px 12px"}}>
                        <div style={{fontWeight:600,color:"#fff"}}>{p.n}</div>
                        <div style={{fontSize:10,color:"#607090"}}>{p.tm} · RHP</div>
                      </td>
                      <td style={{padding:"10px 12px"}}>
                        <div style={{display:"flex",alignItems:"center",gap:8}}>
                          <div style={{width:60,height:5,background:"#1e2f45",borderRadius:3,overflow:"hidden"}}>
                            <div style={{height:"100%",borderRadius:3,background:p.vuln>=75?"#f04a2a":p.vuln>=55?"#f5b940":"#22c97e",width:`${p.vuln}%`}} />
                          </div>
                          <span style={{fontWeight:700,fontSize:15,color:p.vuln>=75?"#f04a2a":p.vuln>=55?"#f5b940":"#22c97e"}}>{p.vuln}</span>
                        </div>
                      </td>
                      <td style={{padding:"10px 12px"}}><span style={{fontFamily:"monospace",color:p.hr9>=1.5?"#f04a2a":p.hr9>=1.0?"#f5b940":"#22c97e"}}>{p.hr9.toFixed(2)}</span></td>
                      <td style={{padding:"10px 12px"}}><span style={{fontFamily:"monospace",color:p.brl>=12?"#f04a2a":"#8098b8"}}>{p.brl.toFixed(1)}%</span></td>
                      <td style={{padding:"10px 12px",fontFamily:"monospace",color:"#8098b8"}}>{p.fb.toFixed(1)}%</td>
                      <td style={{padding:"10px 12px"}}><span style={{fontFamily:"monospace",color:p.xera>=4.5?"#f04a2a":p.xera>=3.5?"#f5b940":"#22c97e"}}>{p.xera.toFixed(2)}</span></td>
                      <td style={{padding:"10px 12px",fontSize:11,color:"#8098b8"}}>{p.g}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── PARK CENTER ── */}
        {tab === 5 && (
          <div>
            <div style={{background:"#0d1520",border:"1px solid #1e2f45",borderRadius:8,padding:"14px 20px",marginBottom:14}}>
              <div style={{fontWeight:900,fontSize:22}}>Park <span style={{color:"#f04a2a"}}>Center</span></div>
              <div style={{fontSize:12,color:"#607090",marginTop:2}}>All 30 MLB stadiums ranked by HR factor</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:10}}>
              {[
                {r:1, name:"Coors Field",         city:"Denver",       hrf:1.342,lhf:1.381,rhf:1.314,alt:5200,lf:347,cf:415,rf:350},
                {r:2, name:"Yankee Stadium",       city:"New York",     hrf:1.138,lhf:1.284,rhf:1.024,alt:55, lf:318,cf:408,rf:314},
                {r:3, name:"Great American BP",    city:"Cincinnati",   hrf:1.162,lhf:1.148,rhf:1.173,alt:490,lf:328,cf:404,rf:325},
                {r:4, name:"Citizens Bank Park",   city:"Philadelphia", hrf:1.118,lhf:1.124,rhf:1.114,alt:20, lf:329,cf:401,rf:330},
                {r:5, name:"Truist Park",          city:"Atlanta",      hrf:1.104,lhf:1.118,rhf:1.094,alt:1050,lf:335,cf:400,rf:325},
                {r:6, name:"Chase Field",          city:"Phoenix",      hrf:1.108,lhf:1.121,rhf:1.098,alt:1082,lf:330,cf:407,rf:335},
                {r:7, name:"Globe Life Field",     city:"Arlington",    hrf:1.072,lhf:1.064,rhf:1.078,alt:571,lf:329,cf:407,rf:326},
                {r:8, name:"Wrigley Field",        city:"Chicago",      hrf:1.092,lhf:1.108,rhf:1.079,alt:595,lf:355,cf:400,rf:353},
                {r:9, name:"Fenway Park",          city:"Boston",       hrf:1.058,lhf:0.891,rhf:1.142,alt:20, lf:310,cf:420,rf:302},
                {r:10,name:"Camden Yards",         city:"Baltimore",    hrf:1.097,lhf:1.112,rhf:1.089,alt:43, lf:337,cf:400,rf:320},
                {r:28,name:"Oracle Park",          city:"San Francisco",hrf:0.812,lhf:0.791,rhf:0.828,alt:10, lf:339,cf:399,rf:309},
                {r:29,name:"Petco Park",           city:"San Diego",    hrf:0.893,lhf:0.881,rhf:0.902,alt:62, lf:334,cf:396,rf:322},
              ].map((s)=>{
                const isHitter = s.hrf > 1.0
                const pct = ((s.hrf - 1) * 100)
                return (
                  <div key={s.r} style={{background:"#0d1520",border:`1px solid ${isHitter?"rgba(34,201,126,.2)":"#1e2f45"}`,borderRadius:8,padding:14}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                      <div>
                        <div style={{fontSize:9,color:"#607090",fontFamily:"monospace",marginBottom:3}}>#{s.r}</div>
                        <div style={{fontWeight:700,fontSize:13,color:"#fff",lineHeight:1.2}}>{s.name}</div>
                        <div style={{fontSize:10,color:"#607090",marginTop:2}}>{s.city}</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontFamily:"monospace",fontSize:18,fontWeight:700,color:isHitter?"#22c97e":"#8098b8"}}>{s.hrf.toFixed(3)}</div>
                        <div style={{fontSize:9,color:"#607090"}}>HR Factor</div>
                      </div>
                    </div>
                    <div style={{fontSize:10,color:"#607090",marginBottom:6}}>LF {s.lf} · CF {s.cf} · RF {s.rf}</div>
                    <div style={{display:"flex",gap:6}}>
                      <div style={{flex:1,background:s.lhf>1?"rgba(34,201,126,.08)":"rgba(255,255,255,.04)",border:`1px solid ${s.lhf>1?"rgba(34,201,126,.2)":"#1e2f45"}`,borderRadius:4,padding:"4px 6px",textAlign:"center"}}>
                        <div style={{fontFamily:"monospace",fontSize:11,color:s.lhf>1?"#22c97e":"#8098b8"}}>{s.lhf.toFixed(3)}</div>
                        <div style={{fontSize:9,color:"#607090"}}>LHH</div>
                      </div>
                      <div style={{flex:1,background:s.rhf>1?"rgba(34,201,126,.08)":"rgba(255,255,255,.04)",border:`1px solid ${s.rhf>1?"rgba(34,201,126,.2)":"#1e2f45"}`,borderRadius:4,padding:"4px 6px",textAlign:"center"}}>
                        <div style={{fontFamily:"monospace",fontSize:11,color:s.rhf>1?"#22c97e":"#8098b8"}}>{s.rhf.toFixed(3)}</div>
                        <div style={{fontSize:9,color:"#607090"}}>RHH</div>
                      </div>
                    </div>
                    <div style={{marginTop:8,textAlign:"center",fontSize:10,fontWeight:700,padding:"3px 0",borderRadius:4,background:isHitter?"rgba(34,201,126,.08)":"rgba(240,74,42,.08)",color:isHitter?"#22c97e":"#f87171",border:`1px solid ${isHitter?"rgba(34,201,126,.2)":"rgba(240,74,42,.2)"}`}}>
                      {isHitter?"↑":"↓"} {Math.abs(pct).toFixed(1)}% HRs vs avg
                    </div>
                    {s.alt >= 1000 && <div style={{marginTop:4,fontSize:9,color:"#22c97e",textAlign:"center"}}>⬆ {s.alt.toLocaleString()}ft altitude carries ball</div>}
                  </div>
                )
              })}
            </div>
          </div>
        )}

      </main>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.6} }
        button:hover { opacity: .9; }
        * { box-sizing: border-box; }
        input::placeholder { color: #607090; }
      `}</style>
    </div>
  )
}
