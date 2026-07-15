import { varlockVitePlugin } from "@varlock/vite-integration";
import { APP_IDENTITY } from "./constants";

export default defineNuxtConfig({
  extends: ["@onderwijsin/docus-plus"],

  components: [
    {
      path: "~/components",
      pathPrefix: false
    }
  ],

  vite: {
    plugins: [varlockVitePlugin({ ssrInjectMode: "auto-load" })]
  },

  site: {
    name: APP_IDENTITY.siteTitle,
    description: APP_IDENTITY.siteDescription
  },

  mcp: {
    name: "Onderwijsregio API Docs Public MCP",
    description:
      "Read-only public content discovery for Onderwijsregio API Documentation, including guides, tutorials, and API reference materials."
  },

  scalar: {
    metaData: {
      title: APP_IDENTITY.siteTitle
    },
    slug: "onderwijsregio-api-v2"
  },

  routeRules: {
    "/guide": {
      redirect: "/"
    },
    "/guide/**": {
      redirect: "/**"
    }
  }
});
