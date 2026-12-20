// Fechas civiles de Bogotá. UTC permite avanzar días sin depender de la zona del equipo.
const day = 86400000;
function holidays(year:number) {
  const dates = new Set<number>();
  const monday = (time:number) => time + (8-new Date(time).getUTCDay())%7*day;
  for (const [month,d] of [[1,1],[5,1],[7,20],[8,7],[12,8],[12,25]])
    dates.add(Date.UTC(year,month-1,d));
  for (const [month,d] of [[1,6],[3,19],[6,29],[8,15],[10,12],[11,1],[11,11]])
    dates.add(monday(Date.UTC(year,month-1,d)));

  // Domingo de Pascua según el algoritmo gregoriano de Meeus.
  const a=year%19, b=Math.floor(year/100), c=year%100;
  const h=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30;
  const l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7;
  const n=h+l-7*Math.floor((a+11*h+22*l)/451)+114;
  const easter=Date.UTC(year,Math.floor(n/31)-1,n%31+1);
  for (const offset of [-3,-2,43,64,71]) dates.add(easter+day*offset);
  return dates;
}

export function edictEnd(start:string) {
  if (!start) return '';
  let time=Date.parse(start.slice(0,10)+'T00:00:00Z');
  if (!Number.isFinite(time)) return '';
  const year=new Date(time).getUTCFullYear();
  const excluded=new Set([...holidays(year),...holidays(year+1)]);
  for(let left=10;left>0;) {
    time+=day;
    const weekday=new Date(time).getUTCDay();
    if (weekday!==0 && weekday!==6 && !excluded.has(time)) left--;
  }
  return new Date(time).toISOString().slice(0,10);
}

const clock = new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Bogota',dateStyle:'short',timeStyle:'short'});
export const nowBogota = () => clock.format(new Date()).replace(' ','T');
