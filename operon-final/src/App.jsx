import { useMemo, useState } from 'react'
import './styles.css'

const navItems = [
  ['overview', '▦', 'Overview'],
  ['production', '◫', 'Production Intelligence'],
  ['forecast', '⌁', 'AI Forecasting'],
  ['machines', '⚙', 'Machine Intelligence'],
  ['quality', '◇', 'Quality Intelligence'],
  ['inventory', '▤', 'Smart Inventory'],
  ['copilot', '✳', 'OPERON AI Copilot'],
  ['profile', '◉', 'My Profile'],
  ['settings', '⚙', 'Settings'],
]

const initialStock = [
  { name: 'Cotton thread', code: 'T-08', qty: 140, level: 180, use: 100 },
  { name: 'Polyester fabric', code: 'F-19', qty: 920, level: 500, use: 260 },
  { name: 'Buttons', code: 'B-03', qty: 2400, level: 800, use: 320 },
  { name: 'Zippers', code: 'Z-11', qty: 360, level: 300, use: 90 },
  { name: 'Labels', code: 'L-02', qty: 1800, level: 600, use: 200 },
  { name: 'Packaging', code: 'P-06', qty: 520, level: 400, use: 120 },
]

const machines = [
  { name: 'Sewing M-01', status: 'Running', temp: '42°C', runtime: '1,240 hrs' },
  { name: 'Sewing M-04', status: 'Anomaly', temp: '68°C', runtime: '980 hrs' },
  { name: 'Cutting C-02', status: 'Stopped', temp: '—', runtime: '1,820 hrs' },
  { name: 'Finishing F-07', status: 'Running', temp: '39°C', runtime: '760 hrs' },
  { name: 'Overlock O-03', status: 'Running', temp: '44°C', runtime: '1,120 hrs' },
  { name: 'Button B-05', status: 'Running', temp: '41°C', runtime: '640 hrs' },
]

const lineEfficiency = [['Line 01',94],['Line 02',89],['Line 03',92],['Line 04',75],['Line 05',86],['Line 06',88]]
const defectData = [['Skipped stitch',74],['Open seam',52],['Fabric mark',41],['Measurement',29],['Other',24]]

function Card({ children, className = '' }) {
  return <section className={`card ${className}`}>{children}</section>
}
function Kpi({ label, value, note, icon = '◎', negative = false }) {
  return <Card className="kpi"><div className="kpi-top">{label}<span className="kpi-icon">{icon}</span></div><div className="kpi-value">{value}</div><div className={negative ? 'trend negative' : 'trend'}>{note}</div></Card>
}
function ProgressList({ items }) {
  return <div>{items.map(([label, value]) => <div className="progress-row" key={label}><div className="progress-label"><span>{label}</span><b>{value}%</b></div><div className="track"><div className={`fill ${value < 80 ? 'gold' : ''}`} style={{ width: `${value}%` }} /></div></div>)}</div>
}
function Chart({ actual = [22,34,39,51,58,66,77,84], target = [25,36,47,57,66,75,86,95] }) {
  const max = Math.max(...actual, ...target) * 1.12
  return <div className="chart-bars">{actual.map((v,i) => <div className="chart-col" key={i}><div className="bar-pair"><div className="bar target-bar" style={{height:`${target[i]/max*100}%`}}/><div className="bar actual-bar" style={{height:`${v/max*100}%`}}/></div><small>{['8a','9a','10a','11a','12p','1p','2p','3p'][i]}</small></div>)}</div>
}
function Table({ headers, rows }) {
  return <div className="table-wrap"><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
}
function Pill({ children, tone = '' }) { return <span className={`pill ${tone}`}>{children}</span> }

