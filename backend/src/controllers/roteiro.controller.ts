// backend/src/controllers/roteiro.controller.ts
import { Request, Response } from 'express';
import Roteiro from '../models/roteiro.model';

export const listar = async (req: Request, res: Response) => {
  const docs = await Roteiro.find().sort({ data: -1 });
  res.json(docs);
};

export const buscar = async (req: Request, res: Response) => {
  const doc = await Roteiro.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Roteiro não encontrado' });
  return res.json(doc);
};

export const criar = async (req: Request, res: Response) => {
  try {
    const created = await Roteiro.create(req.body);
    return res.status(201).json(created);
  } catch (err: any) {
    console.error('Erro criar roteiro:', err);
    return res.status(400).json({ message: 'Erro ao criar roteiro', error: err.message });
  }
};

export const atualizar = async (req: Request, res: Response) => {
  try {
    // 1 - Buscar o documento
    const doc = await Roteiro.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ message: "Roteiro não encontrado" });
    }

    // 2 - Atualizar os campos
    Object.assign(doc, req.body);

    // 3 - Recalcular tempos antes de salvar
    (doc as any).recalcularTempos();

    // 4 - Salvar corretamente, disparando pre('save')
    await doc.save();

    return res.json(doc);
  } catch (err: any) {
    console.error("Erro atualizar roteiro:", err);
    return res.status(400).json({
      message: "Erro ao atualizar roteiro",
      error: err.message,
    });
  }
};


export const remover = async (req: Request, res: Response) => {
  await Roteiro.findByIdAndDelete(req.params.id);
  return res.status(204).send();
};

// **************************************
// QUADROS
// **************************************
export const adicionarQuadro = async (req: Request, res: Response) => {
  try {
    const roteiro = await Roteiro.findById(req.params.id);
    if (!roteiro) return res.status(404).json({ message: "Roteiro não encontrado" });

    roteiro.quadros.push(req.body);
    await roteiro.save(); // recalcula automaticamente

    res.json(roteiro);
  } catch (err: any) {
    res.status(400).json({ message: "Erro ao adicionar quadro", error: err.message });
  }
};

export const editarQuadro = async (req: Request, res: Response) => {
  try {
    const { id, quadroId } = req.params;
    const roteiro = await Roteiro.findById(id);
    if (!roteiro) return res.status(404).json({ message: "Roteiro não encontrado" });

    const quadro = roteiro.quadros.find(q => q._id === quadroId);
    if (!quadro) return res.status(404).json({ message: "Quadro não encontrado" });

    Object.assign(quadro, req.body);

    await roteiro.save(); // recalcula tudo

    res.json(roteiro);
  } catch (err: any) {
    res.status(400).json({ message: "Erro ao editar quadro", error: err.message });
  }
};

export const removerQuadro = async (req: Request, res: Response) => {
  try {
    const { id, quadroId } = req.params;

    const roteiro = await Roteiro.findById(id);
    if (!roteiro) return res.status(404).json({ message: "Roteiro não encontrado" });

    roteiro.quadros = roteiro.quadros.filter(q => q._id !== quadroId);

    await roteiro.save();

    res.json(roteiro);
  } catch (err: any) {
    res.status(400).json({ message: "Erro ao remover quadro", error: err.message });
  }
};

// **************************************
// CENAS
// **************************************
export const adicionarCena = async (req: Request, res: Response) => {
  try {
    const { id, quadroId } = req.params;

    const roteiro = await Roteiro.findById(id);
    if (!roteiro) return res.status(404).json({ message: "Roteiro não encontrado" });

    const quadro = roteiro.quadros.find(q => q._id === quadroId);
    if (!quadro) return res.status(404).json({ message: "Quadro não encontrado" });

    quadro.cenas.push(req.body);

    await roteiro.save(); // recálculo automático

    res.json(roteiro);
  } catch (err: any) {
    res.status(400).json({ message: "Erro ao adicionar cena", error: err.message });
  }
};

export const editarCena = async (req: Request, res: Response) => {
  try {
    const { id, quadroId, cenaId } = req.params;

    const roteiro = await Roteiro.findById(id);
    if (!roteiro) return res.status(404).json({ message: "Roteiro não encontrado" });

    const quadro = roteiro.quadros.find(q => q._id === quadroId);
    if (!quadro) return res.status(404).json({ message: "Quadro não encontrado" });

    const cena = quadro.cenas.find(c => c._id === cenaId);
    if (!cena) return res.status(404).json({ message: "Cena não encontrada" });

    Object.assign(cena, req.body);

    await roteiro.save();

    res.json(roteiro);
  } catch (err: any) {
    res.status(400).json({ message: "Erro ao editar cena", error: err.message });
  }
};

export const removerCena = async (req: Request, res: Response) => {
  try {
    const { id, quadroId, cenaId } = req.params;

    const roteiro = await Roteiro.findById(id);
    if (!roteiro) return res.status(404).json({ message: "Roteiro não encontrado" });

    const quadro = roteiro.quadros.find(q => q._id === quadroId);
    if (!quadro) return res.status(404).json({ message: "Quadro não encontrado" });

    quadro.cenas = quadro.cenas.filter(c => c._id !== cenaId);

    await roteiro.save();

    res.json(roteiro);
  } catch (err: any) {
    res.status(400).json({ message: "Erro ao remover cena", error: err.message });
  }
};

