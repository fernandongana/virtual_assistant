import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { ensureAuthenticated } from '../middlewares/AuthMiddleware';

const routes = Router();
const controller = new UserController();

routes.post('/user/register', controller.register);
routes.post('/user/login', controller.login);
routes.get('/user/users', ensureAuthenticated, controller.list);

export default routes;