import type { Client, ClientId } from "../clients.types";

export interface ClientRepo {
    create(data: Client): Promise<void>;
    findById(id: ClientId): Promise<Client | null>;
    findByEmail(email: string): Promise<Client | null>;
    list(): Promise<Client[]>;
}