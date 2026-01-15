import { z } from "zod";

export const createClientSchema = z.object({
    fullname: z.string().min(2).max(120),
    email: z.string().email().max(120),
    phone: z.string().min(6).max(25).optional(),
});

export type CreateClientDTO = z.infer<typeof createClientSchema>;

