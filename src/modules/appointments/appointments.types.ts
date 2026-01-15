export type AppointmentId = string;

export type AppointmentStatus = "scheduled" | "cancelled";

export interface Appointment {
    id: AppointmentId;
    clientId: string;
    startsAt: Date;
    endsAt: Date;
    status: AppointmentStatus;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}