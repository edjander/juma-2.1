// backend/src/models/roteiro.model.ts
import { Schema, model, Document } from 'mongoose';
import { mmssToSeconds, secondsToHhmmss, sumTimes } from '../utils/timeUtils';

export type TipoQuadro = 'PADRAO' | 'MOMENTO_GALERA' | 'APOTEOSE';
export type TipoSom = 'TRILHA' | 'TOADA' | 'BASE_RITMICA' | 'VERSO' | 'OUTRO';

export interface ICena {
  _id?: string;
  item: string;
  artista: string;
  cena_principal: string;
  cena_secundaria?: string;
  tipo_som: TipoSom;
  nome_som?: string;
  tempo_cena: string;
  ajustavel?: boolean;
  tipo_ajuste?: 'CORTAVEL' | 'ESTICAVEL' | 'AMBOS' | null;
  can_be_cut?: boolean;
}

export interface IQuadro {
  _id: string;
  nome_quadro: string;
  tipo_quadro: TipoQuadro;
  cenas: ICena[];
  tempo_quadro?: string;
}

export interface IRoteiro extends Document {
  nome_apresentacao: string;
  data: string;
  horarioInicio?: string;
  ordem_apresentacao?: number;
  order?: string;
  quadros: IQuadro[];
  tempo_apresentacao: string;
  margem: string;
  hora_fim?: string;
  marginNegativa: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const MAX_PRESENTATION_SECONDS = 2 * 3600 + 30 * 60; // 9000s

const CenaSchema = new Schema<ICena>({
  _id: { type: String },
  item: { type: String, required: true },
  artista: { type: String, required: true },
  cena_principal: { type: String, required: true },
  cena_secundaria: { type: String },
  tipo_som: { type: String, required: true },
  nome_som: { type: String },
  tempo_cena: { type: String, required: true },
  ajustavel: { type: Boolean, default: false },
  tipo_ajuste: { type: String, default: null },
  can_be_cut: { type: Boolean, default: false }
}, { _id: false });

const QuadroSchema = new Schema<IQuadro>({
  _id: { type: String, required: true },
  nome_quadro: { type: String, required: true },
  tipo_quadro: { type: String, required: true, default: 'PADRAO' },
  cenas: { type: [CenaSchema], default: [] },
  tempo_quadro: { type: String, default: '00:00' }
}, { _id: false });

const RoteiroSchema = new Schema<IRoteiro>({
  nome_apresentacao: { type: String, required: true },
  data: { type: String, required: true },
  horarioInicio: { type: String },
  ordem_apresentacao: { type: Number },
  order: { type: String },
  quadros: { type: [QuadroSchema], default: [] },
  tempo_apresentacao: { type: String, default: '00:00:00' },
  margem: { type: String, default: '02:30:00' },
  hora_fim: { type: String, default: '00:00:00' },
  marginNegativa: { type: Boolean, default: false }
}, { timestamps: true });

RoteiroSchema.methods.recalcularTempos = function () {
  const roteiro: any = this;

  roteiro.quadros = roteiro.quadros || [];

  roteiro.quadros.forEach((q: any) => {
    const segundosQuadro = sumTimes((q.cenas || []).map((c: any) => c.tempo_cena));
    q.tempo_quadro = secondsToHhmmss(segundosQuadro);
  });

  const totalSegundos = roteiro.quadros.reduce(
    (acc: number, q: any) => acc + mmssToSeconds(q.tempo_quadro || '00:00'),
    0
  );

  roteiro.tempo_apresentacao = secondsToHhmmss(totalSegundos);

  const margemSeg = MAX_PRESENTATION_SECONDS - totalSegundos;
  roteiro.margem = secondsToHhmmss(margemSeg);
  roteiro.marginNegativa = margemSeg < 0;

  if (roteiro.horarioInicio) {
    const [hh, mm] = roteiro.horarioInicio.split(':').map(Number);
    const start = hh * 3600 + mm * 60;
    const end = start + totalSegundos;

    const endH = Math.floor(end / 3600) % 24;
    const endM = Math.floor((end % 3600) / 60);
    const endS = end % 60;

    roteiro.hora_fim = [endH, endM, endS].map(v => String(v).padStart(2, '0')).join(':');
  }
};

RoteiroSchema.pre('save', function () {
  (this as any).recalcularTempos();
});








const Roteiro = model<IRoteiro>('Roteiro', RoteiroSchema);
export default Roteiro;

