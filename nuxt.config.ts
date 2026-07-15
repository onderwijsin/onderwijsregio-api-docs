import { varlockVitePlugin } from "@varlock/vite-integration";
import { APP_IDENTITY } from "./constants";
import { joinURL } from "ufo";

function buildOpenApiUrl(path: string) {
  return joinURL(process.env.NUXT_PUBLIC_SITE_URL, path);
}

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
    slug: "onderwijsregio-api-v2",
    configurations: [
      {
        title: "v2.0.0",
        url: buildOpenApiUrl("/openapi/2.0.0.json"),
        pathRouting: {
          basePath: "/2.0.0"
        }
      },
      {
        title: "v1.1.0",
        url: buildOpenApiUrl("/openapi/1.1.0.json"),
        pathRouting: {
          basePath: "/1.1.0"
        },
        badge: {
          label: "deprecated",
          color: "neutral",
          variant: "soft",
          size: "xs"
        }
      },
      {
        title: "v1.0.0",
        url: buildOpenApiUrl("/openapi/1.0.0.json"),
        pathRouting: {
          basePath: "/1.0.0"
        },
        badge: {
          label: "deprecated",
          color: "neutral",
          variant: "soft",
          size: "xs"
        }
      }
    ]
  },

  routeRules: {
    "/guide": {
      redirect: "/"
    },
    "/guide/**": {
      redirect: "/**"
    },
    "/guide/getting-started": {
      redirect: "/getting-started/introduction"
    },
    "/guide/sandbox-environment": {
      redirect: "/getting-started/sandbox-environment"
    },
    "/guide/schema": {
      redirect: "/getting-started/schema"
    },
    "/guide/authentication/**": {
      redirect: "/authentication/**"
    },
    "/guide/mutations/**": {
      redirect: "/mutations/**"
    },
    "/guide/candidates/**": {
      redirect: "/candidates/**"
    },
    "/guide/troubleshooting": {
      redirect: "/misc/troubleshooting"
    },
    "/guide/migration-guide": {
      redirect: "/misc/migration-guide"
    },
    "/guide/compliance": {
      redirect: "/misc/compliance"
    },

    "/version-1/api-reference": {
      redirect: "/api-reference"
    },
    "/version-1/guide/getting-started": {
      redirect: "/version-1/getting-started"
    },
    "/version-1/guide/authentication": {
      redirect: "/version-1/authentication"
    },
    "/version-1/guide/schema": {
      redirect: "/version-1/schema"
    },
    "/version-1/guide/submitting-a-candidate": {
      redirect: "/version-1/submitting-a-candidate"
    },
    "/version-1/guide/troubleshooting": {
      redirect: "/version-1/troubleshooting"
    },
    "/version-1/guide/changelog": {
      redirect: "/changelog"
    },
    "/version-1/guide/changelog/**": {
      redirect: "/changelog"
    }
  }
});
