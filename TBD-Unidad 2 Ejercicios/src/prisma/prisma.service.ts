import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient{
    findUnique(arg0: { where: { id: number; }; }): { name: string; id: number; email: string; createAt: Date; updateAt: Date; } | PromiseLike<{ name: string; id: number; email: string; createAt: Date; updateAt: Date; }> {
        throw new Error('Method not implemented.');
    }
    constructor(){
        super()
    }
}