function Overview() {
  return <>
    <div className="welcome"><div><h2>Good day, Operations Team</h2><p>Here’s your factory performance at a glance.</p></div><Pill tone="good">● SYSTEM OPERATIONAL</Pill></div>
    <div className="grid kpis">
      <Kpi label="Today's output" value="8,420 pcs" note="↑ 6.8% vs. yesterday" icon="▥"/>
      <Kpi label="Target achievement" value="93.6%" note="↑ 2.4% vs. yesterday" icon="◎"/>
      <Kpi label="Overall efficiency" value="87.2%" note="↑ 1.2% vs. last shift" icon="↗"/>
      <Kpi label="Work in progress" value="2,180 pcs" note="↓ 3.1% vs. yesterday" icon="◷"/>
    </div>
    <div className="grid two-col">
      <Card><div className="card-head"><div><h3>Production performance</h3><p>Hourly output against planned production</p></div><Pill>TODAY</Pill></div><div className="legend"><span>Actual output</span><span className="gold-legend">Target</span></div><Chart/></Card>
      <Card><div className="card-head"><div><h3>Line efficiency</h3><p>Current shift · 6 active lines</p></div></div><ProgressList items={lineEfficiency}/></Card>
    </div>
    <div className="grid two-col">
      <Card><div className="card-head"><div><h3>Shift performance</h3><p>Output and efficiency by shift</p></div></div>
        <Table headers={['SHIFT','OUTPUT','TARGET','EFFICIENCY','STATUS']} rows={[
          ['Morning · A','3,180','3,400','91.4%',<Pill tone="good">On track</Pill>],
          ['Evening · B','3,020','3,300','88.1%',<Pill tone="good">On track</Pill>],
          ['Night · C','2,220','2,300','82.0%',<Pill tone="warn">Watch</Pill>],
        ]}/>
      </Card>
      <Card><div className="card-head"><div><h3>Intelligence alerts</h3><p>Items that may need attention</p></div><Pill tone="warn">3 ACTIVE</Pill></div>
        <Alert title="Line 04 efficiency dip" body="Efficiency is 12% below its 7-day average"/>
        <Alert title="Stitching defect pattern" body="Defect frequency elevated in Line 02 samples"/>
        <Alert title="Low stock risk · Thread T-08" body="Estimated coverage: 1.4 production days"/>
      </Card>
    </div>
  </>
}
function Alert({title,body}) { return <div className="alert"><span className="alert-icon">!</span><div><b>{title}</b><p>{body}</p></div></div> }

