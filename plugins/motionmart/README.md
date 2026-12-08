# motionmart (Claude Code plugin)

Adds the `motionmart-ui` skill. When you ask Claude Code for an animated component, a landing page, a website kit page or an app UI kit screen, it can look in the [Motionmart](https://motionmart.store) catalogue (`llms.txt`), give you the live demo link for each item, and add the free items to your project with the shadcn CLI (`npx shadcn@latest add https://motionmart.store/r/<name>.json`). Every item comes in React, Next.js, Vue 3, plain HTML/CSS/JS, Tailwind CSS and Motion.

The plugin reads only public pages of motionmart.store. It stores nothing and sends no data anywhere else.

Install:

```
/plugin marketplace add HubbaishRana/motionmart-free
/plugin install motionmart@motionmart
```

License: MIT.
