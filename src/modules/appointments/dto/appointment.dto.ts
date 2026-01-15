import { z } from "zod";
// Validar datos de creación
export const createAppointmentSchema = z.object({
    clientId: z.string().min(1),
    startsAt: z.string().datetime(), //imput ISO String
    endsAt: z.string().datetime(),
    notes: z.string().max(500).optional(),
});

export type CreateAppointmentDTO = z.infer<typeof createAppointmentSchema>;
// Validar datos de cancelación
export const cancelAppointmentSchema = z.object({
    reason: z.string().max(250).optional(),
});
export type CancelAppointmentDTO = z.infer<typeof cancelAppointmentSchema>;