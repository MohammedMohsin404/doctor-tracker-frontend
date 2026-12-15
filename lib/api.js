const API=process.env.NEXT_PUBLIC_API_URL||'http://localhost:5000';
export async function api(path,options={}){
  const token=typeof window!=='undefined'?localStorage.getItem('dt_token'):null;
  const res=await fetch(`${API}${path}`,{...options,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{}),...options.headers}});
  const data=await res.json().catch(()=>({}));
  if(res.status===401&&typeof window!=='undefined'&&location.pathname!=='/login'){localStorage.removeItem('dt_token');location.href='/login';}
  if(!res.ok)throw new Error(data.message||'Request failed');
  return data;
}
export const qs=o=>{const p=new URLSearchParams();Object.entries(o).forEach(([k,v])=>{if(v!==''&&v!=null)p.set(k,v)});return p.toString()?`?${p}`:''};
