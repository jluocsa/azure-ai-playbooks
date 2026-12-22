import OpenAI from "openai";
const client = new OpenAI();
await client.responses.create({ model: "test-model" });
