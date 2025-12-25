import { config } from "dotenv";
import { TelegramService } from "../src/services/telegram.service";

config();

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const WEBHOOK_URL =
	process.env.WEBHOOK_URL ||
	"https://telegram-bot-ai-kappa.vercel.app/api/webhook";

async function registerWebhook() {
	const telegramService = new TelegramService(TELEGRAM_BOT_TOKEN);

	console.log(`Registering webhook: ${WEBHOOK_URL}`);

	const result = await telegramService.setWebhook(WEBHOOK_URL);

	if (result.ok) {
		console.log("✅ Webhook registered successfully!");

		// Verify webhook
		const info = await telegramService.getWebhookInfo();
		console.log("Webhook info:", info.result);
	} else {
		console.error("❌ Failed to register webhook:", result);
	}
}

registerWebhook().catch(console.error);