function Production() {
  const [shift,setShift] = useState('All shifts')
  const shifts = [
    {name:'Morning A',supervisor:'Rahim Uddin',output:3180,target:3400,achievement:'93.5%',efficiency:'91.4%'},
    {name:'Evening B',supervisor:'Nusrat Jahan',output:3020,target:3300,achievement:'91.5%',efficiency:'88.1%'},
    {name:'Night C',supervisor:'Karim Hasan',output:2220,target:2300,achievement:'96.5%',efficiency:'82.0%'}
  ]
  const visible = shift==='All shifts'?shifts:shifts.filter(x=>x.name===shift)
  const output = visible.reduce((sum,x)=>sum+x.output,0)
  const target = visible.reduce((sum,x)=>sum+x.target,0)
  const achievement = target?output/target*100:0
  const efficiency = visible.length?visible.reduce((sum,x)=>sum+Number(x.efficiency.replace('%','')),0)/visible.length:0
  return <>
    <div className="welcome"><div><h2>Production Intelligence</h2><p>Monitor output, target achievement, WIP and shift-level performance.</p></div><label className="shift-filter">View shift<select className="search" value={shift} onChange={e=>setShift(e.target.value)}><option>All shifts</option>{shifts.map(x=><option key={x.name}>{x.name}</option>)}</select></label></div>
    <div className="grid kpis"><Kpi label="Selected output" value={output.toLocaleString()} note="pieces produced"/><Kpi label="Selected target" value={target.toLocaleString()} note={`${Math.max(0,target-output).toLocaleString()} pieces remaining`}/><Kpi label="WIP" value="2,180" note="pieces in process"/><Kpi label="Achievement / efficiency" value={`${achievement.toFixed(1)}%`} note={`${efficiency.toFixed(1)}% average efficiency`}/></div>
    <div className="grid two-col"><Card><h3>Output trend</h3><p>Illustrative actual vs planned production</p><Chart actual={shift==='Night C'?[14,23,32,41,51,60,68,75]:shift==='Morning A'?[24,38,45,58,68,78,89,96]:[22,34,39,51,58,66,77,84]}/></Card><Card><h3>Production line performance</h3><p>Efficiency by active line</p><ProgressList items={lineEfficiency}/></Card></div>
    <Card><div className="card-head"><div><h3>Shift summary</h3><p>{shift==='All shifts'?'All operating shifts':`Performance for ${shift}`}</p></div><Pill>{visible.length} SHIFT{visible.length===1?'':'S'}</Pill></div><Table headers={['SHIFT','SUPERVISOR','OUTPUT','TARGET','ACHIEVEMENT','EFFICIENCY']} rows={visible.map(x=>[x.name,x.supervisor,x.output.toLocaleString(),x.target.toLocaleString(),x.achievement,x.efficiency])}/></Card>
  </>
}
function Forecast() {
  const [pace,setPace] = useState('934')
  const [hours,setHours] = useState('1')
  const [target,setTarget] = useState('9000')
  const [current,setCurrent] = useState('8420')
  const projected = Math.max(0, Number(current)||0) + Math.max(0,Number(pace)||0) * Math.max(0,Number(hours)||0)
  const goal = Math.max(1,Number(target)||1)
  const achievement = projected / goal * 100
  const gap = Math.max(0,goal-projected)
  return <>
    <div className="welcome"><div><h2>AI Production Forecasting</h2><p>Estimate output, target achievement and potential production shortfalls.</p></div><Pill>PREDICTION MODEL · DEMO</Pill></div>
    <Card><div className="card-head"><div><h3>Scenario planner</h3><p>Adjust the current production assumptions to recalculate the end-of-shift projection.</p></div><Pill tone="good">LIVE CALCULATION</Pill></div>
      <div className="scenario-grid">
        <label>Current output (pcs)<input type="number" min="0" value={current} onChange={e=>setCurrent(e.target.value)}/></label>
        <label>Production pace (pcs/hour)<input type="number" min="0" value={pace} onChange={e=>setPace(e.target.value)}/></label>
        <label>Hours remaining<input type="number" min="0" step="0.5" value={hours} onChange={e=>setHours(e.target.value)}/></label>
        <label>Daily target (pcs)<input type="number" min="1" value={target} onChange={e=>setTarget(e.target.value)}/></label>
      </div>
    </Card>
    <div className="grid two-col"><div className="forecast-box"><div className="eyebrow">PROJECTED END-OF-SHIFT OUTPUT</div><div className="forecast-value">{Math.round(projected).toLocaleString()} pcs</div><p>Calculated from the assumptions entered above. This is a scenario estimate, not a trained AI prediction.</p><div className="forecast-stats"><div><b>{achievement.toFixed(1)}%</b><small>Target achievement</small></div><div><b>{Math.round(gap).toLocaleString()} pcs</b><small>{gap>0?'Projected shortfall':'Above target'}</small></div></div></div>
      <Card><h3>Target progress</h3><div className="forecast-value text-value">{Math.min(999,achievement).toFixed(1)}%</div><div className="track"><div className="fill" style={{width:`${Math.min(100,achievement)}%`}}/></div><p><b>Required additional output:</b> {Math.round(gap).toLocaleString()} pcs</p><p><b>Required pace:</b> {Math.max(0,gap/(Math.max(.1,Number(hours)||0.1))).toFixed(0)} pcs/hr</p><p><b>Scenario status:</b> {gap>0?'Target not yet achieved':'Target reached'}</p></Card></div>
    <div className="grid three-col"><Card><p>Potential shortfall driver</p><h3>Line 04 slowdown</h3><p>Efficiency currently 75%, below factory average.</p></Card><Card><p>Material risk</p><h3>Thread T-08</h3><p>Low coverage may affect the next production cycle.</p></Card><Card><p>Suggested action</p><h3>Rebalance workload</h3><p>Review Line 04 staffing and maintenance status.</p></Card></div>
  </>
}
function Machines() {
  const [refresh,setRefresh] = useState(0)
  const [records,setRecords] = useState(machines)
  const [log,setLog] = useState([
    ['Sewing M-04','Vibration anomaly','—','Medium','Inspect belt and bearings'],
    ['Cutting C-02','Unplanned stoppage','42 min','High','Check motor and power supply'],
    ['Finishing F-07','Scheduled service','Due in 1 day','Medium','Complete preventive service']
  ])
  function resolve(name) {
    setRecords(items=>items.map(m=>m.name===name?{...m,status:'Running',temp:m.temp==='—'?'40°C':m.temp}:m))
    setLog(items=>items.filter(row=>row[0]!==name))
  }
  return <>
    <div className="welcome"><div><h2>Machine Intelligence</h2><p>Track downtime, monitor anomalies and surface maintenance alerts.</p></div><Pill tone="good">18 MACHINES MONITORED</Pill></div>
    <div className="grid kpis"><Kpi label="Machines running" value={`${records.filter(m=>m.status==='Running').length} / 18`} note="sample availability"/><Kpi label="Downtime today" value="2.4 hrs" note="sample telemetry" negative/><Kpi label="Anomalies detected" value={records.filter(m=>m.status==='Anomaly').length} note="Requires inspection"/><Kpi label="Maintenance due" value={log.length} note="Open action items"/></div>
    <Card><div className="card-head"><div><h3>Machine status</h3><p>Sample telemetry · refresh #{refresh}</p></div><button className="btn secondary" onClick={()=>setRefresh(v=>v+1)}>↻ Refresh readings</button></div><div className="grid machine-grid">{records.map(m=><div className="machine" key={m.name}><div className="machine-top"><span>{m.name}</span><Pill tone={m.status==='Running'?'good':m.status==='Stopped'?'danger':'warn'}>{m.status}</Pill></div><div className="machine-temp">{m.temp}</div><small>Temperature · Runtime {m.runtime}</small>{m.status!=='Running'&&<button className="btn secondary machine-action" onClick={()=>resolve(m.name)}>Mark inspected / resolved</button>}</div>)}</div></Card>
    <Card><h3>Downtime & maintenance log</h3>{log.length?<Table headers={['MACHINE','EVENT','DURATION','PRIORITY','RECOMMENDATION','ACTION']} rows={log.map(row=>[...row,<button className="btn secondary" onClick={()=>resolve(row[0])}>Resolve</button>])}/>:<p className="empty">All listed sample maintenance items are resolved.</p>}</Card>
  </>
}
function Quality() {
  const [filter,setFilter] = useState('')
  const qualityRows = [
    ['Skipped stitch','Line 02','74','0.94%','Needle and thread tension'],
    ['Open seam','Line 04','52','0.66%','Seam strength and operator method'],
    ['Fabric mark','Line 01','41','0.52%','Fabric handling and incoming roll'],
    ['Measurement','Line 03','29','0.37%','Pattern and cutting calibration'],
    ['Other','Multiple','24','0.31%','Review inspection notes']
  ].filter(row=>row.join(' ').toLowerCase().includes(filter.toLowerCase()))
  return <>
    <div className="welcome"><div><h2>Quality Intelligence</h2><p>Track defects, defect rates and suspicious quality patterns.</p></div><Pill>QUALITY MONITORING</Pill></div>
    <div className="grid kpis"><Kpi label="Inspected today" value="7,860" note="pieces inspected"/><Kpi label="Defect rate" value="2.8%" note="sample rate · review trend" negative/><Kpi label="Defects found" value="220" note="across all lines"/><Kpi label="Suspected issues" value="2" note="Patterns flagged for review"/></div>
    <div className="grid two-col"><Card><h3>Defect distribution</h3>{defectData.map(([n,v])=><div className="progress-row" key={n}><div className="progress-label"><span>{n}</span><b>{v}</b></div><div className="track"><div className="fill gold" style={{width:`${v/74*100}%`}}/></div></div>)}</Card><Card><h3>Quality watchlist</h3><Alert title="Stitching inconsistency · Line 02" body="Repeated stitch defects in recent samples; inspect tension settings."/><Pill tone="warn">SUSPECTED PATTERN</Pill><Alert title="Fabric mark increase · Batch F-19" body="Mark-related defects above normal sample baseline."/><Pill tone="warn">REVIEW REQUIRED</Pill></Card></div>
    <Card><div className="card-head"><div><h3>Defect records</h3><p>Search defect type, production line or recommended check.</p></div><input className="search" placeholder="Filter defect records…" value={filter} onChange={e=>setFilter(e.target.value)}/></div><Table headers={['DEFECT TYPE','LINE','COUNT','RATE','RECOMMENDED CHECK']} rows={qualityRows}/>{!qualityRows.length&&<p className="empty">No defect records match this filter.</p>}</Card>
  </>
}
function Inventory({stock,setStock}) {
  const [search,setSearch] = useState('')
  const [code,setCode] = useState('T-08')
  const [amount,setAmount] = useState('')
  const low = stock.filter(x=>x.qty<x.level).length
  const filtered = stock.filter(x=>(x.name+x.code).toLowerCase().includes(search.toLowerCase()))
  function receive(e){e.preventDefault();const n=Number(amount);if(!Number.isFinite(n)||n<=0)return alert('Enter a positive quantity.');if(!stock.some(x=>x.code===code))return alert('Select a valid material code.');setStock(s=>s.map(x=>x.code===code?{...x,qty:x.qty+Math.floor(n)}:x));setAmount('')}
  return <>
    <div className="welcome"><div><h2>Smart Inventory</h2><p>Monitor raw material stock, consumption and shortage risk.</p></div></div>
    <div className="grid kpis"><Kpi label="Tracked materials" value={stock.length} note="inventory items"/><Kpi label="Low-stock alerts" value={low} note="below reorder level" negative={low>0}/><Kpi label="Estimated consumption" value="1,240" note="units per day"/><Kpi label="Shortage risks" value="1" note="within 48 hours"/></div>
    <Card><div className="card-head"><div><h3>Material stock overview</h3><p>Receive stock and search the inventory list.</p></div><input className="search" placeholder="Search materials…" value={search} onChange={e=>setSearch(e.target.value)}/></div>
      <Table headers={['MATERIAL','CODE','AVAILABLE','REORDER LEVEL','DAILY USE','COVERAGE','STATUS']} rows={filtered.map(x=>[x.name,x.code,x.qty.toLocaleString(),x.level.toLocaleString(),x.use,`${(x.qty/x.use).toFixed(1)} days`,<Pill tone={x.qty<x.level?'warn':'good'}>{x.qty<x.level?'Low stock':'Healthy'}</Pill>])}/>
      {!filtered.length&&<p className="empty">No materials match your search.</p>}
    </Card>
    <Card><h3>Receive stock</h3><form className="receive-form" onSubmit={receive}><label>Material<select value={code} onChange={e=>setCode(e.target.value)}>{stock.map(x=><option key={x.code} value={x.code}>{x.name} ({x.code})</option>)}</select></label><label>Quantity received<input type="number" min="1" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="e.g. 250" required/></label><button className="btn">Update inventory</button></form></Card>
    <div className="grid two-col"><Card><h3>Shortage risk insight</h3><p>Cotton thread T-08 is projected to reach its reorder threshold in approximately 1.4 production days at the current consumption rate.</p><Pill tone="warn">ACTION RECOMMENDED</Pill></Card><Card><h3>Suggested action</h3><p>Confirm supplier lead time and schedule replenishment before the next production cycle.</p></Card></div>
  </>
}
function answerFor(q) {
  const s=q.toLowerCase()
  if(s.includes('line 04')||s.includes('underperform')) return 'Line 04 is currently at 75% efficiency, the lowest among the six monitored lines. Check machine downtime, staffing and WIP balance, then inspect machine condition before shifting work to another line. Validate this against live production records.'
  if(s.includes('forecast')||s.includes('shortfall')||s.includes('target')) return 'The illustrative end-of-day forecast is 8,910 pieces, about 99% of the 9,000-piece target. The estimated gap is 90 pieces. Current pace is 934 pcs/hour versus an estimated 1,020 pcs/hour required. Review Line 04 constraints.'
  if(s.includes('material')||s.includes('stock')||s.includes('inventory')) return 'Cotton thread T-08 is the main stock risk: 140 units remain against a reorder level of 180, with estimated coverage of 1.4 days. Confirm supplier lead time and arrange replenishment. Other listed materials are currently above their reorder levels.'
  if(s.includes('quality')||s.includes('defect')) return 'The sample defect rate is 2.8%, with 220 defects from 7,860 inspected pieces. The largest category is skipped stitch (74), followed by open seam (52). Two patterns are flagged for review: stitching inconsistency on Line 02 and increased fabric marks in Batch F-19.'
  if(s.includes('machine')||s.includes('downtime')||s.includes('maintenance')) return 'The sample panel shows 15 of 18 machines running, 2.4 hours of downtime today and two anomalies. Sewing M-04 has a high temperature reading (68°C); Cutting C-02 is shown as stopped. Inspect M-04 belt/bearings and investigate C-02 stoppage cause.'
  return 'I can help with production output and shifts, target forecasting, machine downtime and anomalies, quality defects, or material stock risk. Try asking: “Why is Line 04 underperforming?”, “What is our production forecast?”, or “Which materials are at risk?”'
}
function Copilot() {
  const [messages,setMessages] = useState([{role:'assistant',text:'Hello! I’m OPERON Copilot. I can help explain production performance, forecast shortfalls, machine alerts, quality patterns and inventory risks. What would you like to know?'}])
  const [question,setQuestion] = useState('')
  function send(value=question){const q=value.trim();if(!q)return;setMessages(m=>[...m,{role:'user',text:q},{role:'assistant',text:answerFor(q)}]);setQuestion('')}
  return <div className="copilot-layout"><Card className="chat-card"><div className="card-head"><div><h3>Factory data assistant</h3><p>Demo responses based on sample factory data.</p></div><button className="btn secondary" onClick={()=>setMessages([])}>Clear chat</button></div><div className="chat-log">{messages.map((m,i)=><div className={`bubble ${m.role}`} key={i}>{m.text}</div>)}</div><form className="chat-compose" onSubmit={e=>{e.preventDefault();send()}}><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about your factory data…"/><button className="btn">Send ↗</button></form><div className="suggestions">{['Why is Line 04 underperforming?','What is our production forecast?','Which materials are at risk?','Summarize quality issues'].map(x=><button key={x} onClick={()=>send(x)}>{x}</button>)}</div></Card><Card><h3>What I can help with</h3><Alert title="Production" body="Output, targets, WIP and shifts"/><Alert title="Forecasting" body="Expected output and shortfalls"/><Alert title="Machines" body="Downtime and maintenance risks"/><Alert title="Quality & inventory" body="Defect patterns and stock coverage"/><p className="footnote">This prototype uses rule-based demo responses, not a connected LLM or live factory database.</p></Card></div>
}


