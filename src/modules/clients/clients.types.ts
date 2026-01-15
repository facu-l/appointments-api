export type ClientId = string;

export interface Client {
    id: ClientId;
    fullname: string;
    email: string;
    phone?: string;
    createdAt: Date;
    updatedAt: Date;
}