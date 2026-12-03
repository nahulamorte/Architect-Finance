import type {User} from "./User.ts";


export interface StoredUser extends User{
    password: string;
}