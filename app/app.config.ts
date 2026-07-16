import { APP_IDENTITY } from "~~/constants";
import { getIcon } from "#layers/docus-plus/shared/utils/icons";

export default defineAppConfig({
  statusPage: "https://kuma.onderwijsin.nl/status/onderwijsregio",

  seo: {
    title: APP_IDENTITY.siteTitle,
    description: APP_IDENTITY.siteDescription
  },

  newsletter: {
    title: "Keep in touch with the latest",
    description: "Sign up for our monthly deep dives - straight to your inbox."
  },

  toc: {
    // Add a bottom section to the table of contents
    bottom: {
      title: "Further Reading",
      links: [
        {
          icon: getIcon("changelog"),
          label: "Changelog",
          to: "/changelog"
        },
        {
          icon: getIcon("code"),
          label: "View Source",
          to: "https://github.com/onderwijsin/onderwijsregio-api-docs",
          target: "_blank"
        }
      ]
    }
  },
  assistant: {
    // Categorized conversation starters to display when chat is empty
    faqQuestions: [
      {
        category: "Getting started",
        items: [
          "What should I know before using the API?",
          "How do I use the sandbox environment safely?",
          "Where can I inspect available custom field schemas?"
        ]
      },
      {
        category: "Authentication",
        items: [
          "How do I authenticate requests to the API?",
          "How do I create and manage API access keys?",
          "When should I use a candidate session token?"
        ]
      },
      {
        category: "Candidates",
        items: [
          "How do I submit a new candidate profile?",
          "How can I find existing candidate profiles?",
          "How do I update candidate data or interactions?"
        ]
      },
      {
        category: "Mutations",
        items: [
          "How do I combine changes in one mutation request?",
          "How do I verify a mutation callback signature?",
          "How do I upload an attachment for a candidate?"
        ]
      }
    ]
  },

  ui: {
    colors: {
      primary: "orange",
      secondary: "purple",
      neutral: "zinc"
    }
  }
});
