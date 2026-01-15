import type { ClientRepo } from "./client.repo";
import type { Client } from "../clients.types";

export class InMemoryClientRepo implements ClientRepo {
    private readonly clients = new Map<string, Client>();

    async create(data: Client): Promise<void> {
        this.clients.set(data.id, data);
    }

    async findById(id: string): Promise<Client | null> {
        return this.clients.get(id) ?? null;
    }

    async findByEmail(email: string): Promise<Client | null> {
        for (const c of this.clients.values()) {
            if (c.email.toLowerCase() === email.toLowerCase()) {
                return c;
            }
        }
        return null;
    }

    async list(): Promise<Client[]> {
        return Array.from(this.clients.values());
    }
}