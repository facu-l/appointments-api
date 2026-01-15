import type { Appointment, AppointmentId } from "../appointments.types";

export interface AppointmentRepo {
    create(data: Appointment): Promise<void>;
    findById(id: AppointmentId): Promise<Appointment | null>;
    listByClientId(clientId: string): Promise<Appointment[]>;
    listScheduledBetween(startsAt: Date, endsAt: Date): Promise<Appointment[]>;
    update(data: Appointment): Promise<void>;
}