import type {
	TelegramSendMessageParams,
	TelegramResponse,
} from "../types/telegram";

export class TelegramService {
	private readonly baseUrl: string;

	constructor(private readonly botToken: string) {
		this.baseUrl = `https://api.telegram.org/bot${botToken}`;
	}

	async sendMessage(
		params: TelegramSendMessageParams,
	): Promise<TelegramResponse> {
		const url = `${this.baseUrl}/sendMessage`;

		const response = await fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(params),
		});

		return response.json() as Promise<TelegramResponse>;
	}

	async sendChatAction(
		chatId: number,
		action: string,
	): Promise<TelegramResponse> {
		const url = `${this.baseUrl}/sendChatAction`;

		const response = await fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				chat_id: chatId,
				action,
			}),
		});

		return response.json() as Promise<TelegramResponse>;
	}

	async setWebhook(webhookUrl: string): Promise<TelegramResponse> {
		const url = `${this.baseUrl}/setWebhook`;

		const response = await fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				url: webhookUrl,
				allowed_updates: ["message"],
			}),
		});

		return response.json() as Promise<TelegramResponse>;
	}

	async deleteWebhook(): Promise<TelegramResponse> {
		const url = `${this.baseUrl}/deleteWebhook`;

		const response = await fetch(url, {
			method: "POST",
		});

		return response.json() as Promise<TelegramResponse>;
	}

	async getWebhookInfo(): Promise<TelegramResponse> {
		const url = `${this.baseUrl}/getWebhookInfo`;

		const response = await fetch(url, {
			method: "GET",
		});

		return response.json() as Promise<TelegramResponse>;
	}
}
