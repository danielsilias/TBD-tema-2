import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService){}

    //Metodo para crear usuarios 

    async create(data:{name:string; email:string}):Promise<User>{
        return this.prisma.user.create({data});

    }

    //listar usuarios

    async findAll(): Promise<User[]>{
        return this.prisma.user.findMany();
    }

    //obtener un usuario por ID

    async findOne(id:number): Promise<User>{
        return this.prisma.findUnique({where: {id} });
    }

    // actualizar usuario 

    async update(id:number, data:{name:string; email:string}): Promise<User>{
        return this.prisma.user.update( {where: {id}, data } )
    }

    // Eliminar usuario 

    async remove(id:number): Promise<User>{
        return this.prisma.user.delete({ where: {id}})
    }
}
