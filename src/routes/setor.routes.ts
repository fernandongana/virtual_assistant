import { Router } from 'express';
import {ensureAuthenticated} from "../middlewares/AuthMiddleware";
import {SetorController} from "../controllers/SetorController";

const routes = Router();
const setorController = new SetorController();

routes.post('/setor/create', ensureAuthenticated, setorController.create);
routes.get('/setor/all', setorController.getAll);
routes.get('/setor/:id', setorController.getById);
routes.put('/setor/:id', ensureAuthenticated, setorController.update);
routes.delete('/setor/delete/:id', ensureAuthenticated, setorController.delete);

export default routes;