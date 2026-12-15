'use client';
import {useCallback,useEffect,useState} from 'react';import Link from 'next/link';
import Shell from '@/components/Shell';import {Pagination,States,Modal} from '@/components/ui';import {api,qs} from '@/lib/api';
const SPECS=['Cardiology','Neurology','Pediatrics','Orthopedics','Dermatology','General Medicine','Gynecology','Ophthalmology'];
export default function Doctors(){
  const[items,setItems]=useState([]),[meta,setMeta]=useState({page:1,totalPages:1,total:0});
  const[f,setF]=useState({search:'',specialization:'',from:'',to:'',page:1,limit:10});
  const[loading,setLoading]=useState(true),[error,setError]=useState(''),[show,setShow]=useState(false);
  const[form,setForm]=useState({name:'',specialization:'Cardiology',hospital:'',phone:'',email:''});
  const load=useCallback(()=>{setLoading(true);api('/api/doctors'+qs(f)).then(d=>{setItems(d.items);setMeta(d)}).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[f]);
  useEffect(()=>{const t=setTimeout(load,300);return()=>clearTimeout(t)},[load]);
  async function create(e){e.preventDefault();try{await api('/api/doctors',{method:'POST',body:JSON.stringify(form)});setShow(false);setForm({name:'',specialization:'Cardiology',hospital:'',phone:'',email:''});load()}catch(err){alert(err.message)}}
  const set=(k,v)=>setF(s=>({...s,[k]:v,page:k==='page'?v:1}));
  return <Shell>
    <div className="flex flex-wrap justify-between gap-3 mb-5"><h1 className="text-2xl font-bold">Doctors <span className="text-slate-400 text-base">({meta.total})</span></h1>
    <button className="btn" onClick={()=>setShow(true)}>+ Add Doctor</button></div>
    <div className="card mb-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <input className="input" placeholder="Search name, hospital, email…" value={f.search} onChange={e=>set('search',e.target.value)}/>
      <select className="input" value={f.specialization} onChange={e=>set('specialization',e.target.value)}><option value="">All specializations</option>{SPECS.map(s=><option key={s}>{s}</option>)}</select>
      <label className="text-xs text-slate-500">From<input type="date" className="input" value={f.from} onChange={e=>set('from',e.target.value)}/></label>
      <label className="text-xs text-slate-500">To<input type="date" className="input" value={f.to} onChange={e=>set('to',e.target.value)}/></label>
    </div>
    <div className="card overflow-x-auto"><States loading={loading} error={error} empty={!loading&&!items.length}/>
    {!!items.length&&<table className="w-full min-w-[640px]"><thead><tr><th>Name</th><th>Specialization</th><th>Hospital</th><th>Contact</th><th>Patients</th><th></th></tr></thead>
    <tbody>{items.map(d=><tr key={d._id}><td className="font-medium">{d.name}</td><td>{d.specialization}</td><td>{d.hospital}</td>
      <td className="text-slate-500">{d.email}<br/>{d.phone}</td><td>{d.patientCount}</td>
      <td><Link className="text-blue-600 font-medium" href={`/doctors/${d._id}`}>View patients →</Link></td></tr>)}</tbody></table>}
    <Pagination page={meta.page} totalPages={meta.totalPages} onPage={p=>set('page',p)}/></div>
    {show&&<Modal title="Add Doctor" onClose={()=>setShow(false)}><form onSubmit={create} className="space-y-3">
      {['name','hospital','phone','email'].map(k=><label key={k} className="block text-sm capitalize">{k}<input required type={k==='email'?'email':'text'} className="input mt-1" value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/></label>)}
      <label className="block text-sm">Specialization<select className="input mt-1" value={form.specialization} onChange={e=>setForm({...form,specialization:e.target.value})}>{SPECS.map(s=><option key={s}>{s}</option>)}</select></label>
      <button className="btn w-full">Create doctor</button></form></Modal>}
  </Shell>;
}
