import { Controller } from '@nestjs/common';
import IUsersServices from '../../interface/IUserServices';

@Controller('users')
export class UsersController implements IUsersServices {
    async getAllUsers(): Promise<any> {
        throw new Error('Method not implemented.');
    }
    async createUser(userData: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    async getUserByID(id: any): Promise<any> {
        throw new Error('Method not implemented.');
    }
    async updateUser(id: any, patchData: any): Promise<void> {
        throw new Error('Method not implemented.');
    }
    async deleteUser(id: any): Promise<void> {
        throw new Error('Method not implemented.');
    }
}
