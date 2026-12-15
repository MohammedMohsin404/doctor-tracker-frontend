'use client';
import {useEffect,useState} from 'react';import Shell from '@/components/Shell';import {States} from '@/components/ui';import {api} from '@/lib/api';
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,LineChart,Line,CartesianGrid,PieChart,Pie,Cell} from 'recharts';
const COLORS=['#2563eb','#16a34a','#f59e0b','#dc2626','#7c3aed','#0891b2','#db2777','#65a30d'];
export default function Dashboard(){
  const[data,setData]=useState(null),[error,setError]=useState('');
  useEffect(()=>{api('/api/dashboard').then(setData).catch(e=>setError(e.message))},[]);
  return <Shell><h1 className="text-2xl font-bold mb-6">Dashboard</h1>
    <States loading={!data&&!error} error={error}/>
    {data&&<><div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {[['Total Doctors',data.totalDoctors],['Total Patients',data.totalPatients],['Doctors (30d)',data.last30Days.doctors],['Patients (30d)',data.last30Days.patients]].map(([l,v])=>(
        <div key={l} className="card"><p className="text-slate-500 text-sm">{l}</p><p className="text-3xl font-bold mt-1">{v}</p></div>))}
    </div>
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="card"><h2 className="font-semibold mb-3">Patients per Doctor</h2>
        <ResponsiveContainer width="100%" height={300}><BarChart data={data.patientsPerDoctor.slice(0,10)}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name" tick={{fontSize:10}} interval={0} angle={-25} textAnchor="end" height={70}/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="patients" fill="#2563eb" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
      <div className="card"><h2 className="font-semibold mb-3">Patients Added (30 days)</h2>
        <ResponsiveContainer width="100%" height={300}><LineChart data={data.trend}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="date" tick={{fontSize:10}}/><YAxis allowDecimals={false}/><Tooltip/><Line type="monotone" dataKey="patients" stroke="#16a34a" strokeWidth={2}/></LineChart></ResponsiveContainer></div>
      <div className="card"><h2 className="font-semibold mb-3">Patients by Condition</h2>
        <ResponsiveContainer width="100%" height={300}><PieChart><Pie data={data.byCondition} dataKey="count" nameKey="condition" outerRadius={100} label>{data.byCondition.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div>
    </div></>}
  </Shell>;
}
