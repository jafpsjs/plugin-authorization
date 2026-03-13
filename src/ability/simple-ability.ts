import { BaseAbility } from "./base-ability.js";
import type { AuthContext } from "#type";
import type { BaseAbilityOptions } from "./base-ability.js";

export type SimpleAbilityOptions<T extends unknown[] = []> = {
  authorize: AuthorizeFunction<T>;
} & BaseAbilityOptions;

export type AuthorizeFunction<T extends unknown[] = []> = (ctx: AuthContext, ...args: T) => Promise<boolean>;

export class SimpleAbility<T extends unknown[] = []> extends BaseAbility<T> {
  readonly #authorize: AuthorizeFunction<T>;

  public constructor(opts: SimpleAbilityOptions<T>) {
    const { authorize, description, id, name } = opts;
    super({ description, id, name });
    this.#authorize = authorize;
  }

  public async authorize(ctx: AuthContext, ...args: T): Promise<boolean> {
    return this.#authorize(ctx, ...args);
  }
}

export function ability<T extends unknown[] = []>(opts: BaseAbilityOptions, authorize: AuthorizeFunction<T>): SimpleAbility<T> {
  return new SimpleAbility({ ...opts, authorize });
}
