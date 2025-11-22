// backend/src/routes/roteiro.routes.ts
import { Router } from 'express';
import * as RoteiroController from '../controllers/roteiro.controller';

const router = Router();

router.get('/', RoteiroController.listar);
router.get('/:id', RoteiroController.buscar);
router.post('/', RoteiroController.criar);
router.put('/:id', RoteiroController.atualizar);
router.delete('/:id', RoteiroController.remover);

// QUADROS
router.post('/:id/quadros', RoteiroController.adicionarQuadro);
router.put('/:id/quadros/:quadroId', RoteiroController.editarQuadro);
router.delete('/:id/quadros/:quadroId', RoteiroController.removerQuadro);

// CENAS
router.post('/:id/quadros/:quadroId/cenas', RoteiroController.adicionarCena);
router.put('/:id/quadros/:quadroId/cenas/:cenaId', RoteiroController.editarCena);
router.delete('/:id/quadros/:quadroId/cenas/:cenaId', RoteiroController.removerCena);



export default router;
