import {errorHandler} from "./src/middlewares/ErrorHandler";

require('reflect-metadata');
import express from 'express';
import userRoutes from './src/routes/user.routes';
import visitaRoutes from "./src/routes/visita.routes";
import funcionarioRoutes from "./src/routes/funcionario.routes";
import setorRoutes from "./src/routes/setor.routes";
require('./container');

const app = express();
app.use(express.json());
// Middleware de tratamento de erros
app.use(errorHandler);
app.use('/api', userRoutes);
app.use("/api", visitaRoutes);
app.use("/api", funcionarioRoutes);
app.use("/api", setorRoutes);

app.listen(3333, () => console.log('Server running on http://localhost:3333'));
