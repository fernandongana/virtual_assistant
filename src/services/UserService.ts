import {inject, injectable} from 'tsyringe';
import {UserRepository} from '../repositories/UserRepository';
import {UserDto} from '../dtos/UserDto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {auth} from "../config/auth";

@injectable()
export class UserService {

    constructor(
        @inject(UserRepository)
        private userRepository: UserRepository
    ) {
    }

    async register(data: UserDto) {
        const exists = await this.userRepository.findByEmail(data.email);
        if (exists) throw new Error('User already exists');

        const hashed = await bcrypt.hash(data.password, 10);
        const user = await this.userRepository.create({
            ...data,
            password: hashed,
        });

        return {id: user.id, email: user.email, name: user.name};
    }

    async login(email: string, password: string) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) throw new Error('Invalid credentials');

        const match = await bcrypt.compare(password, user.password);
        if (!match) throw new Error('Invalid credentials');

        const secret: jwt.Secret = auth.jwt.secret as jwt.Secret;
        // @ts-ignore
        const token = jwt.sign({sub: user.id}, secret, {expiresIn: auth.jwt.expiresIn});

        return {token};
    }

    async listUsers() {
        return this.userRepository.findAll();
    }
}