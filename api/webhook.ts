import type { VercelRequest, VercelResponse } from "@vercel/node";
import fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import { TelegramService } from "../src/services/telegram.service";
import { AIService } from "../src/services/ai.service";
import type { TelegramUpdate } from "../src/types/telegram";

// Get env variables directly
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";

// Initialize services
const telegramService = new TelegramService(TELEGRAM_BOT_TOKEN);
const aiService = new AIService(OPENAI_API_KEY);

// Create Fastify instance
const app: FastifyInstance = fastify({
	logger: {
		level: process.env.NODE_ENV === "production" ? "error" : "info",
	},
});

// Register CORS
app.register(cors);

// Webhook POST endpoint
app.post("/api/webhook", async (request, reply) => {
	try {
		const update = request.body as TelegramUpdate;
		const message = update.message;

		if (!message || !message.text) {
			return reply.code(200).send({ ok: true });
		}

		const chatId = message.chat.id;
		const userMessage = message.text;
		const userName = message.from?.first_name || "User";

		console.log(
			`Received message from ${userName} (${chatId}): ${userMessage}`,
		);

		// Send typing indicator
		await telegramService.sendChatAction(chatId, "typing");

		// Generate AI response
		const aiResponse = await aiService.generateResponse(userMessage);

		// Send response back to user
		await telegramService.sendMessage({
			chat_id: chatId,
			text: aiResponse,
			parse_mode: "Markdown",
		});

		console.log(`Sent response to ${userName}`);

		return reply.code(200).send({ ok: true });
	} catch (error) {
		console.error("Error processing webhook:", error);
		return reply.code(200).send({ ok: true });
	}
});

// Health check GET endpoint
app.get("/api/webhook", async (request, reply) => {
	try {
		const webhookInfo = await telegramService.getWebhookInfo();

		return reply.send({
			status: "ok",
			message: "Telegram bot webhook is running",
			webhook: webhookInfo.result,
		});
	} catch (error) {
		return reply.code(500).send({
			status: "error",
			message: "Failed to get webhook info",
		});
	}
});

// Export handler for Vercel
export default async (req: VercelRequest, res: VercelResponse) => {
	await app.ready();
	app.server.emit("request", req, res);
};
