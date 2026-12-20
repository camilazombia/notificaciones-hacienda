import type { Notice, Event, Action } from '../types';
import { today } from '../utils/notifications';
export const actor = 'Laura Gómez';
export function blank(): Notice {
  return { id: crypto.randomUUID(), group:'Tributarias', type:'', title:'', year:'', month:'', description:'', recipients:[], files:[], rule:'', url:'', start:'', end:'', status:'Borrador' };
}
export function seed() {
  const sample = {id:'sample', name:'notificacion-demo.pdf', size:638, sample:true};
  const notices: Notice[] = [
    ...Array.from({length: 10}, (_, index): Notice => ({
      ...blank(), id:'tributaria-' + index, title: index === 0 ? 'Aviso de obligaciones tributarias' : 'Aviso de obligaciones tributarias · lote ' + (index + 1),
      type:'Aviso', year: index < 5 ? '2025' : '2024', start:'2025-03-12', status:'Publicada',
      recipients:['900000001', 'AAA0001TEST', 'ABC123'], files:index === 1 ? [sample, {...sample,id:'anexo',name:'anexo-demo.pdf'}] : [sample],
    })),
    {...blank(),id:'edicto',type:'Edicto',title:'Edicto de obligaciones tributarias',year:'2025',start:'2025-05-09',status:'Publicada',recipients:['900000001'],files:[sample]},
    {...blank(),id:'facturacion',group:'De cobro',type:'Facturación - Resolución de facturación',title:'Resolución de facturación',year:'2026',recipients:['BGT456'],files:[sample]},
    {...blank(),id:'cobro',group:'De cobro',type:'Edicto',title:'Edicto de cobro coactivo',year:'2026',start:'2026-01-10',status:'Publicada',recipients:['900000001'],files:[sample]},
    ...([
      ['Tributarias','Edicto','AAA0012ABCD','2026-04-06','2025'],
      ['Tributarias','Facturación - Edicto emplazatorio','AAA0012ABCD','2026-02-16','2026'],
      ['Tributarias','Facturación - Resolución de facturación','AAA0012ABCD','2026-06-15','2026'],
      ['De cobro','Aviso','BGT456','2026-05-18','2025'],
      ['De cobro','Edicto','800123456','2026-02-09','2024'],
      ['De cobro','Remates','52345678','2026-05-14','2025']
    ] as const).map(([group,type,recipient,start,year],i):Notice=>({
      ...blank(),id:'consulta-demo-'+i,group,type,title:type+' de demostración',year,start,status:'Publicada',
      recipients:[recipient],files:type==='Edicto'?['Edicto_impuesto_vehiculos.pdf','Anexo_vehiculos_2018.pdf','Constancia_publicacion.pdf'].map((name,id)=>({...sample,name,id:'demo-'+id})):[sample]
    })),
    {...blank(),id:'historica',group:'De cobro',type:'Aviso',title:'Aviso histórico de cobro',year:'2020',start:'2020-05-14',end:'2020-06-14',status:'Despublicada',recipients:['900000002'],files:[sample]},
  ];
  for (const notice of notices) {
    notice.month = new Intl.DateTimeFormat("es-CO",{month:"long",timeZone:"UTC"}).format(new Date(notice.start || today()));
  }
  const actions: Action[] = ['Publicación','Modificación','Modificación','Modificación','Modificación','Creación','Despublicación'];
  const details = ['Estado: Borrador → Publicada', 'Identificaciones: 1 → 3', 'Normatividad actualizada', 'Fecha de publicación actualizada', 'Documentos: 0 → 1', 'Tipo: Edicto · Vigencia: 2026', 'Estado: Publicada → Despublicada'];
  const events: Event[] = actions.map((action, index) => {
    const time = new Date(today() + 'T10:15:00-05:00');
    time.setUTCDate(time.getUTCDate() - (index < 5 ? 0 : index - 4));
    time.setUTCMinutes(time.getUTCMinutes() - index);
    const record = notices.find(item => item.id === (index === 6 ? 'historica' : 'cobro'))!;
    return {id:'evento-' + index, action, user:['Marta Rodríguez','Marta Rodríguez','Marta Rodríguez','Juan Pérez','Marta Rodríguez','Luis Gómez','Sistema'][index], title:record.title, recipients:record.recipients, detail:details[index], time:time.toISOString()};
  });
  return { notices, events };
}


