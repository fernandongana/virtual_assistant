import { Router } from 'express';
import {FuncionarioController} from "../controllers/FuncionarioController";
import {ensureAuthenticated} from "../middlewares/AuthMiddleware";

const routes = Router();
const funcionarioController = new FuncionarioController();

routes.post('/funcionario/create', ensureAuthenticated, funcionarioController.create);
routes.get('/funcionario/all', funcionarioController.getAll);
routes.get('/funcionario/:id', funcionarioController.getById);
routes.put('/funcionario/:id', funcionarioController.update);
routes.delete('/funcionario/delete/:id', ensureAuthenticated, funcionarioController.delete);

export default routes;