import fp from "fastify-plugin";
import { allow, deny } from "#function";
import { onRouteHandler, preValidationHandler } from "#hook";
import type { RouteAbility } from "#ability";
import type { AuthContext } from "#type";


export type AuthorizationPluginOptions = {
};

export const name = "@jafps/plugin-authorization";

export default fp<AuthorizationPluginOptions>(
  async app => {
    app.decorateRequest("authContext", {});
    app.decorateRequest("allow", allow);
    app.decorateRequest("deny", deny);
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

export type * from "#type";

declare module "fastify" {
  interface RouteShorthandOptions {
    abilities?: RouteAbility[];
  }

  interface FastifyContextConfig {
    abilities?: RouteAbility[];
  }

  interface FastifyRequest {
    allow: OmitThisParameter<typeof allow>;
    authContext: AuthContext;
    deny: OmitThisParameter<typeof deny>;
  }
}
