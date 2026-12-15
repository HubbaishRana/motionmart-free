# motionmart-connect (Claude Code plugin)

Connects Claude Code to the Motionmart MCP server at `https://motionmart.store/mcp`. After you sign in once in the browser, Claude Code can search every Motionmart pack (`search_packs`), read a pack's items (`get_pack`) and fetch an item's source in React, Next.js, Vue, HTML, Tailwind or Motion (`get_item_code`), then write the files into your project. All three tools are read-only.

Works with any Motionmart account: search every pack and fetch the free packs and the packs you bought; All-access fetches every pack. Sign-in uses OAuth 2.0 with PKCE; no key is stored in this plugin. Privacy: https://motionmart.store/privacy

Install:

```
/plugin marketplace add HubbaishRana/motionmart-free
/plugin install motionmart-connect@motionmart
```

Then run `/mcp` in Claude Code and choose Authenticate for motionmart.

License: MIT.
