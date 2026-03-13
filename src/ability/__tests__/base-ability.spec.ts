import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BaseAbility } from "../base-ability.js";
import type { AuthContext } from "#type";

class TestAbility extends BaseAbility<[boolean]> {
  public constructor() {
    super({
      description: "Ability for testing",
      id: "test",
      name: "Test"
    });
  }

  public async authorize(_ctx: AuthContext, ...args: [boolean]): Promise<boolean> {
    return args[0];
  }
}

describe("BaseAbility", () => {
  it("should return metadata", async () => {
    const ability = new TestAbility();
    assert.equal(ability.id, "test");
    assert.equal(ability.name, "Test");
    assert.equal(ability.description, "Ability for testing");
    assert.equal(await ability.authorize({}, true), true);
  });
});