function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  function submit(e) {
    e.preventDefault()
    if (!email.trim() || !password.trim() || (mode === 'signup' && !name.trim())) {
      setError('Please complete all required fields.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    onLogin({
      name: mode === 'signup' ? name.trim() : (email.split('@')[0] || 'Factory Admin'),
      email: email.trim(),
      company: company.trim() || 'My Factory',
      role: 'Administrator',
      plan: 'Starter',
      joined: new Date().toISOString(),
    })
  }
  return <div className="auth-screen">
    <div className="auth-brand"><img src="/assets/operon-logo.jpg" alt="OPERON logo"/><div><b>OPERON</b><small>FACTORY INTELLIGENCE</small></div></div>
    <div className="auth-panel">
      <div className="eyebrow">FACTORY OPERATIONS PLATFORM</div>
      <h1>{mode === 'login' ? 'Welcome back' : 'Create your workspace'}</h1>
      <p>{mode === 'login' ? 'Sign in to access your factory intelligence dashboard.' : 'Start managing your factory operations with OPERON.'}</p>
      <form onSubmit={submit} className="auth-form">
        {mode === 'signup' && <label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/></label>}
        <label>Work email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" required/></label>
        {mode === 'signup' && <label>Factory / company name<input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company Ltd."/></label>}
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" minLength="6" required/></label>
        {error && <p className="form-error">{error}</p>}
        <button className="btn auth-submit" type="submit">{mode === 'login' ? 'Sign in to OPERON' : 'Create account'} ↗</button>
      </form>
      <div className="auth-switch">{mode === 'login' ? "Don't have an account?" : 'Already have an account?'} <button onClick={()=>{setMode(mode==='login'?'signup':'login');setError('')}}>{mode === 'login' ? 'Create account' : 'Sign in'}</button></div>
      <div className="auth-note">Demo authentication · Account details are stored locally in this browser. Connect a secure backend before production use.</div>
    </div>
    <div className="auth-side"><div className="auth-side-inner"><span>INTELLIGENCE FOR EVERY SHIFT</span><h2>A clearer view of every garment line.</h2><p>Built for Bangladesh’s garment manufacturing workflows: track production, machine health, quality signals and material readiness in one workspace.</p><div className="auth-side-stats"><div><b>06</b><small>Intelligence modules</small></div><div><b>RMG</b><small>Industry focus</small></div><div><b>1</b><small>Connected workspace</small></div></div></div></div>
  </div>
}

