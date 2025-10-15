import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import type {  User, UserCreateDTO, UserUpdateDTO } from 'src/Models/User';

@Controller('users')
export class UsersController {
    constructor(private userService: UsersService) { }

    @Get()
    async getUsers(): Promise<User[]> {
        return this.userService.findAll()
    }

    @Get(':id')
    async getOne(@Param('id') id: string) {
        // console.log(params.id);
        return this.userService.findOne(id)
    }

    @Post()
    async save(@Body() user: UserCreateDTO) {
        this.userService.saveOne(user)
    }

    @Delete(':id')
    async delete(@Param('id') id:string){
        this.userService.deleteOne(id)
    }

    @Put(':id')
    async updateOne(@Param('id') id:string, @Body() dto:UserUpdateDTO){
        this.userService.updateOne(id,dto)
    }
}
