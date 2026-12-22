import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Rutas relativas: el mismo build sirve en la raíz de un dominio o en una subcarpeta.
  base: "./",
  plugins: [react()],
  server: { port: 5183 },
});
