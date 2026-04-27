import { PassThrough } from 'stream';
import { UserEnity } from '../user.entity';

export type UserType = Omit<UserEnity, 'hashPassword' | 'password'>;
