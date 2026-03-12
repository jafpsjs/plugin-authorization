import { HttpError } from "@jafps/plugin-error/http";
import type { preValidationAsyncHookHandler } from "fastify";

export const preValidationHandler: preValidationAsyncHookHandler = async function (req) {
  const { abilities = [] } = req.routeOptions.config;
  if (abilities.length <= 0) {
    return;
  }
  for (const ability of abilities) {
    if (!await ability.authorize(req.authContext)) {
      throw HttpError.forbidden();
    }
  }
};
