import { UserEnity } from '../user.entity';

export type UserType = Omit<UserEnity, 'hashPassword'>;
