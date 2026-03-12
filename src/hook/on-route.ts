import type {} from "@jafps/plugin-openapi";
import type { onRouteHookHandler } from "fastify";

export const onRouteHandler: onRouteHookHandler = async function (opts) {
  opts.config ??= {};
  opts.config.abilities = opts.abilities;
  const abilities = opts.abilities ?? [];
  if (abilities.length <= 0) {
    return;
  }
  opts.schema ??= {};
  if (opts.method === "HEAD" || opts.method === "head") {
    return;
  }
  const description = `Require the following permission(s):${abilities.map(ability => `\n* \`${ability.name}`)}\``;
  if (opts.schema.description) {
    opts.schema.description += `\n\n${description}`;
  } else {
    opts.schema.description = description;
  }
};
