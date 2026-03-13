import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ability, SimpleAbility } from "../simple-ability.js";
import type { AuthContext } from "#type";

describe("SimpleAbility", () => {
  it("should return metadata", async () => {
    const ability = new SimpleAbility({
      async authorize(_ctx: AuthContext, ...args: [boolean]): Promise<boolean> {
        return args[0];
      },
      description: "Ability for testing",
      id: "test",
      name: "Test"
    });
    assert.equal(ability.id, "test");
    assert.equal(ability.name, "Test");
    assert.equal(ability.description, "Ability for testing");
    assert.equal(await ability.authorize({}, true), true);
  });
});

describe("ability", () => {
  it("should return metadata", async () => {
    const a = ability({
      description: "Ability for testing",
      id: "test",
      name: "Test"
    }, async (_ctx, ...args: [boolean]) => args[0]);
    assert.equal(a.id, "test");
    assert.equal(a.name, "Test");
    assert.equal(a.description, "Ability for testing");
    assert.equal(await a.authorize({}, true), true);
  });
});
