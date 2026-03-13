import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import errorPlugin from "@jafps/plugin-error";
import fastify from "fastify";
import { ability } from "#ability";
import plugin from "../index.js";
import type { FastifyInstance } from "fastify";

describe("@jafps/plugin-authorization", () => {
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
      description: "A",
      id: "allow",
      name: "allow"
    }, async ctx => "id" in ctx ? ctx.id === 1 : false);

    const denyAbility = ability({
      description: "A",
      id: "deny",
      name: "deny"
    }, async ctx => "id" in ctx ? ctx.id === 2 : false);

    app.get("/allow", {
      abilities: [allowAbility],
      schema: { description: "allow" }
    }, async (_req, res) => {
      res.send({ success: true });
    });

    app.get("/deny", { abilities: [denyAbility] }, async (_req, res) => {
      res.send({ success: true });
    });
  });

  it("should return allow return", async () => {
    const result = await app.inject({
      method: "GET",
      url: "/allow"
    });
    assert.equal(result.statusCode, 200);
    assert.equal(result.json().success, true);
  });

  it("should return deny return", async () => {
    const result = await app.inject({
      method: "GET",
      url: "/deny"
    });
    assert.equal(result.statusCode, 403);
  });
});
