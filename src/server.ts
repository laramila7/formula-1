import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

const teams = [
  { id: 101, name: "Ferrari", base: "Maranello, Italy" },
  { id: 102, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 103, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 104, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 105, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 106, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 107, name: "Williams", base: "Grove, United Kingdom" },
  { id: 108, name: "Haas", base: "Kannapolis, United States" },
  { id: 109, name: "AlphaTauri", base: "Faenza, Italy" },
  { id: 110, name: "Alfa Romeo Racing", base: "Hinwil, Switzerland" },
  { id: 111, name: "Uralkali Haas F1 Team", base: "Banbury, United Kingdom" },
  { id: 112, name: "Scuderia Toro Rosso", base: "Faenza, Italy" },
];

const drivers = [
  { id: 201, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 202, name: "Lando Norris", team: "McLaren" },
  { id: 203, name: "Max Verstappen", team: "Red Bull Racing" },
];

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver Not Found" };
    } else {
      response.type("application/json").code(200);
      return { driver };
    }
  }
);

server.listen({ port: 3333 }, () => {
  console.log("Server init");
});