function Profile({ user, setUser, onLogout }) {
  const [name,setName] = useState(user.name || '')
  const [email,setEmail] = useState(user.email || '')
  const [company,setCompany] = useState(user.company || '')
  const [role,setRole] = useState(user.role || 'Administrator')
  const [saved,setSaved] = useState(false)
  function save(e){e.preventDefault();const updated={...user,name,email,company,role};setUser(updated);localStorage.setItem('operon-user',JSON.stringify(updated));setSaved(true)}
  return <>
    <div className="welcome"><div><h2>My Profile</h2><p>Manage your personal details and factory workspace information.</p></div><Pill tone="good">ACCOUNT ACTIVE</Pill></div>
    <div className="profile-layout">
      <Card className="profile-summary"><div className="profile-avatar">{(user.name||'OP').split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}</div><h3>{user.name}</h3><p>{user.role || 'Administrator'}</p><div className="profile-divider"/><div className="profile-detail"><small>WORKSPACE</small><b>{user.company || 'My Factory'}</b></div><div className="profile-detail"><small>SUBSCRIPTION</small><b>{user.plan || 'Starter'} plan</b></div><button className="btn secondary logout-btn" onClick={onLogout}>Sign out</button></Card>
      <Card><h3>Personal information</h3><p>Update the details associated with your OPERON account.</p><form className="profile-form" onSubmit={save}><label>Full name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Work email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Factory / company<input value={company} onChange={e=>setCompany(e.target.value)} required/></label><label>Role / designation<input value={role} onChange={e=>setRole(e.target.value)}/></label><div className="profile-actions"><button className="btn">Save changes</button>{saved&&<span className="save-confirm">✓ Profile saved</span>}</div></form></Card>
    </div>
  </>
}

