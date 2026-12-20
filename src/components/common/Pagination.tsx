export function Pagination({page,onPage,total,size,showSingle=false}:{page:number;onPage:(page:number)=>void;total:number;size:number;showSingle?:boolean}) {
  const pages = Math.ceil(total / size);
  if (!total) return null;
  const shown = [...new Set([1,page-1,page,page+1,pages])].filter(value => value >= 1 && value <= pages).sort((a,b) => a-b);
  return <nav className="pagination-bar" aria-label="Paginación">
    <span>Mostrando {(page-1)*size+1}–{Math.min(page*size,total)} de {total}</span>
    {(showSingle || pages > 1) && <div className="page-buttons">
      <button disabled={page === 1} onClick={() => onPage(page-1)}>Anterior</button>
      {shown.map((value,index) => <span key={value}>{index > 0 && value - shown[index-1] > 1 && <span>… </span>}<button aria-current={value === page ? 'page' : undefined} onClick={() => onPage(value)}>{value}</button></span>)}
      <button disabled={page === pages} onClick={() => onPage(page+1)}>Siguiente</button>
    </div>}
  </nav>;
}

