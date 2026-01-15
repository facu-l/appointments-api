// Smoke test solo para desarrolladores de dominios/servicios (no parte del tiempo de ejecución en producción)

import { InMemoryClientRepo } from "../modules/clients/repo/inMemoryClient.repo";
import { InMemoryAppointmentRepo } from "../modules/appointments/repo/inMemoryAppointment.repo";

import { ClientService } from "../modules/clients/services/client.service";
import { AppointmentService } from "../modules/appointments/services/appointment.service";

async function main() {
  const clientRepo = new InMemoryClientRepo();
  const appointmentRepo = new InMemoryAppointmentRepo();

  const clientService = new ClientService(clientRepo);
  const appointmentService = new AppointmentService(appointmentRepo, clientRepo);

  // 1) Crear cliente
  const client = await clientService.create({
    fullname: "Facu Lambertucci",
    email: "facu@example.com",
    phone: "2215555555",
  });

  console.log("CLIENT CREATED:", client);

  // Helpers para fechas
  const inMinutes = (m: number) => new Date(Date.now() + m * 60_000).toISOString();

  // 2) Crear turno válido
  const a1 = await appointmentService.create({
    clientId: client.id,
    startsAt: inMinutes(60),
    endsAt: inMinutes(90),
    notes: "Primera consulta",
  });

  console.log("APPOINTMENT 1:", a1);

  // 3) Intentar turno solapado (debería fallar)
  try {
    await appointmentService.create({
      clientId: client.id,
      startsAt: inMinutes(80),
      endsAt: inMinutes(110),
    });
    console.log("ERROR: This should not print (overlap should fail)");
  } catch (err) {
    console.log("EXPECTED OVERLAP ERROR:", (err as Error).message);
  }

  // 4) Cancelar turno
  const cancelled = await appointmentService.cancel(a1.id);
  console.log("CANCELLED (JSON):", JSON.stringify(cancelled, null, 2));

  // 5) Cancelar de nuevo (debería fallar)
  try {
    await appointmentService.cancel(a1.id);
    console.log("ERROR: This should not print (double cancel should fail)");
  } catch (err) {
    console.log("EXPECTED DOUBLE CANCEL ERROR:", (err as Error).message);
  }
}

main().catch((err) => {
  console.error("SMOKE FAILED:", err);
  process.exitCode = 1;
});
