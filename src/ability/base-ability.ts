import { Type } from "typebox";
import Value from "typebox/value";
import type { Static } from "typebox";
import type { AuthContext } from "#type";

const optionsSchema = Type.Object({
  description: Type.String({ minLength: 1 }),
  id: Type.String({ minLength: 1 }),
  name: Type.String({ minLength: 1 })
});

export type BaseAbilityOptions = Static<typeof optionsSchema>;

export abstract class BaseAbility<T extends unknown[] = []> {
  readonly #id: string;
  readonly #description: string;
  readonly #name: string;

  public constructor(opts: BaseAbilityOptions) {
    Value.Assert(optionsSchema, opts);
    this.#description = opts.description;
    this.#id = opts.id;
    this.#name = opts.name;
  }

  /**
   * Description for this ability.
   */
  public get description(): string {
    return this.#description;
  }

  /**
   * Unique identifier for this ability.
   */
  public get id(): string {
    return this.#id;
  }

  /**
   * Human-readable name for this ability.
   */
  public get name(): string {
    return this.#name;
  }

  public abstract authorize(ctx: AuthContext, ...args: T): Promise<boolean>;
}
