import type { FastifyRequest } from "fastify";
import type { BaseAbility } from "#ability";

export async function allow<T extends unknown[], U extends BaseAbility<T>>(this: FastifyRequest, ability: U, ...args: T): Promise<boolean> {
  return await ability.authorize(this.authContext, ...args);
}
