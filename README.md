# Free animated UI components, website templates and app UI kits from Motionmart

72 free components, 9 website and landing page templates and 4 mobile app UI kits in React, Next.js, Vue 3 and plain HTML. MIT licensed, for personal, commercial and client work.

### Free website templates

- [Feedline](https://github.com/HubbaishRana/feedline-social-media-agency-website): social media agency website template. Five complete pages: Agency, Work, Services, How we work and Contact.
- [Halo](https://github.com/HubbaishRana/halo-portfolio-website-template): portfolio website template. Five complete pages: Home, Work, Case study, About and Contact.
- [Mise](https://github.com/HubbaishRana/mise-restaurant-website-template): restaurant website template. Five complete pages: Home, Menu, Reserve, The room and Visit.
- [Morrow](https://github.com/HubbaishRana/morrow-design-studio-website-template): design studio website template. Five complete pages: Studio, Work, Case study, Services and Contact.
- [Negative](https://github.com/HubbaishRana/negative-photography-portfolio-website): photography portfolio website template. Six complete pages: Home, Work, a series, About, Commissions and Contact.
- [Signpost](https://github.com/HubbaishRana/signpost-link-in-bio-template): link-in-bio page template. Five complete pages: the public page, Editor, Analytics, Templates, and Settings and publish.
- [Studio](https://github.com/HubbaishRana/studio-website-template): agency and freelancer website template. Five complete pages: Home, Work, Case study, About and Contact.
- [Vow](https://github.com/HubbaishRana/vow-wedding-website-template): wedding planner and photographer website template. Five complete pages: Home, Weddings, Services, Journal and Enquire.
- [Prism](https://github.com/HubbaishRana/prism-3d-landing-page): 3D landing page template. One complete landing page in eight sections.

### Free app UI kits

- [Encore](https://github.com/HubbaishRana/encore-music-streaming-app-ui): music streaming app UI kit. Eleven screens, from the player and synced lyrics to the queue, search, library and a shared listening session.
- [Fortnight](https://github.com/HubbaishRana/fortnight-calendar-app-ui): calendar app UI kit. Twelve screens, including Day, Week, Month, Schedule, New event, Find a time and Time zones.
- [Kip](https://github.com/HubbaishRana/kip-sleep-tracker-app-ui): sleep tracker app UI kit. Twelve screens, including Today, Last night, Readiness, Heart, Trends, Bedtime and a lock screen.
- [Sky](https://github.com/HubbaishRana/sky-weather-app-ui): weather app UI kit. Eight screens: Welcome, Today, Hourly, 10 days, Radar, Places, Sun and moon, and Storm alert.

### Free component packs

- [Synapse](https://github.com/HubbaishRana/synapse-ai-ui-components): AI chat and voice UI components. Six components: Voice Orb, Prompt Box, Stream Text, Model Picker, Usage Meter and Thinking Steps.
- [Seek](https://github.com/HubbaishRana/seek-command-palette): command palette and search components. Eight components on one fuzzy matcher, including a ⌘K command palette, autocomplete, filter chips and faceted filters.
- [Boba](https://github.com/HubbaishRana/boba-bubble-tea-ui-components): bubble tea UI components. Seven components: a button, a quantity stepper, a progress bar, a loader, a slider, a rating and a colour picker.
- [Betta](https://github.com/HubbaishRana/betta-fish-ui-components): betta fish UI components. Six components: a loader, a button, a notification badge, an avatar generator, a progress bar and a toggle.
- [Stanza](https://github.com/HubbaishRana/stanza-text-editor-components): text editor components. Five components: Rich Text Editor, Markdown Editor, Mention Input, Emoji Picker and Autosize Textarea.
- [Chassis](https://github.com/HubbaishRana/chassis-app-layout-components): app layout components. Five components: Navbar, Resizable Panels, File Manager, Scroll Progress and Action Sheet.
- [Reckon](https://github.com/HubbaishRana/reckon-calculator-components): calculator and timer components. Five components: Loan Calculator, ROI Calculator, Compound Interest, Password Generator and Pomodoro Timer.

Each link opens that kit's own repository. The same files are in this one, with 30 single components on top.

## Start with one: Voice Orb

[![Voice Orb moving through idle, listening, thinking and speaking](media/voice-orb.gif)](https://motionmart.store/p/synapse/voice-orb)

**Voice Orb** is an orb for voice assistants that moves with your voice. It ripples with the real loudness of your microphone, swirls while it thinks and pulses while it speaks. One canvas, no dependencies, MIT licence.

[Try it with your own voice](https://motionmart.store/p/synapse/voice-orb) (no account needed), or add it to a React project that uses shadcn/ui:

```bash
npx shadcn@latest add https://motionmart.store/r/voice-orb.json
```

```tsx
import { useRef, useState } from 'react';
import VoiceOrb from '@/components/motionmart/synapse/VoiceOrb';
import type { VoiceOrb as OrbApi } from '@/components/motionmart/synapse/voice-orb';

export default function Assistant() {
  const orb = useRef<OrbApi>(null);
  const [state, setState] = useState<'idle' | 'listening'>('idle');

  async function talk() {
    // Asks for the microphone. Returns false if the user says no.
    if (await orb.current?.startMic()) setState('listening');
  }

  return (
    <>
      <VoiceOrb ref={orb} state={state} size={220} accent="#9d8cff" />
      <button onClick={talk}>Talk</button>
    </>
  );
}
```

Playing your own audio? Call `orb.current.setLevel(0 to 1)` instead of using the microphone.

## What is in here

72 components, 8 website kits, 1 3D landing page and 4 app UI kits, all under the MIT licence. Use them in personal, commercial and client work.

Every folder holds one item: a framework-free TypeScript core, thin React and Vue wrappers, and an `index.html` with its compiled `.js`. To run a plain HTML version, serve the folder (`npx serve`) and open it. The store also gives each item as Next.js, Tailwind CSS and Motion code.

- [Single components](#single-components)
- [Synapse](#synapse): The interface pieces every AI product needs.
- [Seek](#seek): Search and command palette components that show exactly what matched.
- [Boba](#boba): Components made of bubble tea: a button that pokes the lid, a pearl stepper, a sip progress bar, a shaker loader, a sugar slider, a pearl rating and a flavour picker.
- [Betta](#betta): Betta fish components: a swimming loader, a feed button, a bubble nest badge, a fin avatar generator, a filling bowl progress bar and a flare toggle.
- [Stanza](#stanza): Writing and editing components: a rich text editor, a Markdown editor, a mention input, an emoji picker and an autosize textarea.
- [Chassis](#chassis): The frame of an app: a navbar, resizable panels, a file manager, reading progress with a table of contents and an action sheet.
- [Reckon](#reckon): Calculators and timers that do the maths properly: loan, ROI and compound interest calculators, a password generator and a pomodoro timer.
- [Feedline](#feedline): A social media agency website with client feeds you can scroll and compare.
- [Halo](#halo): A portfolio where your name glows behind your head.
- [Mise](#mise): A restaurant website template where the reservation knows the kitchen: pick a sitting and the room plan shows where you sit.
- [Morrow](#morrow): A design studio website in five pages, built from liquid bento tiles.
- [Negative](#negative): A photographer’s portfolio on a contact sheet: move the loupe, circle a frame, and it opens full size.
- [Signpost](#signpost): A link-in-bio page template with its own live editor: drag blocks, switch themes and watch the page restyle beside you.
- [Studio](#studio): A complete five-page studio website, with motion on every page.
- [Vow](#vow): A wedding planner and photographer website whose albums turn like real pages.
- [Prism](#prism): A 3D landing page where light splits through real glass.
- [Encore](#encore): A music streaming app where the player is a record drawn from the song.
- [Fortnight](#fortnight): A calendar you pinch like paper: the day stretches to quarter hours, free time labels itself, and a clash shows before you make it.
- [Kip](#kip): A sleep and recovery app for a smart ring, where every number comes from one real night.
- [Sky](#sky): A weather app whose background is the real sky.

## Single components

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Morph Cursor](components/morph-cursor) | The dot springs into the exact shape and corner radius of whatever you point at, as a soft highlight behind it, and the element leans toward your hand. | [Open](https://motionmart.store/p/caret/morph-cursor) | `npx shadcn@latest add https://motionmart.store/r/morph-cursor.json` |
| [Split Flap](components/split-flap) | Letters flip on their own hinges through the alphabet, like an airport departures board, until the word lands. | [Open](https://motionmart.store/p/kinetic-type/split-flap) | `npx shadcn@latest add https://motionmart.store/r/split-flap.json` |
| [Toast Stack](components/toast-stack) | A new toast drops onto the pile and lands with a bounce; flick one sideways and it is thrown off, turning as it falls, while the rest slide up. | [Open](https://motionmart.store/p/herald/toast-stack) | `npx shadcn@latest add https://motionmart.store/r/toast-stack.json` |
| [Folder Tabs](components/folder-tabs) | The chosen kraft folder rises out of the stack while the folders in front dip to make room, then drops in at the front. | [Open](https://motionmart.store/p/folio/folder-tabs) | `npx shadcn@latest add https://motionmart.store/r/folder-tabs.json` |
| [Typing Dots](components/typing-dots) | Every keystroke sends a wave through the dots, so bursts dance and pauses settle into "thinking"; type in the box and they follow your own rhythm. | [Open](https://motionmart.store/p/chatter/typing-dots) | `npx shadcn@latest add https://motionmart.store/r/typing-dots.json` |
| [Gyroscope Loader](components/gyroscope-loader) | A spinning gyroscope balanced on a tower leans, precesses and nods; every ring is a true 3D circle and its shadow sweeps round the floor. | [Open](https://motionmart.store/p/interlude/gyroscope-loader) | `npx shadcn@latest add https://motionmart.store/r/gyroscope-loader.json` |
| [Magnetic Button](components/magnetic-button) | The button pulls toward your cursor before you reach it; the label travels further than the body. | [Open](https://motionmart.store/p/hover-fx/magnetic-button) | `npx shadcn@latest add https://motionmart.store/r/magnetic-button.json` |
| [Menu Icon](components/menu-icon) | The outer bars slide together and only cross once they meet, knocking the middle bar out to the side. | [Open](https://motionmart.store/p/fidget/menu-icon) | `npx shadcn@latest add https://motionmart.store/r/menu-icon.json` |
| [File Upload](components/file-upload) | Drop files and each one is loaded into a capsule that rides up the glass tube as it uploads: its height is the real progress, and when the upload finishes it lands in the receiver with a bump. | [Open](https://motionmart.store/p/airpost/file-upload) | `npx shadcn@latest add https://motionmart.store/r/file-upload.json` |
| [Date Picker](components/date-picker) | A date field that opens a calendar: the selected day hops to the next one you pick with a little squash, months slide in from the side you go, and the whole grid works from the keyboard. | [Open](https://motionmart.store/p/daybook/date-picker) | `npx shadcn@latest add https://motionmart.store/r/date-picker.json` |
| [Goo Menu](components/goo-menu) | Opening squeezes droplets out of the main blob that stretch, separate and settle into action buttons. | [Open](https://motionmart.store/p/goo/goo-menu) | `npx shadcn@latest add https://motionmart.store/r/goo-menu.json` |
| [Glass Dock](components/glass-dock) | The active tab is a drop of liquid that stretches toward your tap, leaves a trailing drop and wobbles into place. | [Open](https://motionmart.store/p/liquid-glass/glass-dock) | `npx shadcn@latest add https://motionmart.store/r/glass-dock.json` |
| [Copy Button](components/copy-button) | Press Copy and a slip with the code lifts off the field, arcs over and drops into the clipboard, whose paper fills with lines and a check. | [Open](https://motionmart.store/p/ditto/copy-button) | `npx shadcn@latest add https://motionmart.store/r/copy-button.json` |
| [Avatar Upload](components/avatar-upload) | The new photo is hooked off the desk, lifted into the round frame and punched into a circle; the old one drops out. | [Open](https://motionmart.store/p/hoist/avatar-upload) | `npx shadcn@latest add https://motionmart.store/r/avatar-upload.json` |
| [Odometer](components/odo-meter) | Every digit is a wheel that carries like a gear: small changes tick over, a big jump spins the low wheels into a blur and the row settles. | [Open](https://motionmart.store/p/odo/odo-meter) | `npx shadcn@latest add https://motionmart.store/r/odo-meter.json` |
| [Color Picker](components/color-picker) | Switch to OKLCH and the square becomes lightness against chroma for that hue, drawn pixel by pixel, with the edge of the sRGB gamut as a line; turn the hue and the edge reshapes. | [Open](https://motionmart.store/p/pigment/color-picker) | `npx shadcn@latest add https://motionmart.store/r/color-picker.json` |
| [Heat Calendar](components/heat-calendar) | Touch any day and a ripple spreads across the grid, every square lifting by its distance from you. | [Open](https://motionmart.store/p/signal/heat-calendar) | `npx shadcn@latest add https://motionmart.store/r/heat-calendar.json` |
| [Code Block](components/code-block) | Step through a file: the highlight band slides down to each step's lines and stretches to fit them while the note changes underneath. | [Open](https://motionmart.store/p/mono/code-block) | `npx shadcn@latest add https://motionmart.store/r/code-block.json` |
| [Spring Select](components/spring-select) | The list unrolls up and down at once from the option you have, which stays right over the button; options arrive by distance. | [Open](https://motionmart.store/p/unfurl/spring-select) | `npx shadcn@latest add https://motionmart.store/r/spring-select.json` |
| [Snap Bottom Sheet](components/snap-sheet) | A sheet that rests at peek, half and full, follows the finger, rubber-bands at the ends and projects your flick to pick a height. | [Open](https://motionmart.store/p/threshold/snap-sheet) | `npx shadcn@latest add https://motionmart.store/r/snap-sheet.json` |
| [Slash Menu](components/slash-menu) | Type "/" and a block menu opens; the highlight springs between rows and past ones the filter removes. | [Open](https://motionmart.store/p/toolbelt/slash-menu) | `npx shadcn@latest add https://motionmart.store/r/slash-menu.json` |
| [Live Cursors](components/live-cursors) | Named cursors glide over a shared document on curved, slightly overshooting paths, tap where they land and dim when their owner goes idle. | [Open](https://motionmart.store/p/presence/live-cursors) | `npx shadcn@latest add https://motionmart.store/r/live-cursors.json` |
| [Agent Task List](components/agent-tasks) | Each step fills a progress line, writes what it did, opens to show its edits and can be undone. | [Open](https://motionmart.store/p/muse/agent-tasks) | `npx shadcn@latest add https://motionmart.store/r/agent-tasks.json` |
| [Slot OTP](components/slot-otp) | Digits drop into their slots and bounce; paste cascades; a wrong code shakes the row and pops the digits out, a right one closes the gaps so the slots fuse into one pill with a tick. | [Open](https://motionmart.store/p/latch/slot-otp) | `npx shadcn@latest add https://motionmart.store/r/slot-otp.json` |
| [Credit Card Input](components/credit-card-input) | A card fills in digit by digit as you type, takes the colour and grouping of the brand it reads from the first digits, follows the field you are in with a gliding outline and turns over to show where the security code goes. | [Open](https://motionmart.store/p/intake/credit-card-input) | `npx shadcn@latest add https://motionmart.store/r/credit-card-input.json` |
| [Streak Calendar](components/streak-calendar) | Days you showed up are linked like a chain; check in and a gem flies into today and a new link grows. | [Open](https://motionmart.store/p/questline/streak-calendar) | `npx shadcn@latest add https://motionmart.store/r/streak-calendar.json` |
| [Card Assemble](components/card-assemble) | The cover block grows to the cover, bars land on the wrapped title and excerpt, the circle becomes the avatar, then each bar wipes off. | [Open](https://motionmart.store/p/scaffold/card-assemble) | `npx shadcn@latest add https://motionmart.store/r/card-assemble.json` |
| [Mode Toggle](components/mode-toggle) | The sun’s rays fold in and it becomes a moon while dark mode opens over the page from the toggle. | [Open](https://motionmart.store/p/livery/mode-toggle) | `npx shadcn@latest add https://motionmart.store/r/mode-toggle.json` |
| [Cookie Consent](components/cookie-consent) | A cookie banner with a real iced cookie on it: accept and the cookie is eaten in three scalloped bites, crumbs falling, bouncing and settling under it; reject and it is put away. | [Open](https://motionmart.store/p/crumb/cookie-consent) | `npx shadcn@latest add https://motionmart.store/r/cookie-consent.json` |
| [Kanban Board](components/kanban-board) | Pick a card up and it tilts with the swing of your hand while the cards below part to make room; drop it and it settles into its slot. Space, arrows and Space do the same from the keyboard, and every move is announced. | [Open](https://motionmart.store/p/docket/kanban-board) | `npx shadcn@latest add https://motionmart.store/r/kanban-board.json` |

## Synapse

[![Synapse preview](https://motionmart.store/og/synapse.jpg)](https://motionmart.store/p/synapse)

Component pack. The interface pieces every AI product needs.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Voice Orb](synapse/voice-orb) | A living orb of light that ripples with your actual voice, swirls while thinking and pulses while speaking. | [Open](https://motionmart.store/p/synapse/voice-orb) | `npx shadcn@latest add https://motionmart.store/r/voice-orb.json` |
| [Prompt Box](synapse/prompt-box) | While the assistant thinks, light travels around the border and the send button turns into stop. | [Open](https://motionmart.store/p/synapse/prompt-box) | `npx shadcn@latest add https://motionmart.store/r/prompt-box.json` |
| [Stream Text](synapse/stream-text) | Answers resolve word by word out of a soft blur, led by a glowing caret. | [Open](https://motionmart.store/p/synapse/stream-text) | `npx shadcn@latest add https://motionmart.store/r/stream-text.json` |
| [Model Picker](synapse/model-picker) | The menu unfolds option by option and a soft highlight glides between them on a spring. | [Open](https://motionmart.store/p/synapse/model-picker) | `npx shadcn@latest add https://motionmart.store/r/model-picker.json` |
| [Usage Meter](synapse/usage-meter) | A bar of flowing light that springs to new values, warms near the limit and pulses when full. | [Open](https://motionmart.store/p/synapse/usage-meter) | `npx shadcn@latest add https://motionmart.store/r/usage-meter.json` |
| [Thinking Steps](synapse/thinking-steps) | The current step shimmers; when it finishes, its check draws and light runs down to the next. | [Open](https://motionmart.store/p/synapse/thinking-steps) | `npx shadcn@latest add https://motionmart.store/r/thinking-steps.json` |

## Seek

[![Seek preview](https://motionmart.store/og/seek.jpg)](https://motionmart.store/p/seek)

Component pack. Search and command palette components that show exactly what matched.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Command Palette](seek/command-palette) | Opens on ⌘K with a short drop; results ink in exactly the letters that matched, the highlight glides between rows, and › commands slide in a second page. | [Open](https://motionmart.store/p/seek/command-palette) | `npx shadcn@latest add https://motionmart.store/r/command-palette.json` |
| [Ink Autocomplete](seek/ink-autocomplete) | Suggestions rise in with the matched letters inked by a sweep, and the best match appears as a ghost completion you take with Tab. | [Open](https://motionmart.store/p/seek/ink-autocomplete) | `npx shadcn@latest add https://motionmart.store/r/ink-autocomplete.json` |
| [Fold Chips](seek/fold-chips) | Chips that never overflow: extras tuck behind each other into a "+3" counter that fans them back out, and the result count rolls as you remove one. | [Open](https://motionmart.store/p/seek/fold-chips) | `npx shadcn@latest add https://motionmart.store/r/fold-chips.json` |
| [Scan Results](seek/scan-results) | Results slide to their new rank as the query changes while a scanning light passes down the list, inking the matched words as it reaches them. | [Open](https://motionmart.store/p/seek/scan-results) | `npx shadcn@latest add https://motionmart.store/r/scan-results.json` |
| [Recent Searches](seek/recent-searches) | Recent searches drop in one by one, removed rows close up, and a picked one types itself into the box before it runs. | [Open](https://motionmart.store/p/seek/recent-searches) | `npx shadcn@latest add https://motionmart.store/r/recent-searches.json` |
| [Facet Filters](seek/facet-filters) | Every option shows how many results it would leave, and those counts roll as you filter while the grid re-flows on springs. | [Open](https://motionmart.store/p/seek/facet-filters) | `npx shadcn@latest add https://motionmart.store/r/facet-filters.json` |
| [Search States](seek/search-states) | Skeletons shimmer and turn into results row by row; no results offers a "did you mean" fix; an error keeps the query and offers a retry. | [Open](https://motionmart.store/p/seek/search-states) | `npx shadcn@latest add https://motionmart.store/r/search-states.json` |
| [Spotlight Expand](seek/spotlight-expand) | The search icon stretches into the whole nav bar on one spring while the links slide out of its way and suggestions drop in. | [Open](https://motionmart.store/p/seek/spotlight-expand) | `npx shadcn@latest add https://motionmart.store/r/spotlight-expand.json` |

## Boba

[![Boba preview](https://motionmart.store/og/boba.jpg)](https://motionmart.store/p/boba)

Component pack. Components made of bubble tea: a button that pokes the lid, a pearl stepper, a sip progress bar, a shaker loader, a sugar slider, a pearl rating and a flavour picker.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Seal Poke Button](boba/seal-poke-button) | A call to action that is a sealed cup of bubble tea: the straw aims at your pointer, press and the film dents under its tip, let go and it stabs through with a pop, drops of tea jumping out and the pearls hopping, then the lid is sealed fresh. | [Open](https://motionmart.store/p/boba/seal-poke-button) | `npx shadcn@latest add https://motionmart.store/r/seal-poke-button.json` |
| [Pearl Stepper](boba/pearl-stepper) | A quantity input that is a cup of milk tea: plus drops a pearl that splashes through the surface, sinks and settles on the pile; minus draws the pearl nearest the straw up through the plastic. | [Open](https://motionmart.store/p/boba/pearl-stepper) | `npx shadcn@latest add https://motionmart.store/r/pearl-stepper.json` |
| [Sip Progress](boba/sip-progress) | Progress as a drink being finished: tea runs up the straw, the level drops, the pearls tumble toward the tip and one is pulled up every eighth of the way; back to zero and the cup is poured full again. | [Open](https://motionmart.store/p/boba/sip-progress) | `npx shadcn@latest add https://motionmart.store/r/sip-progress.json` |
| [Shaker Loader](boba/shaker-loader) | A loader that is a clear shaker being worked: pearls fly about inside and the tea sloshes and froths with every toss, then it is set down and the froth rises and settles into layers. | [Open](https://motionmart.store/p/boba/shaker-loader) | `npx shadcn@latest add https://motionmart.store/r/shaker-loader.json` |
| [Sweetness Slider](boba/sweetness-slider) | A sugar level slider whose thumb is a big pearl rolling along a groove of syrup; the cup beside it swirls syrup up from the bottom and grows stripes down its walls the sweeter you go. | [Open](https://motionmart.store/p/boba/sweetness-slider) | `npx shadcn@latest add https://motionmart.store/r/sweetness-slider.json` |
| [Pearl Rating](boba/pearl-rating) | A 1 to 5 rating where each point is a pearl sucked up the straw and held under the mouth with a column of tea; rate lower and the extra pearls drop back into the cup. | [Open](https://motionmart.store/p/boba/pearl-rating) | `npx shadcn@latest add https://motionmart.store/r/pearl-rating.json` |
| [Flavour Picker](boba/flavour-picker) | A colour picker set out as a row of layered bubble teas: choose one and it lifts, a straw drops in and the milk swirls down into the flavour; it returns the hex. | [Open](https://motionmart.store/p/boba/flavour-picker) | `npx shadcn@latest add https://motionmart.store/r/flavour-picker.json` |

## Betta

[![Betta preview](https://motionmart.store/og/betta.jpg)](https://motionmart.store/p/betta)

Component pack. Betta fish components: a swimming loader, a feed button, a bubble nest badge, a fin avatar generator, a filling bowl progress bar and a flare toggle.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Fish Loader](betta/fish-loader) | A loader made of a betta doing laps of its bowl: it swims a slow oval round the plant, turning side-on to head-on at each end, its long fins trailing and rippling and bubbles rising from the gravel. When loading ends it stops in front of you and flares. | [Open](https://motionmart.store/p/betta/fish-loader) | `npx shadcn@latest add https://motionmart.store/r/fish-loader.json` |
| [Feed Button](betta/feed-button) | A call-to-action made of feeding time: press it and a pinch of food flakes drops in, they float on the surface and sink in slow spins, and the betta rises and snaps each one up with a ripple. | [Open](https://motionmart.store/p/betta/feed-button) | `npx shadcn@latest add https://motionmart.store/r/feed-button.json` |
| [Bubble Badge](betta/bubble-badge) | A notification badge made of a betta's bubble nest: for each new notification the fish rises under the floating leaf and blows one more bubble into its nest; open it and the bubbles pop one by one. | [Open](https://motionmart.store/p/betta/bubble-badge) | `npx shadcn@latest add https://motionmart.store/r/bubble-badge.json` |
| [Fin Avatar](betta/fin-avatar) | An avatar generator made of bettas: every name gets its own fish in a round porthole of water, with a tail shape and a pattern seeded from the name. Type a name and the old fish darts off as the new one swims in. | [Open](https://motionmart.store/p/betta/fin-avatar) | `npx shadcn@latest add https://motionmart.store/r/fin-avatar.json` |
| [Bowl Progress](betta/bowl-progress) | A progress bar made of a fish bowl being filled: water pours in from above and climbs the curved glass, bubbles churn under the stream and the plant lifts as it is covered, and at 100 the betta is tipped in with a splash. | [Open](https://motionmart.store/p/betta/bowl-progress) | `npx shadcn@latest add https://motionmart.store/r/bowl-progress.json` |
| [Flare Toggle](betta/flare-toggle) | A switch made of a betta: switch it on and the fish turns side-on and flares, every long fin spreading wide and the dark gill beard showing; switch it off and the fins fold and drape and it drifts back to cruising. | [Open](https://motionmart.store/p/betta/flare-toggle) | `npx shadcn@latest add https://motionmart.store/r/flare-toggle.json` |

## Stanza

[![Stanza preview](https://motionmart.store/og/stanza.jpg)](https://motionmart.store/p/stanza)

Component pack. Writing and editing components: a rich text editor, a Markdown editor, a mention input, an emoji picker and an autosize textarea.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Rich Text Editor](stanza/rich-text-editor) | Select a few words and a floating toolbar glides to them on a spring instead of jumping, then follows every new selection; type "## " or "- " and the line becomes a heading or a list, and the HTML tab shows the clean, semantic HTML you get out. | [Open](https://motionmart.store/p/stanza/rich-text-editor) | `npx shadcn@latest add https://motionmart.store/r/rich-text-editor.json` |
| [Markdown Editor](stanza/markdown-editor) | The source is tinted as you type and the preview, drawn by a built-in parser, marks the block under your caret and keeps it in view; tick a task in the preview and the [x] is written back into the source. | [Open](https://motionmart.store/p/stanza/markdown-editor) | `npx shadcn@latest add https://motionmart.store/r/markdown-editor.json` |
| [Mention Input](stanza/mention-input) | Type @ and the people list opens right at the @ and stays anchored there while you type; your pick becomes a token that settles in place, survives edits around it, and leaves with a single Backspace. | [Open](https://motionmart.store/p/stanza/mention-input) | `npx shadcn@latest add https://motionmart.store/r/mention-input.json` |
| [Emoji Picker](stanza/emoji-picker) | A sliding marker follows your scroll through the categories, the footer previews whatever you point at, and a picked emoji arcs from the grid into the field at the caret; skin tones fan out from one button. | [Open](https://motionmart.store/p/stanza/emoji-picker) | `npx shadcn@latest add https://motionmart.store/r/emoji-picker.json` |
| [Autosize Textarea](stanza/autosize-textarea) | The field eases taller line by line while the row below glides with it; a ring fills as you write, counts down the last characters and turns red past the limit, where the extra text is marked in place. | [Open](https://motionmart.store/p/stanza/autosize-textarea) | `npx shadcn@latest add https://motionmart.store/r/autosize-textarea.json` |

## Chassis

[![Chassis preview](https://motionmart.store/og/chassis.jpg)](https://motionmart.store/p/chassis)

Component pack. The frame of an app: a navbar, resizable panels, a file manager, reading progress with a table of contents and an action sheet.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Navbar](chassis/navbar) | A pill slides to the current link and stretches as it goes, the bar tucks away on the way down and returns the moment you scroll up, and links fold into a More menu one by one as the bar narrows. | [Open](https://motionmart.store/p/chassis/navbar) | `npx shadcn@latest add https://motionmart.store/r/navbar.json` |
| [Resizable Panels](chassis/resizable-panels) | Drag a divider and the panes follow exactly; push one below its minimum and it resists, then folds shut on a spring, leaving a tab to pull it back. Arrow keys, Home, End and Enter do the same. | [Open](https://motionmart.store/p/chassis/resizable-panels) | `npx shadcn@latest add https://motionmart.store/r/resizable-panels.json` |
| [File Manager](chassis/file-manager) | A folder tree and a sortable list with the keyboard of a desktop: arrows, Enter, Backspace, F2 to rename, Delete with undo, Shift and Ctrl to select several, type a letter to jump. Rows slide to their new places. | [Open](https://motionmart.store/p/chassis/file-manager) | `npx shadcn@latest add https://motionmart.store/r/file-manager.json` |
| [Scroll Progress](chassis/scroll-progress) | The contents are built from the article’s headings, and a rail beside them fills exactly as far as you have read, section by section, with the minutes left worked out from the words below you. | [Open](https://motionmart.store/p/chassis/scroll-progress) | `npx shadcn@latest add https://motionmart.store/r/scroll-progress.json` |
| [Action Sheet](chassis/action-sheet) | The phone-style sheet of actions: it rises on a spring, follows your finger, rubber-bands when pulled up, and a flick closes it while the backdrop fades with the drag. Focus is kept inside and returned. | [Open](https://motionmart.store/p/chassis/action-sheet) | `npx shadcn@latest add https://motionmart.store/r/action-sheet.json` |

## Reckon

[![Reckon preview](https://motionmart.store/og/reckon.jpg)](https://motionmart.store/p/reckon)

Component pack. Calculators and timers that do the maths properly: loan, ROI and compound interest calculators, a password generator and a pomodoro timer.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Loan Calculator](reckon/loan-calculator) | Drag the extra monthly payment and the last years of the loan empty out to outlines while the interest in every remaining year shrinks; the payment rolls to its new value and the months and interest saved are counted from the full schedule. | [Open](https://motionmart.store/p/reckon/loan-calculator) | `npx shadcn@latest add https://motionmart.store/r/loan-calculator.json` |
| [ROI Calculator](reckon/roi-calculator) | Move a slider and the break-even point slides along the cost line, the gain between the two running totals opens or closes, and the first-year saving, return and payback month roll to their new values. | [Open](https://motionmart.store/p/reckon/roi-calculator) | `npx shadcn@latest add https://motionmart.store/r/roi-calculator.json` |
| [Compound Interest](reckon/compound-interest) | Stretch the years and the chart zooms out along the curve instead of redrawing, splitting what you put in from what interest earned and marking the year interest overtakes your own money. | [Open](https://motionmart.store/p/reckon/compound-interest) | `npx shadcn@latest add https://motionmart.store/r/compound-interest.json` |
| [Password Generator](reckon/password-generator) | Each new password scrambles into place left to right, digits and symbols tinted to read back easily; the meter fills by the exact entropy of the rule and the crack time says what speed it assumes. | [Open](https://motionmart.store/p/reckon/password-generator) | `npx shadcn@latest add https://motionmart.store/r/password-generator.json` |
| [Pomodoro Timer](reckon/pomodoro-timer) | A ring drains with a bead riding its edge while the seconds roll; when a phase ends the ring sweeps full again, a cycle dot fills and the session lands on a strip of your day. It runs from timestamps, so a sleeping tab stays right. | [Open](https://motionmart.store/p/reckon/pomodoro-timer) | `npx shadcn@latest add https://motionmart.store/r/pomodoro-timer.json` |

## Feedline

[![Feedline preview](https://motionmart.store/og/feedline.jpg)](https://motionmart.store/p/feedline)

Website kit. A social media agency website with client feeds you can scroll and compare.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Agency](feedline/feedline-home) | The name is set huge and split by a phone that scrolls a client’s feed on its own; drag it to scroll, or switch client. | [Open](https://motionmart.store/p/feedline/feedline-home) | `npx shadcn@latest add https://motionmart.store/r/feedline-home.json` |
| [Work](feedline/feedline-work) | Drag a divider across a client’s profile grid: the month before against the last nine posts, beside a phone scrolling their feed. | [Open](https://motionmart.store/p/feedline/feedline-work) | `npx shadcn@latest add https://motionmart.store/r/feedline-work.json` |
| [Services](feedline/feedline-services) | Posts, shoot days, comments and ads add up line by line into a monthly total, and the plan it matches lifts. | [Open](https://motionmart.store/p/feedline/feedline-services) | `npx shadcn@latest add https://motionmart.store/r/feedline-services.json` |
| [How we work](feedline/feedline-how) | Pick a client, posts a week and the mix: December fills itself post by post and a reach line is drawn from the plan. | [Open](https://motionmart.store/p/feedline/feedline-how) | `npx shadcn@latest add https://motionmart.store/r/feedline-how.json` |
| [Contact](feedline/feedline-contact) | Type your handle and a card shows exactly what you will get back and by which day; the form checks itself in place. | [Open](https://motionmart.store/p/feedline/feedline-contact) | `npx shadcn@latest add https://motionmart.store/r/feedline-contact.json` |

## Halo

[![Halo preview](https://motionmart.store/og/halo.jpg)](https://motionmart.store/p/halo)

Website kit. A portfolio where your name glows behind your head.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Home](halo/halo-home) | Your name glows as a giant LED dot matrix behind your portrait, cut out of its backdrop live, so your head overlaps the sign; dots swell under the cursor. | [Open](https://motionmart.store/p/halo/halo-home) | `npx shadcn@latest add https://motionmart.store/r/halo-home.json` |
| [Work](halo/halo-work) | Hover a project and its preview follows the cursor on a spring, tilting with your speed and swapping as you move between rows. | [Open](https://motionmart.store/p/halo/halo-work) | `npx shadcn@latest add https://motionmart.store/r/halo-work.json` |
| [Case study](halo/halo-case) | Drag the divider to compare the first paper sketch with the shipped screen, while the process line fills as you read. | [Open](https://motionmart.store/p/halo/halo-case) | `npx shadcn@latest add https://motionmart.store/r/halo-case.json` |
| [About](halo/halo-about) | The cut-out portrait stands on a slowly turning disc of colour with skills orbiting behind, and the experience timeline draws itself down the page. | [Open](https://motionmart.store/p/halo/halo-about) | `npx shadcn@latest add https://motionmart.store/r/halo-about.json` |
| [Contact](halo/halo-contact) | The email is the headline and copies in one click; the budget figure rolls as you drag and availability fills month by month. | [Open](https://motionmart.store/p/halo/halo-contact) | `npx shadcn@latest add https://motionmart.store/r/halo-contact.json` |

## Mise

[![Mise preview](https://motionmart.store/og/mise.jpg)](https://motionmart.store/p/mise)

Website kit. A restaurant website template where the reservation knows the kitchen: pick a sitting and the room plan shows where you sit.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Home](mise/mise-home) | One dish shot from above fills two thirds of the screen beside tonight’s menu; scroll and the photograph cross-fades course by course as each line lights. | [Open](https://motionmart.store/p/mise/mise-home) | `npx shadcn@latest add https://motionmart.store/r/mise-home.json` |
| [Menu](mise/mise-menu) | Four seasonal menus with producers and pairings, and an allergen tool that marks every course you cannot eat and shows what the kitchen serves instead. | [Open](https://motionmart.store/p/mise/mise-menu) | `npx shadcn@latest add https://motionmart.store/r/mise-menu.json` |
| [Reserve](mise/mise-reserve) | Guests, night and sitting against 28 real seats: a lit plan of the room seats you, tables slide together when the party needs them, and the bill works out pairing, VAT and the deposit. | [Open](https://motionmart.store/p/mise/mise-reserve) | `npx shadcn@latest add https://motionmart.store/r/mise-reserve.json` |
| [The room](mise/mise-room) | The room as a lit plan you can explore table by table, the kitchen and the people who run it, and the rate of taking the whole room. | [Open](https://motionmart.store/p/mise/mise-room) | `npx shadcn@latest add https://motionmart.store/r/mise-room.json` |
| [Visit](mise/mise-visit) | Your booking turned into the evening, timed course by course from the sitting you chose, with how to find the door on the canal. | [Open](https://motionmart.store/p/mise/mise-visit) | `npx shadcn@latest add https://motionmart.store/r/mise-visit.json` |

## Morrow

[![Morrow preview](https://motionmart.store/og/morrow.jpg)](https://motionmart.store/p/morrow)

Website kit. A design studio website in five pages, built from liquid bento tiles.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Studio](morrow/morrow-home) | A pinwheel bento whose tiles are joined by liquid necks: hover a tile and it grows while its neighbours give way; the work tile cycles real project photos and the team tile shows real faces. | [Open](https://motionmart.store/p/morrow/morrow-home) | `npx shadcn@latest add https://motionmart.store/r/morrow-home.json` |
| [Work](morrow/morrow-work) | Projects on real photos in a liquid bento; filter by discipline and the grid reflows with FLIP while the necks flow into the new layout. | [Open](https://motionmart.store/p/morrow/morrow-work) | `npx shadcn@latest add https://motionmart.store/r/morrow-work.json` |
| [Case study](morrow/morrow-case) | Facts and results in liquid tiles whose figures count up, the story between real photos, and a client quote with her portrait. | [Open](https://motionmart.store/p/morrow/morrow-case) | `npx shadcn@latest add https://motionmart.store/r/morrow-case.json` |
| [Services](morrow/morrow-services) | Four disciplines and three ways to work together with real rates, each a liquid tile whose necks stretch toward the one under the pointer. | [Open](https://motionmart.store/p/morrow/morrow-services) | `npx shadcn@latest add https://motionmart.store/r/morrow-services.json` |
| [Contact](morrow/morrow-contact) | A brief form made of liquid tiles with budget and timeline chips and its own success state, beside the two studios on real photos. | [Open](https://motionmart.store/p/morrow/morrow-contact) | `npx shadcn@latest add https://motionmart.store/r/morrow-contact.json` |

## Negative

[![Negative preview](https://motionmart.store/og/negative.jpg)](https://motionmart.store/p/negative)

Website kit. A photographer’s portfolio on a contact sheet: move the loupe, circle a frame, and it opens full size.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Home](negative/negative-home) | A medium-format camera in 3D whose ground glass shows the frame under the loupe; then the contact sheet, where a china-marker circle opens the full frame. | [Open](https://motionmart.store/p/negative/negative-home) | `npx shadcn@latest add https://motionmart.store/r/negative-home.json` |
| [Work](negative/negative-work) | Every series as prints or as a list whose photo follows the pointer, filtered with gliding cards. | [Open](https://motionmart.store/p/negative/negative-work) | `npx shadcn@latest add https://motionmart.store/r/negative-work.json` |
| [Last sailing](negative/negative-series) | One story: the frames slide sideways as a filmstrip while you scroll, then the roll under the loupe and the credits. | [Open](https://motionmart.store/p/negative/negative-series) | `npx shadcn@latest add https://motionmart.store/r/negative-series.json` |
| [About](negative/negative-about) | The photographer, her darkroom and the camera itself to turn by hand, with how a commission runs on stacking cards. | [Open](https://motionmart.store/p/negative/negative-about) | `npx shadcn@latest add https://motionmart.store/r/negative-about.json` |
| [Commissions](negative/negative-commissions) | A quote worked out from the shoot, film, rolls, finished images, licence and travel, with a side sheet to hold a date. | [Open](https://motionmart.store/p/negative/negative-commissions) | `npx shadcn@latest add https://motionmart.store/r/negative-commissions.json` |
| [Contact](negative/negative-contact) | A live studio plate on Glasgow time, a checked enquiry form and the questions people ask. | [Open](https://motionmart.store/p/negative/negative-contact) | `npx shadcn@latest add https://motionmart.store/r/negative-contact.json` |

## Signpost

[![Signpost preview](https://motionmart.store/og/signpost.jpg)](https://motionmart.store/p/signpost)

Website kit. A link-in-bio page template with its own live editor: drag blocks, switch themes and watch the page restyle beside you.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Link-in-bio page](signpost/signpost-page) | The creator’s name rises letter by letter, then one poster block per link; point at a link and its colours invert in a wipe from your side. | [Open](https://motionmart.store/p/signpost/signpost-page) | `npx shadcn@latest add https://motionmart.store/r/signpost-page.json` |
| [Editor](signpost/signpost-editor) | Drag a block and the live page beside it reorders; pick a theme and the whole page restyles as one coordinated morph. | [Open](https://motionmart.store/p/signpost/signpost-editor) | `npx shadcn@latest add https://motionmart.store/r/signpost-editor.json` |
| [Analytics](signpost/signpost-analytics) | Views and clicks per block from one data set: a chart that draws itself with a scrubber, and the click share laid over the page. | [Open](https://motionmart.store/p/signpost/signpost-analytics) | `npx shadcn@latest add https://motionmart.store/r/signpost-analytics.json` |
| [Templates](signpost/signpost-templates) | The same page in six very different themes on live phones; open one into a large preview and use it. | [Open](https://motionmart.store/p/signpost/signpost-templates) | `npx shadcn@latest add https://motionmart.store/r/signpost-templates.json` |
| [Settings and publish](signpost/signpost-settings) | A custom domain with its DNS record, a search title and description with a live result preview, a share card and publishing. | [Open](https://motionmart.store/p/signpost/signpost-settings) | `npx shadcn@latest add https://motionmart.store/r/signpost-settings.json` |

## Studio

[![Studio preview](https://motionmart.store/og/studio.jpg)](https://motionmart.store/p/studio)

Website kit. A complete five-page studio website, with motion on every page.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Home](studio/studio-home) | Hover the project index and a preview card chases the cursor on a spring, leaning into every move. | [Open](https://motionmart.store/p/studio/studio-home) | `npx shadcn@latest add https://motionmart.store/r/studio-home.json` |
| [Work](studio/studio-work) | Pick a filter and every card glides to its new place on a spring while the pill slides under the label. | [Open](https://motionmart.store/p/studio/studio-work) | `npx shadcn@latest add https://motionmart.store/r/studio-work.json` |
| [Case study](studio/studio-case) | Drag the before/after handle and it lags behind your hand on a spring, then results count up below. | [Open](https://motionmart.store/p/studio/studio-case) | `npx shadcn@latest add https://motionmart.store/r/studio-case.json` |
| [About](studio/studio-about) | The statement lights up word by word, portraits tilt toward you, and the services strip speeds up when you move fast. | [Open](https://motionmart.store/p/studio/studio-about) | `npx shadcn@latest add https://motionmart.store/r/studio-about.json` |
| [Contact](studio/studio-contact) | The budget highlight stretches as it springs between chips, and sending folds the form away into a self-drawing check. | [Open](https://motionmart.store/p/studio/studio-contact) | `npx shadcn@latest add https://motionmart.store/r/studio-contact.json` |

## Vow

[![Vow preview](https://motionmart.store/og/vow.jpg)](https://motionmart.store/p/vow)

Website kit. A wedding planner and photographer website whose albums turn like real pages.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Home](vow/vow-home) | A stack of real prints fans toward your pointer and reshuffles; free Saturdays bloom open on the season strip. | [Open](https://motionmart.store/p/vow/vow-home) | `npx shadcn@latest add https://motionmart.store/r/vow-home.json` |
| [Weddings](vow/vow-weddings) | Each wedding is an album: grab the corner and the page follows your finger around the spine. | [Open](https://motionmart.store/p/vow/vow-weddings) | `npx shadcn@latest add https://motionmart.store/r/vow-weddings.json` |
| [Services](vow/vow-services) | Scrub the year before the wedding and each stage lights up with what we do and what you do. | [Open](https://motionmart.store/p/vow/vow-services) | `npx shadcn@latest add https://motionmart.store/r/vow-services.json` |
| [Journal](vow/vow-journal) | Photos unveil as they scroll in; a story rises in a reader with a progress line. | [Open](https://motionmart.store/p/vow/vow-journal) | `npx shadcn@latest add https://motionmart.store/r/vow-journal.json` |
| [Enquire](vow/vow-enquire) | Free dates bloom like small flowers; send and the note slides into an envelope sealed with wax. | [Open](https://motionmart.store/p/vow/vow-enquire) | `npx shadcn@latest add https://motionmart.store/r/vow-enquire.json` |

## Prism

[![Prism preview](https://motionmart.store/og/prism.jpg)](https://motionmart.store/p/prism)

3D landing page. A 3D landing page where light splits through real glass.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Prism Hero](prism/prism-hero) | A real glass prism splits a beam of white light into a spectrum that follows your cursor. | [Open](https://motionmart.store/p/prism/prism-hero) | `npx shadcn@latest add https://motionmart.store/r/prism-hero.json` |
| [Logo strip](prism/prism-logos) | A band of spectrum light crosses the customer logos and follows your cursor. | [Open](https://motionmart.store/p/prism/prism-logos) | `npx shadcn@latest add https://motionmart.store/r/prism-logos.json` |
| [Features](prism/prism-features) | Hover a card and its edge of white light splits into the spectrum and sweeps across. | [Open](https://motionmart.store/p/prism/prism-features) | `npx shadcn@latest add https://motionmart.store/r/prism-features.json` |
| [How it works](prism/prism-how) | One ray enters the prism and splits into every angle of your question, then folds back into one brief. | [Open](https://motionmart.store/p/prism/prism-how) | `npx shadcn@latest add https://motionmart.store/r/prism-how.json` |
| [Testimonials](prism/prism-testimonials) | Two rows of quotes drift in opposite directions and stop under your cursor, which lights the card edge with spectrum. | [Open](https://motionmart.store/p/prism/prism-testimonials) | `npx shadcn@latest add https://motionmart.store/r/prism-testimonials.json` |
| [Pricing](prism/prism-pricing) | The recommended plan is framed by a turning ring of light, and switching to yearly sends a refracted shimmer across each plan. | [Open](https://motionmart.store/p/prism/prism-pricing) | `npx shadcn@latest add https://motionmart.store/r/prism-pricing.json` |
| [FAQ](prism/prism-faq) | Opening a question splits its white rule into the spectrum while the answer rises in. | [Open](https://motionmart.store/p/prism/prism-faq) | `npx shadcn@latest add https://motionmart.store/r/prism-faq.json` |
| [Call to action + footer](prism/prism-cta) | A slow spectrum glow turns behind the call to action, with inline email validation. | [Open](https://motionmart.store/p/prism/prism-cta) | `npx shadcn@latest add https://motionmart.store/r/prism-cta.json` |

## Encore

[![Encore preview](https://motionmart.store/og/encore.jpg)](https://motionmart.store/p/encore)

App UI kit. A music streaming app where the player is a record drawn from the song.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Welcome](encore/encore-welcome) | Pick the artists you love: real portraits float as bubbles that push each other aside, the ones you tap grow and pull similar artists in, and the Continue button fills as your taste takes shape. | [Open](https://motionmart.store/p/encore/encore-welcome) | `npx shadcn@latest add https://motionmart.store/r/encore-welcome.json` |
| [Home](encore/encore-home) | A greeting that follows the time of day, quick picks, mixes made for you whose covers breathe with the beat, recently played and new releases, with a mini player that keeps time. | [Open](https://motionmart.store/p/encore/encore-home) | `npx shadcn@latest add https://motionmart.store/r/encore-home.json` |
| [Now playing](encore/encore-player) | The player is a record whose grooves are drawn from the song itself: it turns at 33⅓, the tonearm tracks inward, you grab it to scratch through the song, and skipping slides the record out and drops the next one in. | [Open](https://motionmart.store/p/encore/encore-player) | `npx shadcn@latest add https://motionmart.store/r/encore-player.json` |
| [Lyrics](encore/encore-lyrics) | Full-screen lyrics on the album colour: the line being sung fills word by word in time, the page breathes on the beat, and tapping any line jumps the song there. | [Open](https://motionmart.store/p/encore/encore-lyrics) | `npx shadcn@latest add https://motionmart.store/r/encore-lyrics.json` |
| [Queue](encore/encore-queue) | Up next as a stack you can hold and drag into a new order, swipe a song away (with undo), and an autoplay shelf of similar songs that slides in when the queue runs low. | [Open](https://motionmart.store/p/encore/encore-queue) | `npx shadcn@latest add https://motionmart.store/r/encore-queue.json` |
| [Search](encore/encore-search) | Genre tiles built from real photos that tilt toward your finger, a search field that answers as you type with a top result, songs, artists and albums, and recent searches you can clear. | [Open](https://motionmart.store/p/encore/encore-search) | `npx shadcn@latest add https://motionmart.store/r/encore-search.json` |
| [Album](encore/encore-album) | The cover shrinks into the top bar as you scroll, the play button docks beside the title, the playing song shows live EQ bars and the whole page takes the cover colour. | [Open](https://motionmart.store/p/encore/encore-album) | `npx shadcn@latest add https://motionmart.store/r/encore-album.json` |
| [Artist](encore/encore-artist) | A full-bleed portrait with parallax, monthly listeners that roll, a follow button that fills, popular songs with play counts, the discography on a shelf and tour dates you can save. | [Open](https://motionmart.store/p/encore/encore-artist) | `npx shadcn@latest add https://motionmart.store/r/encore-artist.json` |
| [Library](encore/encore-library) | Your playlists, albums and artists: filter chips, a grid and list switch where every item glides to its new place, sorting that reorders in place and downloads with progress rings. | [Open](https://motionmart.store/p/encore/encore-library) | `npx shadcn@latest add https://motionmart.store/r/encore-library.json` |
| [Listen together](encore/encore-jam) | A shared record with friends around it: everyone adds songs, the next one is picked by votes, reactions float up from the person who sent them and a join link invites more. | [Open](https://motionmart.store/p/encore/encore-jam) | `npx shadcn@latest add https://motionmart.store/r/encore-jam.json` |
| [Go Premium](encore/encore-upgrade) | An upgrade flow where the plan you choose changes the record on screen, plan amounts roll between monthly and yearly, and paying turns the record into the welcome: the perks unlock one by one. | [Open](https://motionmart.store/p/encore/encore-upgrade) | `npx shadcn@latest add https://motionmart.store/r/encore-upgrade.json` |

## Fortnight

[![Fortnight preview](https://motionmart.store/og/fortnight.jpg)](https://motionmart.store/p/fortnight)

App UI kit. A calendar you pinch like paper: the day stretches to quarter hours, free time labels itself, and a clash shows before you make it.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Day](fortnight/fortnight-day) | Pinch the day from whole-day to quarter hours, drag an empty stretch to make an event with 5-minute snaps, and see a clash before you make it. | [Open](https://motionmart.store/p/fortnight/fortnight-day) | `npx shadcn@latest add https://motionmart.store/r/fortnight-day.json` |
| [Week](fortnight/fortnight-week) | Three or seven days on one elastic grid; drag an event across days and the clash shows as you pass over it. | [Open](https://motionmart.store/p/fortnight/fortnight-week) | `npx shadcn@latest add https://motionmart.store/r/fortnight-week.json` |
| [Month](fortnight/fortnight-month) | Every day drawn as a strip of its busy hours; tap a day and its numeral grows into the day view. | [Open](https://motionmart.store/p/fortnight/fortnight-month) | `npx shadcn@latest add https://motionmart.store/r/fortnight-month.json` |
| [Schedule](fortnight/fortnight-schedule) | The days ahead as a list with almanac numerals in the margin, free time between, and now marked. | [Open](https://motionmart.store/p/fortnight/fortnight-schedule) | `npx shadcn@latest add https://motionmart.store/r/fortnight-schedule.json` |
| [Event](fortnight/fortnight-event) | A parent‑teacher meeting with travel time, a leave-by time that clashes with a call, guests and notes. | [Open](https://motionmart.store/p/fortnight/fortnight-event) | `npx shadcn@latest add https://motionmart.store/r/fortnight-event.json` |
| [New event](fortnight/fortnight-new) | Type “lunch with Hira fri 1pm” and the title, day, time, guest and calendar fill in as you type. | [Open](https://motionmart.store/p/fortnight/fortnight-new) | `npx shadcn@latest add https://motionmart.store/r/fortnight-new.json` |
| [Find a time](fortnight/fortnight-find) | Three people in Lahore, Dubai and London: drag a 45-minute window across their days and the best times are ranked. | [Open](https://motionmart.store/p/fortnight/fortnight-find) | `npx shadcn@latest add https://motionmart.store/r/fortnight-find.json` |
| [Inbox](fortnight/fortnight-inbox) | Invitations with your day drawn under each one, clashes named, and accept, maybe or decline inline. | [Open](https://motionmart.store/p/fortnight/fortnight-inbox) | `npx shadcn@latest add https://motionmart.store/r/fortnight-inbox.json` |
| [Time zones](fortnight/fortnight-zones) | Four cities on 24-hour day and night bands; scrub the line and every local time follows. | [Open](https://motionmart.store/p/fortnight/fortnight-zones) | `npx shadcn@latest add https://motionmart.store/r/fortnight-zones.json` |
| [Search](fortnight/fortnight-search) | Recent searches, then events and people as you type, with the match marked and an empty state. | [Open](https://motionmart.store/p/fortnight/fortnight-search) | `npx shadcn@latest add https://motionmart.store/r/fortnight-search.json` |
| [Lock screen](fortnight/fortnight-lock) | The next meeting as a Live Activity counting down, and a day widget drawn by the same engine. | [Open](https://motionmart.store/p/fortnight/fortnight-lock) | `npx shadcn@latest add https://motionmart.store/r/fortnight-lock.json` |
| [Settings](fortnight/fortnight-settings) | Calendars and their colours, week start, working hours, alerts, travel time and time zone, as a settings list. | [Open](https://motionmart.store/p/fortnight/fortnight-settings) | `npx shadcn@latest add https://motionmart.store/r/fortnight-settings.json` |

## Kip

[![Kip preview](https://motionmart.store/og/kip.jpg)](https://motionmart.store/p/kip)

App UI kit. A sleep and recovery app for a smart ring, where every number comes from one real night.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Today](kip/kip-today) | Readiness on an instrument scale, the contributor that moved it most, and last night as a ribbon of sleep stages, all from one night of data. | [Open](https://motionmart.store/p/kip/kip-today) | `npx shadcn@latest add https://motionmart.store/r/kip-today.json` |
| [Last night](kip/kip-night) | Scrub across the night and the stages, heart rate, HRV and skin temperature all show that minute. | [Open](https://motionmart.store/p/kip/kip-night) | `npx shadcn@latest add https://motionmart.store/r/kip-night.json` |
| [Readiness](kip/kip-readiness) | Seven contributors with their values, scores and change against your two-week average; readiness is their mean, so it adds up. | [Open](https://motionmart.store/p/kip/kip-readiness) | `npx shadcn@latest add https://motionmart.store/r/kip-readiness.json` |
| [Heart](kip/kip-heart) | Overnight heart rate with its lowest point, HRV with its peak, and 14 nights against your average. | [Open](https://motionmart.store/p/kip/kip-heart) | `npx shadcn@latest add https://motionmart.store/r/kip-heart.json` |
| [Trends](kip/kip-trends) | Two weeks as a sleep log, each night a bar from bed to getting up on one axis, with averages and an honest empty state for longer ranges. | [Open](https://motionmart.store/p/kip/kip-trends) | `npx shadcn@latest add https://motionmart.store/r/kip-trends.json` |
| [Bedtime](kip/kip-bedtime) | Drag bed and wake round a 24-hour dial with 5-minute detents; time in bed, likely sleep, debt and wind-down update together. | [Open](https://motionmart.store/p/kip/kip-bedtime) | `npx shadcn@latest add https://motionmart.store/r/kip-bedtime.json` |
| [Wind down](kip/kip-winddown) | A countdown to lights out and four steps to tick off, each with the reason from your own nights. | [Open](https://motionmart.store/p/kip/kip-winddown) | `npx shadcn@latest add https://motionmart.store/r/kip-winddown.json` |
| [Lock screen](kip/kip-lock) | Wind-down as a Live Activity counting to lights out, with tonight and readiness widgets in warm amber. | [Open](https://motionmart.store/p/kip/kip-lock) | `npx shadcn@latest add https://motionmart.store/r/kip-lock.json` |
| [Tags](kip/kip-tags) | Tag the evening and see what each tag really did to your HRV, sleep and resting heart over 14 nights. | [Open](https://motionmart.store/p/kip/kip-tags) | `npx shadcn@latest add https://motionmart.store/r/kip-tags.json` |
| [Ring](kip/kip-ring) | Battery with days left, sync with progress, find my ring, finger, size and firmware. | [Open](https://motionmart.store/p/kip/kip-ring) | `npx shadcn@latest add https://motionmart.store/r/kip-ring.json` |
| [Insights](kip/kip-inbox) | What Kip noticed, worked out from your nights, newest first, with swipe to dismiss and Undo. | [Open](https://motionmart.store/p/kip/kip-inbox) | `npx shadcn@latest add https://motionmart.store/r/kip-inbox.json` |
| [You](kip/kip-you) | Ring, sleep goal, reminders, units, health sharing, privacy, export and delete as a grouped list. | [Open](https://motionmart.store/p/kip/kip-you) | `npx shadcn@latest add https://motionmart.store/r/kip-you.json` |

## Sky

[![Sky preview](https://motionmart.store/og/sky.jpg)](https://motionmart.store/p/sky)

App UI kit. A weather app whose background is the real sky.

| Item | What it does | Live demo | Install with shadcn |
|---|---|---|---|
| [Welcome](sky/sky-welcome) | Every onboarding step moves the real sky: sunrise, the sunset clearing, rain on the glass, then night. | [Open](https://motionmart.store/p/sky/sky-welcome) | `npx shadcn@latest add https://motionmart.store/r/sky-welcome.json` |
| [Today](sky/sky-today) | Scroll the hour strip and the whole sky scrubs through the day with it, storm to sunset to stars. | [Open](https://motionmart.store/p/sky/sky-today) | `npx shadcn@latest add https://motionmart.store/r/sky-today.json` |
| [Hourly](sky/sky-hourly) | Drag the marker along the temperature curve and the sky behind the chart follows the hour. | [Open](https://motionmart.store/p/sky/sky-hourly) | `npx shadcn@latest add https://motionmart.store/r/sky-hourly.json` |
| [10 days](sky/sky-week) | Every range sits on one shared scale; open a day and the sky becomes that day’s weather. | [Open](https://motionmart.store/p/sky/sky-week) | `npx shadcn@latest add https://motionmart.store/r/sky-week.json` |
| [Radar](sky/sky-radar) | Rain cells drift in on the wind; play or scrub the timeline and the headline works out when rain reaches your pin. | [Open](https://motionmart.store/p/sky/sky-radar) | `npx shadcn@latest add https://motionmart.store/r/sky-radar.json` |
| [Places](sky/sky-places) | Each saved city is a window onto its own sky at local time; search folds the others away. | [Open](https://motionmart.store/p/sky/sky-places) | `npx shadcn@latest add https://motionmart.store/r/sky-places.json` |
| [Sun and moon](sky/sky-sun) | Drag the sun along its arc and the sky follows, with golden and blue hour marked on the way. | [Open](https://motionmart.store/p/sky/sky-sun) | `npx shadcn@latest add https://motionmart.store/r/sky-sun.json` |
| [Storm alert](sky/sky-alert) | A warning screen under a real storm: lightning flashes, the card flinches, and a live now marker sits in the warning window. | [Open](https://motionmart.store/p/sky/sky-alert) | `npx shadcn@latest add https://motionmart.store/r/sky-alert.json` |

## Use in Claude Code

This repository is also a Claude Code plugin marketplace. Add it once:

```
/plugin marketplace add HubbaishRana/motionmart-free
/plugin install motionmart@motionmart
```

The `motionmart` plugin teaches Claude Code to find items in the Motionmart catalogue and add the free ones with the shadcn CLI. `/plugin install motionmart-connect@motionmart` connects the Motionmart MCP server (`https://motionmart.store/mcp`, sign in once in the browser), so Claude Code can search every pack and write items into your project. Guide: https://motionmart.store/guides/claude-code-cursor-codex

### Motion rules for your AI

`/plugin install motion-rules@motionmart` adds ten short rules for interface animation (durations, springs, easing, interruption, reduced motion) that Claude Code follows while it writes your UI. For Cursor and other agents, copy [the Markdown file](plugins/motion-rules/skills/motion-rules/SKILL.md) into your project rules.

## Questions

### Are these templates free for commercial use?

Yes. Everything in this repository is under the MIT licence. Use it in your own products and in client work, and keep the copyright notice.

### Do I need React?

No. Every item has a framework-free core, so there is a Vue 3 version and a plain HTML and JavaScript version next to the React one.

### Do they work with shadcn/ui?

Yes. The shadcn CLI copies any item into your project with one command, shown next to each item below its pack. Styles are included, so nothing has to match your theme.

### Can Claude Code, Cursor or Codex install them?

Yes. Use the plugin or the MCP server above, or give your agent an install command from the tables.

## Licence

MIT, see [LICENSE.md](LICENSE.md). Keep the copyright notice.

Made by [Motionmart](https://motionmart.store). Found a problem, or want a component added? Open an issue.
