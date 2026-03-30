interface ChatMessage {
	role: "system" | "user" | "assistant";
	content: string;
}

interface OpenAIResponse {
	choices: Array<{
		message: {
			content: string;
			role: string;
		};
		finish_reason: string;
	}>;
	usage?: {
		prompt_tokens: number;
		completion_tokens: number;
		total_tokens: number;
	};
}

const FALLBACK_MESSAGE =
	"I'm sorry, I couldn't generate a response at this time.";

export class AIService {
	private readonly baseUrl = "https://api.openai.com/v1/chat/completions";

	constructor(private readonly apiKey: string) {}

	async generateResponse(
		userMessage: string,
		conversationHistory: ChatMessage[] = [],
	): Promise<string> {
		const messages: ChatMessage[] = [
			{
				role: "system",
				content: "You are a helpful AI assistant. Be concise and friendly.",
			},
			...conversationHistory.slice(-20), // ✅ Using the last 20 messages
			{
				role: "user",
				content: userMessage,
			},
		];

		try {
			const response = await fetch(this.baseUrl, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${this.apiKey}`,
				},
				body: JSON.stringify({
					model: "gpt-4o-mini", // ✅ Using gpt-4o-mini
					messages,
					max_tokens: 1000,
					temperature: 0.7,
				}),
			});

			if (!response.ok) {
				const error = await response.text();
				console.log(`OpenAI API error: ${error}`);
				return FALLBACK_MESSAGE;
			}

			const data = (await response.json()) as OpenAIResponse;
			console.log({ data });
			return data.choices[0].message.content;
		} catch (error) {
			console.error("Error generating AI response:", error);
			throw error;
		}
	}
}
