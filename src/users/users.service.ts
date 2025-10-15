import { Injectable } from '@nestjs/common';
import { IDTO } from 'src/Models/DTO';
import { IRepository } from 'src/Models/IRepository';
import { User, UserCreateDTO, UserUpdateDTO } from 'src/Models/User';

@Injectable()
export class UsersService implements IRepository<User> {

    private users: Array<User> = [
        {
            id: '1',
            name: "Rahimma",
            phone: '12344'
        },
        {
            id: '2',
            name: "Abdallah",
            phone: '1234'
        }
        , {
            id: '3',
            name: "Mohammed",
            phone: '123456'

        }
    ]

    findAll() {
        return this.users
    }
    findOne(id: string): User | undefined {
        // console.log('THe id is here '+ id);
        const user = this.users.find((item) => item.id === id);
        if (user) {
            console.log('User found:', user.name);
        } else {
            console.log('User not found for id:', id);
        }
        return user;
    }
    saveOne(dto: UserCreateDTO): User {
        const user: User = {
            id: (this.users.length + 1).toString(),
            ...dto
        };

        this.users.push(user);
        console.log(`User saved: ${user.name}`);

        return user;
    }

    deleteOne(id: string): string {
        const index = this.users.findIndex(user => user.id === id)
        console.log('index ' + index);
        if (index === -1) {
            return `item of id ${id} does not exist`
        } else {
            this.users.splice(index, 1);
            return `User with id ${id} deleted successfully.`;
        }
    }

    updateOne(id: string, dto: UserUpdateDTO): string | User {
        const index = this.users.findIndex(user => user.id === id)
        if (index === -1) {
            return `User of id ${id} does not exist`
        } else {
            this.users[index] = { ...this.users[index], ...dto };
            return this.users[index]; // Return the updated user
        }
    }
}
