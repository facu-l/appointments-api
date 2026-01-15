import { randomUUID } from "node:crypto";
import type { Client } from "../clients.types";
import type { ClientRepo } from "../repo/client.repo";
import type { CreateClientDTO } from "../dto/client.dto";
import { DomainError } from "../../common/domainError";

// Servicio para gestionar la lógica de negocio relacionada con los clientes
export class ClientService {
    // Inyección de dependencias: repositorio de clientes
    constructor(private readonly repo: ClientRepo) {}
    
    // Servicio para crear un nuevo cliente con validaciones de negocio
    async create(dto: CreateClientDTO): Promise<Client> {
        // Validar que no exista otro cliente con el mismo email
        const existing = await this.repo.findByEmail(dto.email);
        if (existing) {
            throw new DomainError("Client with this email already exists.");
        }

        // Obtener la fecha actual para registrar el timestamp de creación
        const now = new Date();

        // Construir el objeto de cliente con datos validados
        const client: Client = {
            id: randomUUID(), // Generar un UUID único para el ID del cliente
            fullname: dto.fullname.trim(), // Limpiar espacios en blanco del nombre completo
            email: dto.email.toLowerCase(), // Normalizar el email a minúsculas
            phone: dto.phone?.trim(), // Limpiar espacios en blanco del teléfono si se proporciona
            createdAt: now, // Timestamp de creación
            updatedAt: now, // Timestamp de última actualización
        };

        // Persistir el nuevo cliente en el repositorio
        await this.repo.create(client);
        return client;
    }
}