function Settings({ dark, toggleTheme, compact, setCompact, notifications, setNotifications, user, setUser }) {
  const [plan,setPlan] = useState(user.plan || 'Starter')
  const [saved,setSaved] = useState(false)
  function choosePlan(value){setPlan(value);const updated={...user,plan:value};setUser(updated);localStorage.setItem('operon-user',JSON.stringify(updated));setSaved(true)}
  return <>
    <div className="welcome"><div><h2>Settings</h2><p>Configure your OPERON workspace, preferences and subscription.</p></div><Pill>WORKSPACE SETTINGS</Pill></div>
    <div className="settings-grid">
      <Card><h3>Appearance</h3><p>Personalize how OPERON looks on this device.</p><div className="setting-row"><div><b>Dark mode</b><small>Use the dark colour theme across the dashboard.</small></div><button className={`toggle ${dark?'on':''}`} onClick={toggleTheme} aria-label="Toggle dark mode"><span/></button></div><div className="setting-row"><div><b>Compact dashboard</b><small>Reduce spacing between dashboard cards.</small></div><button className={`toggle ${compact?'on':''}`} onClick={()=>{setCompact(v=>{localStorage.setItem('operon-compact',String(!v));return !v})}} aria-label="Toggle compact dashboard"><span/></button></div></Card>
      <Card><h3>Notifications</h3><p>Choose which operational alerts you want to receive.</p>{[['Production alerts','Target shortfalls and output changes'],['Machine alerts','Downtime and maintenance warnings'],['Quality alerts','Defect spikes and suspected patterns'],['Inventory alerts','Low stock and material shortage risks']].map(([title,desc])=><div className="setting-row" key={title}><div><b>{title}</b><small>{desc}</small></div><button className={`toggle ${notifications[title]!==false?'on':''}`} onClick={()=>setNotifications(v=>({...v,[title]:v[title]===false}))} aria-label={`Toggle ${title}`}><span/></button></div>)}</Card>
    </div>
    <Card><div className="card-head"><div><h3>Subscription & billing</h3><p>Choose the plan that fits your factory operations. Plan selection here is a frontend demo; no payment is processed.</p></div><Pill tone="good">CURRENT: {plan.toUpperCase()}</Pill></div>
      <div className="plans-grid">
        {[{name:'Starter',price:'৳2,500',desc:'For small production teams',features:['Production overview','Basic inventory tracking','Daily operational dashboard']},{name:'Professional',price:'৳7,500',desc:'For growing factories',features:['Everything in Starter','AI production forecasting','Machine and quality intelligence','OPERON AI Copilot']},{name:'Enterprise',price:'Custom',desc:'For multi-line and multi-site operations',features:['Everything in Professional','Multiple factory workspaces','Advanced roles and access','Dedicated onboarding']}].map(p=><div className={`plan-card ${plan===p.name?'selected':''}`} key={p.name}><div className="plan-top"><b>{p.name}</b>{plan===p.name&&<Pill tone="good">CURRENT PLAN</Pill>}</div><div className="plan-price">{p.price}<small>{p.price==='Custom'?'':' / month'}</small></div><p>{p.desc}</p><ul>{p.features.map(f=><li key={f}>✓ {f}</li>)}</ul><button className={plan===p.name?'btn secondary':'btn'} onClick={()=>choosePlan(p.name)}>{plan===p.name?'Selected':p.name==='Enterprise'?'Select Enterprise':'Choose plan'}</button></div>)}
      </div>{saved&&<p className="save-confirm">✓ Demo subscription preference saved to this browser.</p>}
    </Card>
    <Card><h3>Workspace information</h3><div className="workspace-info"><div><small>WORKSPACE</small><b>{user.company || 'My Factory'}</b></div><div><small>ACCOUNT EMAIL</small><b>{user.email}</b></div><div><small>ACCOUNT TYPE</small><b>Factory administrator</b></div></div></Card>
  </>
}

