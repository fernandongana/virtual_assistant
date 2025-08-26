import 'reflect-metadata';
import {container} from 'tsyringe';
import {UserRepository} from './src/repositories/UserRepository';
import {VisitaRepository} from "./src/repositories/VisitaRepository";

container.registerSingleton(UserRepository, UserRepository);
container.registerSingleton(VisitaRepository, VisitaRepository);