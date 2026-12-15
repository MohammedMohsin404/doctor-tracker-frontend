'use client';
import {useCallback,useEffect,useState} from 'react';
import Shell from '@/components/Shell';import {Pagination,States,Modal} from '@/components/ui';import {api,qs} from '@/lib/api';
const CONDITIONS=['Hypertension','Diabetes','Asthma','Migraine','Back Pain','Fever','Skin Allergy','Heart Disease','Arthritis','Thyroid Disorder'];
export default function Patients(){
  const[items,setItems]=useState([]),[meta,setMeta]=useState({page:1,totalPages:1,total:0});
  const[f,setF]=useState({search:'',condition:'',from:'',to:'',page:1,limit:10});
  const[loading,setLoading]=useState(true),[error,setError]=useState(''),[editing,setEditing]=useState(null);
  const load=useCallback(()=>{setLoading(true);api('/api/patients'+qs(f)).then(d=>{setItems(d.items);setMeta(d)}).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[f]);
  useEffect(()=>{const t=setTimeout(load,300);return()=>clearTimeout(t)},[load]);
  async function save(e){e.preventDefault();try{await api(`/api/patients/${editing._id}`,{method:'PUT',body:JSON.stringify(editing)});setEditing(null);load()}catch(err){alert(err.message)}}
  async function del(p){if(confirm(`Delete patient ${p.name}?`)){await api(`/api/patients/${p._id}`,{method:'DELETE'});load()}}
  const set=(k,v)=>setF(s=>({...s,[k]:v,page:k==='page'?v:1}));
  return <Shell><h1 className="text-2xl font-bold mb-5">Patients <span className="text-slate-400 text-base">({meta.total})</span></h1>
    <div className="card mb-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <input className="input" placeholder="Search name, condition, phone…" value={f.search} onChange={e=>set('search',e.target.value)}/>
      <select className="input" value={f.condition} onChange={e=>set('condition',e.target.value)}><option value="">All conditions</option>{CONDITIONS.map(c=><option key={c}>{c}</option>)}</select>
      <label className="text-xs text-slate-500">From<input type="date" className="input" value={f.from} onChange={e=>set('from',e.target.value)}/></label>
      <label className="text-xs text-slate-500">To<input type="date" className="input" value={f.to} onChange={e=>set('to',e.target.value)}/></label></div>
    <div className="card overflow-x-auto"><States loading={loading} error={error} empty={!loading&&!items.length}/>
    {!!items.length&&<table className="w-full min-w-[700px]"><thead><tr><th>Name</th><th>Age</th><th>Condition</th><th>Doctor</th><th>Added</th><th></th></tr></thead>
    <tbody>{items.map(p=><tr key={p._id}><td className="font-medium">{p.name}</td><td>{p.age??'—'}</td><td>{p.condition}</td>
      <td>{p.doctor?.name}<span className="text-slate-400"> · {p.doctor?.specialization}</span></td><td>{new Date(p.createdAt).toLocaleDateString()}</td>
      <td className="whitespace-nowrap"><button className="text-blue-600 mr-3" onClick={()=>setEditing({...p,doctor:p.doctor?._id})}>Edit</button>
      <button className="text-red-600" onClick={()=>del(p)}>Delete</button></td></tr>)}</tbody></table>}
    <Pagination page={meta.page} totalPages={meta.totalPages} onPage={p=>set('page',p)}/></div>
    {editing&&<Modal title="Edit Patient" onClose={()=>setEditing(null)}><form onSubmit={save} className="space-y-3">
      <label className="block text-sm">Name<input required className="input mt-1" value={editing.name} onChange={e=>setEditing({...editing,name:e.target.value})}/></label>
      <div className="grid grid-cols-2 gap-3"><label className="text-sm">Age<input type="number" className="input mt-1" value={editing.age||''} onChange={e=>setEditing({...editing,age:Number(e.target.value)})}/></label>
      <label className="text-sm">Gender<select className="input mt-1" value={editing.gender||'Male'} onChange={e=>setEditing({...editing,gender:e.target.value})}><option>Male</option><option>Female</option><option>Other</option></select></label></div>
      <label className="block text-sm">Phone<input className="input mt-1" value={editing.phone||''} onChange={e=>setEditing({...editing,phone:e.target.value})}/></label>
      <label className="block text-sm">Condition<input required className="input mt-1" value={editing.condition} onChange={e=>setEditing({...editing,condition:e.target.value})}/></label>
      <button className="btn w-full">Save changes</button></form></Modal>}
  </Shell>;
}
