import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import errorPlugin from "@jafps/plugin-error";
import fastify from "fastify";
import { ability } from "#ability";
import plugin from "../../index.js";
import type { FastifyInstance } from "fastify";

describe("allow", () => {
  let app: FastifyInstance;

  before(async () => {
    app = await fastify();
    await app.register(errorPlugin);
    await app.register(plugin, {
      async resolveAuthContext() {
        return { id: 1 };
      }
    });
    const allowAbility = ability({
      description: "Ability for testing",
      id: "test",
      name: "Test"
    }, async (_ctx, ...args: [boolean]) => args[0]);

    app.get("/allow", { }, async (req, res) => {
      res.send({ success: await req.allow(allowAbility, true) });
    });
  });

  it("should return true", async () => {
    const result = await app.inject({
      method: "GET",
      url: "/allow"
    });
    assert.equal(result.statusCode, 200);
    assert.equal(result.json().success, true);
  });
});
