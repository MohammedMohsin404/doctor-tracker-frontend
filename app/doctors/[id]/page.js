'use client';
import {useCallback,useEffect,useState} from 'react';import Link from 'next/link';import {useParams} from 'next/navigation';
import Shell from '@/components/Shell';import {Pagination,States,Modal} from '@/components/ui';import {api,qs} from '@/lib/api';
export default function DoctorPatients(){
  const{id}=useParams();
  const[doctor,setDoctor]=useState(null),[items,setItems]=useState([]),[meta,setMeta]=useState({page:1,totalPages:1,total:0});
  const[f,setF]=useState({search:'',condition:'',page:1,limit:10}),[loading,setLoading]=useState(true),[error,setError]=useState(''),[show,setShow]=useState(false);
  const[form,setForm]=useState({name:'',age:'',gender:'Male',phone:'',condition:''});
  const load=useCallback(()=>{setLoading(true);api(`/api/doctors/${id}/patients`+qs(f)).then(d=>{setDoctor(d.doctor);setItems(d.items);setMeta(d)}).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[id,f]);
  useEffect(load,[load]);
  async function create(e){e.preventDefault();try{await api(`/api/doctors/${id}/patients`,{method:'POST',body:JSON.stringify({...form,age:Number(form.age)||undefined})});setShow(false);load()}catch(err){alert(err.message)}}
  async function del(p){if(confirm(`Delete patient ${p.name}?`)){await api(`/api/patients/${p._id}`,{method:'DELETE'});load()}}
  const set=(k,v)=>setF(s=>({...s,[k]:v,page:k==='page'?v:1}));
  return <Shell><Link href="/doctors" className="text-blue-600 text-sm">← All doctors</Link>
    <div className="flex flex-wrap justify-between gap-3 my-4"><div><h1 className="text-2xl font-bold">{doctor?.name||'Doctor'}</h1>
    <p className="text-slate-500 text-sm">{doctor?.specialization} · {doctor?.hospital} · {meta.total} patients</p></div>
    <button className="btn" onClick={()=>setShow(true)}>+ Add Patient</button></div>
    <div className="card mb-4 grid sm:grid-cols-2 gap-3">
      <input className="input" placeholder="Search patients…" value={f.search} onChange={e=>set('search',e.target.value)}/>
      <input className="input" placeholder="Filter by condition (exact)" value={f.condition} onChange={e=>set('condition',e.target.value)}/></div>
    <div className="card overflow-x-auto"><States loading={loading} error={error} empty={!loading&&!items.length}/>
    {!!items.length&&<table className="w-full min-w-[560px]"><thead><tr><th>Name</th><th>Age</th><th>Gender</th><th>Condition</th><th>Added</th><th></th></tr></thead>
    <tbody>{items.map(p=><tr key={p._id}><td className="font-medium">{p.name}</td><td>{p.age??'—'}</td><td>{p.gender||'—'}</td><td>{p.condition}</td>
      <td>{new Date(p.createdAt).toLocaleDateString()}</td><td><button className="text-red-600" onClick={()=>del(p)}>Delete</button></td></tr>)}</tbody></table>}
    <Pagination page={meta.page} totalPages={meta.totalPages} onPage={p=>set('page',p)}/></div>
    {show&&<Modal title="Add Patient" onClose={()=>setShow(false)}><form onSubmit={create} className="space-y-3">
      <label className="block text-sm">Name<input required className="input mt-1" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
      <div className="grid grid-cols-2 gap-3"><label className="text-sm">Age<input type="number" min="0" max="130" className="input mt-1" value={form.age} onChange={e=>setForm({...form,age:e.target.value})}/></label>
      <label className="text-sm">Gender<select className="input mt-1" value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})}><option>Male</option><option>Female</option><option>Other</option></select></label></div>
      <label className="block text-sm">Phone<input className="input mt-1" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>
      <label className="block text-sm">Condition<input required className="input mt-1" value={form.condition} onChange={e=>setForm({...form,condition:e.target.value})}/></label>
      <button className="btn w-full">Add patient</button></form></Modal>}
  </Shell>;
}
