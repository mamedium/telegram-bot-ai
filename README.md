# Telegram Bot AI

A Telegram bot that responds to messages using OpenAI's GPT-4o-mini model, deployed as a serverless function on Vercel.

## Tech Stack

- **TypeScript** - Language
- **Fastify** - HTTP framework
- **Vercel** - Serverless deployment
- **OpenAI API** - GPT-4o-mini for chat responses
- **Telegram Bot API** - Webhook-based message handling
- **pnpm** - Package manager

## Setup

### Environment Variables

| Variable             | Description                  |
| -------------------- | ---------------------------- |
| `TELEGRAM_BOT_TOKEN` | Bot token from @BotFather     |
| `OPENAI_API_KEY`     | OpenAI API key               |
| `WEBHOOK_URL`        | Your Vercel deployment URL   |

### Install and Deploy

```bash
pnpm install

# Register the Telegram webhook
pnpm register-webhook

# Local development
pnpm dev

# Deploy to Vercel
pnpm deploy
```

## How It Works

Telegram sends incoming messages to `/api/webhook` via webhook. The handler passes the user's message to OpenAI, then sends the response back through the Telegram Bot API.
