export const types = { Tributarias: ['Aviso', 'Edicto', 'Facturación - Resolución de facturación', 'Facturación - Edicto emplazatorio'], 'De cobro': ['Aviso', 'Edicto', 'Mandamiento de pago', 'Remates', 'Facturación - Resolución de facturación'] } as const;
export type Group = keyof typeof types;
export type Attachment = { id: string; name: string; size: number; sample?: boolean };
export type Notice = {
  id: string; group: Group; type: string; title: string; year: string; month: string;
  description: string; recipients: string[]; files: Attachment[]; rule: string; url: string;
  start: string; end: string; status: 'Borrador' | 'Publicada' | 'Despublicada';
};
export type Action = 'Creación' | 'Modificación' | 'Publicación' | 'Despublicación';
export type Event = { id: string; action: Action; user: string; title: string; recipients: string[]; detail: string; time: string };


