import OpenAI from "openai";
const client = new OpenAI();
await client.responses.create({ "prompt_cache_key": "stable-user_id-label" });
const prompt_cache_key = "tenant-neutral-shard";
await client.responses.create({ prompt_cache_key });
// await client.responses.create({ model: "example" });
await datastore.items.create({});

function unrelatedScope(client) {
    client.responses.create({});
}
