import controller from '../controller/author.controller.js';
import { Router } from 'express';

const router = Router();

router
    .post('/', controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findBy)
    .put('/:id', controller.update)
    .delete('/:id', controller.delete);

export default router;
