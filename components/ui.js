export function Pagination({page,totalPages,onPage}){
  return <div className="flex items-center gap-3 mt-4 text-sm">
    <button className="btn-ghost" disabled={page<=1} onClick={()=>onPage(page-1)}>Previous</button>
    <span>Page {page} of {totalPages}</span>
    <button className="btn-ghost" disabled={page>=totalPages} onClick={()=>onPage(page+1)}>Next</button></div>;
}
export function States({loading,error,empty}){
  if(loading)return <p className="text-slate-500 py-8">Loading…</p>;
  if(error)return <p className="text-red-600 bg-red-50 border border-red-200 rounded-lg p-3 my-4">{error}</p>;
  if(empty)return <p className="text-slate-500 py-8">No records found. Try adjusting search or filters.</p>;
  return null;
}
export function Modal({title,onClose,children}){
  return <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-auto">
      <div className="flex justify-between items-center mb-4"><h2 className="font-bold text-lg">{title}</h2>
      <button onClick={onClose} aria-label="Close">✕</button></div>{children}</div></div>;
}
