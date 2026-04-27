import { Controller, Post } from '@nestjs/common';

@Controller('user')
export class UserController {

    @Post('users')
    async createUser() : Promise<any> {
        return 'create';
    }
}
