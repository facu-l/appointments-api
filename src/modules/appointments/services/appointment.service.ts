import { randomUUID } from "node:crypto";
import type { Appointment } from "../appointments.types";
import type { AppointmentRepo } from "../repo/appointment.repo";
import type { ClientRepo } from "../../clients/repo/client.repo";
import type { CreateAppointmentDTO } from "../dto/appointment.dto";
import { DomainError } from "../../common/domainError";

// Inyección de dependencias: repositorio de citas y repositorio de clientes
export class AppointmentService {
    constructor(
        private readonly appointmentRepo: AppointmentRepo,
        private readonly clients: ClientRepo
    ) {}

    // Servicio para crear una nueva cita con validaciones de negocio
    async create(dto: CreateAppointmentDTO): Promise<Appointment> {
        // Validar que el cliente exista en la base de datos
        const client = await this.clients.findById(dto.clientId);
        if (!client) {
            throw new DomainError("Client does not exist.");
        }

        // Convertir strings ISO a objetos Date para procesamiento
        const startsAt = new Date(dto.startsAt);
        const endsAt = new Date(dto.endsAt);

        // Validar que la fecha de inicio sea válida (no NaN)
        if(!(startsAt instanceof Date) || Number.isNaN(startsAt.getTime())) {
            throw new DomainError("Invalid start date.");
        }
        // Validar que la fecha de fin sea válida (no NaN)
        if (!(endsAt instanceof Date) || Number.isNaN(endsAt.getTime())) {
            throw new DomainError("Invalid end date.");
        }
        // Validar que la cita comience antes de que termine
        if (startsAt >= endsAt) {
            throw new DomainError("Start date must be before end date.");
        }

        // Validar que no se intente agendar citas en el pasado
        const now = new Date();
        if (startsAt < now) {
            throw new DomainError("Cannot schedule appointments in the past.");
        }

        // Detectar solapamientos: verificar que no haya citas programadas en el mismo horario
        const overlaps = await this.appointmentRepo.listScheduledBetween(startsAt, endsAt);
        if (overlaps.length > 0) {
            throw new DomainError("There is already an appointment scheduled during this time.");
        }

        // Construir el objeto de cita con datos validados
        const appt: Appointment = {
            id: randomUUID(),
            clientId: dto.clientId,
            startsAt,
            endsAt,
            status: "scheduled",
            notes: dto.notes?.trim(),
            createdAt: now,
            updatedAt: now,
        };

        // Persistir la cita en la base de datos
        await this.appointmentRepo.create(appt);
        return appt;
    }

    // Servicio para cancelar una cita existente
    async cancel(appointmentId: string): Promise<Appointment> {
        // Buscar la cita por su ID
        const appt = await this.appointmentRepo.findById(appointmentId);
        if (!appt) {
            throw new DomainError("Appointment not found.");
        }
        // Validar que la cita no esté ya cancelada (evitar cancelaciones duplicadas)
        if (appt.status === "cancelled") {
            throw new DomainError("Appointment is already cancelled.");
        }

        // Crear una copia de la cita con el estado actualizado a "canceled"
        const updatedAppt: Appointment = {
            ...appt,
            status: "cancelled",
            updatedAt: new Date(),
        };

        // Actualizar la cita en la base de datos
        await this.appointmentRepo.update(updatedAppt);
        return updatedAppt;
    }
}
