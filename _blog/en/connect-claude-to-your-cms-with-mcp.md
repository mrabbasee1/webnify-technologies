---
title: "How to connect Claude to your CMS with MCP: Shopify, WordPress, Webflow and Wix"
meta_title: "Connect Claude to Your CMS With MCP: A Guide | Webnify"
description: "Step-by-step: connect Claude to Shopify, WordPress, Webflow and Wix through MCP connectors, what each connection can do and how to keep it safe."
date: 2026-12-03 12:00:00 +0100
categories: [Artificial Intelligence]
tags: [Claude, MCP, Shopify, WordPress, Webflow, Wix]
image: /assets/img/blog/cover-connect-claude-to-your-cms-with-mcp.jpg
services: [website-builder-integration, ecommerce-store-development, website-maintenance-optimization]
image_alt: "Connect Claude to your CMS cover"
---
An AI assistant that can only talk about your website is useful. One that can open the store, read the orders and draft the product page is more useful. The Model Context Protocol, or MCP, is the standard that makes this possible, and the main website platforms now support it. This guide shows how to connect Claude to each one.

Menu names change over time, so treat the steps as a map and follow the linked official pages for the current wording.

## What MCP is, in one paragraph

MCP is an open standard that lets an AI assistant use an outside system through a defined set of tools, such as "list products" or "create a blog post". The platform publishes an MCP server. You connect the assistant to it and sign in. After that, the assistant can call those tools when you ask, within the permissions you granted.

## The two ways to connect in Claude

**1. A connector from Claude's directory.** In a chat, open the plus menu, choose Connectors and add the platform. You sign in on the platform's side and choose what Claude may access.

**2. A custom connector.** If the platform gives you a remote MCP server address, go to Customize, then Connectors, choose Add and then Add custom connector. Enter a name and the server URL exactly as the platform documents it, then complete the sign-in. Custom connectors are available on every Claude plan. The free plan allows one.

Either way, you switch connectors on or off per conversation from the same plus menu.

## Shopify

Shopify lists Claude among its supported AI tools, alongside ChatGPT, Gemini, Copilot and Perplexity. You install the integration, then authorise what it can access in your store. According to Shopify's help centre, the Claude connector can build out a storefront, manage a store you own and help source products.

Start from Shopify's page on connecting AI tools, which links to the authorisation steps and to its list of considerations about what data is shared.

## WordPress

There are two cases.

**WordPress.com sites:** a WordPress.com connector is listed in Claude's directory. Add it and sign in.

**Self-hosted WordPress:** use the official MCP Adapter plugin from the WordPress AI team. It turns "abilities" registered on your site into MCP tools. It builds on the Abilities API, which arrived in WordPress 6.9.

1. Install and activate the MCP Adapter plugin.
2. In Claude Desktop, open Settings, then Developer, and edit the local MCP servers configuration.
3. For a site on the public web, add an entry that uses the remote proxy with an application password:

```json
{
  "mcpServers": {
    "wordpress-mcp-server": {
      "command": "npx",
      "args": ["-y", "@automattic/mcp-wordpress-remote@latest"],
      "env": {
        "WP_API_URL": "https://yoursite.example/wp-json/mcp/mcp-adapter-default-server",
        "WP_API_USERNAME": "your-user",
        "WP_API_PASSWORD": "your-application-password"
      }
    }
  }
}
```

4. Restart Claude Desktop and check that the server shows as running.

For a local development site, the adapter can also run through WP-CLI without a password. By default only a small set of tools is exposed. Other abilities must be marked as public by the developer, which is a sensible safety default.

Create a separate WordPress user with only the role this work needs, and generate the application password for that user, not for your main admin.

## Webflow

1. In Claude, open the plus menu, choose Connectors, then Add connector.
2. Search for Webflow and click Connect.
3. Choose the sites or Workspaces Claude may access and authorise the app.

Only Workspace owners, Workspace admins and Site managers can authorise a site. Claude can then work with CMS content, for example drafting a blog post, creating the Collection item and publishing it if you choose. By default it asks for approval before each action.

## Wix

Wix has a built-in connector in Claude's directory, which is the simplest route. For other tools, Wix documents a remote server at `https://mcp.wix.com/mcp`, where you sign in with your Wix account. Through it an assistant can search Wix documentation, call APIs on your sites and manage sites.

## Other platforms

If your platform is not listed in Claude's directory, check its developer documentation for an MCP server address and add it as a custom connector. If it has none, a connection is not possible yet without custom development.

## Keeping it safe

A connector acts with your permissions, so treat it like a new staff account.

- **Give the least access that does the job.** One site, not the whole workspace. An editor role, not an administrator.
- **Keep approvals on.** Let Claude ask before it changes anything, at least until you trust the workflow.
- **Work on drafts.** Use an unpublished theme, a staging site or draft content, and publish yourself.
- **Back up first** on platforms where changes are hard to undo.
- **Only connect servers you trust.** Custom connectors are not verified by Anthropic, and content from a connected system can contain instructions meant to mislead an assistant.
- **Review and remove.** Check connected apps on the platform side every few months and remove what you no longer use.

## What it is good for

Bulk content updates, product data clean-up, reports that pull from orders and analytics, first drafts of pages and posts, and checking a theme for errors. A person should still review anything that customers will see or that changes prices and stock.

## Sources

- [Claude Help Center: custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- [Shopify Help Center: connecting your store to AI tools](https://help.shopify.com/en/manual/apps/connecting-ai-tools)
- [WordPress Developer Blog: introducing the MCP Adapter](https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/)
- [Webflow Help Center: connect Claude to Webflow](https://help.webflow.com/hc/en-us/articles/52637346869779-Connect-Claude-to-Webflow)
- [Wix Developers: about the Wix MCP](https://dev.wix.com/docs/api-reference/articles/wix-mcp/about-the-wix-mcp)