const pageTitles = Object.fromEntries(navItems.map(([id,,label])=>[id,id==='overview'?'Factory overview':label]))
export default function App() {
  const [page, setPage] = useState('overview')
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('operon-user') || 'null') } catch { return null }
  })
  const [dark, setDark] = useState(() => localStorage.getItem('operon-theme') === 'dark')
  const [compact, setCompact] = useState(() => localStorage.getItem('operon-compact') === 'true')
  const [notifications, setNotifications] = useState(() => {
    try { return JSON.parse(localStorage.getItem('operon-notifications') || '{}') } catch { return {} }
  })
  const [stock, setStockState] = useState(() => {
    try { return JSON.parse(localStorage.getItem('operon-stock') || 'null') || initialStock } catch { return initialStock }
  })
  function setStock(update) {
    setStockState(current => {
      const next = typeof update === 'function' ? update(current) : update
      localStorage.setItem('operon-stock', JSON.stringify(next))
      return next
    })
  }
  const date = useMemo(() => new Intl.DateTimeFormat(undefined, { weekday:'short', month:'short', day:'numeric', year:'numeric' }).format(new Date()), [])
  function toggleTheme() {
    setDark(v => {
      localStorage.setItem('operon-theme', !v ? 'dark' : 'light')
      return !v
    })
  }
  function updateNotifications(next) {
    setNotifications(next)
    localStorage.setItem('operon-notifications', JSON.stringify(next))
  }
  function login(account) {
    localStorage.setItem('operon-user', JSON.stringify(account))
    setUser(account)
    setPage('overview')
  }
  function logout() {
    localStorage.removeItem('operon-user')
    setUser(null)
    setPage('overview')
  }
  if (!user) return <LoginPage onLogin={login}/>
  return <div className={`app ${dark?'dark':''} ${compact?'compact':''}`}>
    <aside className="sidebar">
      <div className="brand"><img src="/assets/operon-logo.jpg" alt="OPERON logo"/><div><b>OPERON</b><small>FACTORY INTELLIGENCE</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      <nav className="nav">{navItems.map(([id,icon,label])=><button key={id} className={page===id?'active':''} onClick={()=>setPage(id)}><span>{icon}</span>{label}</button>)}</nav>
      <div className="side-bottom"><span className="live-dot"/>Factory data stream active<br/><small>{user.company || 'My Factory'} · {user.plan || 'Starter'} plan</small><button className="side-profile" onClick={()=>setPage('profile')}>Signed in as {user.name} ↗</button></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">OPERATIONS CONTROL CENTER</div><h1>{pageTitles[page]}</h1></div><div className="top-actions"><span className="date-chip">{date}</span><button className="theme-btn" onClick={toggleTheme} title="Toggle theme">{dark?'☀':'☾'}</button><button className="avatar avatar-button" onClick={()=>setPage('profile')} title="Open profile">{(user.name||'OP').split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}</button></div></header>
      <div className="page-content">
        {page==='overview'&&<Overview/>}
        {page==='production'&&<Production/>}
        {page==='forecast'&&<Forecast/>}
        {page==='machines'&&<Machines/>}
        {page==='quality'&&<Quality/>}
        {page==='inventory'&&<Inventory stock={stock} setStock={setStock}/>}
        {page==='copilot'&&<Copilot/>}
        {page==='profile'&&<Profile user={user} setUser={setUser} onLogout={logout}/>}
        {page==='settings'&&<Settings dark={dark} toggleTheme={toggleTheme} compact={compact} setCompact={setCompact} notifications={notifications} setNotifications={updateNotifications} user={user} setUser={setUser}/>}
        <p className="footnote">Illustrative demo data. Connect factory systems, historical records and sensors for live operational intelligence.</p>
      </div>
    </main>
  </div>
}
