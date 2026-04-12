import { createMrrowisp } from "mrrowisp";

import express from "express";
import { $ } from "bun";

const PORT = parseInt(process.env.PORT) || 8080;
const NODE_ENV = process.env.NODE_ENV || "production";
const PUBLIC_HOST_WISP = process.env.PUBLIC_HOST_WISP === "true";

await $`bun run build`;

const app = express();

app.use(express.static("dist"));



const server = app.listen(PORT, () => {
	console.log(`Server running in ${NODE_ENV} mode`);
	console.log(`Listening on http://localhost:${PORT}`);

	if (PUBLIC_HOST_WISP) {
		console.log("Wisp hosting ENABLED");
	} else {
		console.log("Wisp hosting DISABLED");
	}
});

// Basic start and stop
const wisp = await createMrrowisp()
	.port(6001)
	.v2(false)
	.dns(["9.9.9.9"])
	.onReady(() => {
		console.log("Server is ready!");
	})
	.onError((err) => {
		console.error("Server error:", err);
	})
	.onExit((code, signal) => {
		console.log(`Server exited (code: ${code}, signal: ${signal})`);
	})
	.onStdout((data) => {
		console.log(`[mrrowisp] ${data}`);
	})
	.onStderr((data) => {
		console.error(`[mrrowisp] ${data}`);
	})
	.start();


process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

async function shutdown() {
	console.log("SIGTERM signal received: closing HTTP server");
	server.close();
	await wisp.stop();
	process.exit(0);
}
// later
