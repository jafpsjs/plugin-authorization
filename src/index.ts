import fp from "fastify-plugin";
import { allow, deny } from "#function";
import { onRouteHandler, preValidationHandler } from "#hook";
import type { FastifyRequest } from "fastify";
import type { BaseAbility } from "#ability";
import type { AuthContext } from "#type";


export type AuthorizationPluginOptions = {
  resolveAuthContext: (req: FastifyRequest) => Promise<AuthContext>;
};

export const name = "@jafps/plugin-authorization";

export default fp<AuthorizationPluginOptions>(
  async (app, opts) => {
    const { resolveAuthContext } = opts;
    app.decorateRequest("authContext", null as unknown as AuthContext);
    app.decorateRequest("allow", allow);
    app.decorateRequest("deny", deny);
    app.addHook("preValidation", async req => {
      req.authContext = await resolveAuthContext(req);
    });
    app.addHook("preValidation", preValidationHandler);
    app.addHook("onRoute", onRouteHandler);
  },
  {
    decorators: {},
    dependencies: ["@jafps/plugin-error"],
    fastify: "5.x",
    name
  }
);

/* node:coverage disable */
export type * from "#type";

declare module "fastify" {
  interface RouteShorthandOptions {
    abilities?: BaseAbility[];
  }

  interface FastifyContextConfig {
    abilities?: BaseAbility[];
  }

  interface FastifyRequest {
    allow: OmitThisParameter<typeof allow>;
    authContext: AuthContext;
    deny: OmitThisParameter<typeof deny>;
  }
}
