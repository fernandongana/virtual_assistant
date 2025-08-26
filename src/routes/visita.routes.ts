import { Router } from 'express';
import {VisitaController} from "../controllers/VisitaController";
import {ensureAuthenticated} from "../middlewares/AuthMiddleware";

const routes = Router();
const visitaController = new VisitaController();

routes.post('/visita/create', visitaController.create);
routes.get('/visita/all', visitaController.getAll);
routes.get('/visita/:id', visitaController.getById);
routes.put('/visita/:id', visitaController.update);
routes.delete('/visita/delete/:id', ensureAuthenticated, visitaController.delete);
routes.patch('/visita/:id/entrada', visitaController.registrarEntrada);
routes.patch('/visita/:id/saida', visitaController.registrarSaida);

export default routes;