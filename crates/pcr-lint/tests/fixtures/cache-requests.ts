import { AzureOpenAI as FoundryClient } from "openai";
const client = new FoundryClient();
const requestId: string = "synthetic-request";
await client.responses.create({
    model: "test-model",
});
const reply = await client.chat.completions.create({
    model: "test-model",
    prompt_cache_key: `case-${requestId}`,
});
await client.responses.create({ prompt_cache_key: "stable-shard" });
await client.responses.create({ prompt_cache_key: "stable", [requestId]: "indirect" });
await client.responses.create({ ...reply });
await client.responses.create(reply);
await unrelated.responses.create({});
