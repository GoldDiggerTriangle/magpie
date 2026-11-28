import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { sprint29Probe } from "./sprint29.probe";

// Isolated source fixture: deliberately no API/media proxy to the live service.
export default defineConfig({
  plugins: [sprint29Probe(), react()],
  server: { host: "127.0.0.1", port: 4179, strictPort: true },
});
