<h1 align="center">WhatsVirtualia API</h1>

<div align="center">

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](./LICENSE)
[![Documentation](https://img.shields.io/badge/Documentation-Official-green)](https://doc.whatsvirtualia.com)

</div>

<div align="center"><img src="./public/images/cover.png"></div>

## WhatsVirtualia API

WhatsVirtualia API is a powerful REST API for WhatsApp communication that supports multiple providers and integrations. Built with Node.js, TypeScript, and Express.js, it provides a comprehensive platform for messaging services in a multi-tenant architecture.

## Types of Connections

WhatsVirtualia API supports multiple types of connections to WhatsApp:

- *WhatsApp API - Baileys*:
  - A free API based on WhatsApp Web, leveraging the [Baileys library](https://github.com/WhiskeySockets/Baileys).
  - This connection type allows control over WhatsApp Web functionalities through a RESTful API, suitable for multi-service chats, service bots, and other WhatsApp-integrated systems.

- *WhatsApp Cloud API*:
  - The official API provided by Meta (formerly Facebook).
  - This connection type offers a robust and reliable solution designed for businesses needing higher volumes of messaging and better integration support.
  - The Cloud API supports features such as end-to-end encryption, advanced analytics, and more comprehensive customer service tools.

## Integrations

WhatsVirtualia API supports various integrations to enhance its functionality:

- [Typebot](https://typebot.io/): Build conversational bots with trigger management.
- [Chatwoot](https://www.chatwoot.com/): Customer service integration.
- [RabbitMQ](https://www.rabbitmq.com/): Event messaging via RabbitMQ.
- [Apache Kafka](https://kafka.apache.org/): Real-time event streaming.
- [Amazon SQS](https://aws.amazon.com/sqs/): Event messaging via SQS.
- [Socket.io](https://socket.io/): WebSocket events.
- [Dify](https://dify.ai/): AI integration with multiple agents.
- [OpenAI](https://openai.com/): AI capabilities including audio-to-text conversion.
- Amazon S3 / Minio: Media file storage.

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL or MySQL
- Redis (optional, for caching)

### Installation

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:deploy

# Start development server
npm run dev:server
```

### Production

```bash
# Build
npm run build

# Start
npm run start:prod
```

## Docker

```bash
docker-compose up -d
```

## Telemetry Notice

To continuously improve our services, we have implemented telemetry that collects data on the routes used and the version of the API in use. No sensitive or personal data is collected during this process.

## Security

- **[Security Policy](./SECURITY.md)**: Guidelines for reporting security vulnerabilities
- **Security Contact**: contacto@whatsvirtualia.com

## License

WhatsVirtualia API is licensed under the Apache License 2.0.

Please contact contacto@whatsvirtualia.com to inquire about licensing matters.

© 2025 WhatsVirtualia
