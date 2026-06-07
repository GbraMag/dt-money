import { FastifyInstance } from "fastify";
import cors from "@fastify/cors";

export const register = async (fastify: FastifyInstance) => {
  await fastify.register(cors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });
};