import type { AppointmentRepo } from "./appointment.repo";
import type { Appointment } from "../appointments.types";


export class InMemoryAppointmentRepo implements AppointmentRepo {
    private readonly items = new Map<string, Appointment>();

    async create(data: Appointment): Promise<void> {
        this.items.set(data.id, data);
    }

    async findById(id: string): Promise<Appointment | null> {
        return this.items.get(id) ?? null;
    }

    async listByClientId(clientId: string): Promise<Appointment[]> {
        return Array.from(this.items.values()).filter((a) => a.clientId === clientId);
    }

    async listScheduledBetween(startsAt: Date, endsAt: Date): Promise<Appointment[]> {
        return Array.from(this.items.values()).filter((a) => {
            if (a.status !== "scheduled") {
                return false;
            }
            // overlap check: a.startsAt < endsAt && a.endsAt > startsAt
            return a.startsAt < endsAt && a.endsAt > startsAt;
        });
    }

    async update(data: Appointment): Promise<void> {
        this.items.set(data.id, data);
    }
}