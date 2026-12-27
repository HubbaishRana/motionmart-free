/*!
 * Emoji Picker · Motionmart · Stanza pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * An emoji picker with categories, search by name and keyword, six skin tones and a recent row. The category
 * bar follows your scroll with a sliding marker, the footer shows a large preview and the name of whatever you
 * point at or reach with the arrow keys, and with a field attached a picked emoji flies into the text at the
 * caret. Emoji are plain Unicode (the system font draws them); names come from a compact built-in list.
 * Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface EmojiPick {
  /** The emoji as text, with the chosen skin tone applied. */
  emoji: string;
  name: string;
  /** e.g. ":thumbs_up:" */
  shortcode: string;
}
export interface EmojiPickerOptions {
  /** Called on every pick. */
  onSelect?: (pick: EmojiPick) => void;
  /** Skin tone: 0 none, 1 light … 5 dark. */
  skinTone?: number;
  /** Emoji to start the recent row with. */
  recent?: string[];
  /** Keep recent emoji and the tone in localStorage under this key. */
  persist?: string;
  /** Show a message field above the picker; picks are inserted at its caret. */
  field?: boolean | { placeholder?: string; value?: string; label?: string };
  /** Columns in the grid. Default 8. */
  columns?: number;
  width?: number;
  dark?: boolean;
  /** Showcase mode: points, picks, searches and changes tone on its own every N ms until touched. */
  autoplay?: number | false;
}
export interface EmojiPicker {
  /** Text of the attached field (when field is on). */
  readonly text: string;
  readonly recent: string[];
  setSkinTone(tone: number): void;
  search(query: string): void;
  focus(): void;
  destroy(): void;
}

const CSS = `
.mmaqe{width:368px}
.mmaqe .mmaqe__field{position:relative;margin:0 0 10px}
.mmaqe .mmaqe__flab{display:block;margin:0 2px 7px;font-size:14px;font-weight:500}
.mmaqe .mmaqe__ta{display:block;width:100%;height:46px;padding:11px 14px;border:0;border-radius:11px;outline:0;resize:none;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2);
color:var(--mmaq-tx);font:inherit;font-size:15px;line-height:24px;overflow:hidden;white-space:nowrap;transition:box-shadow .15s}
.mmaqe .mmaqe__ta:focus{box-shadow:0 0 0 1px var(--mmaq-a),inset 0 0 0 1px var(--mmaq-a)}
.mmaqe .mmaqe__ta::placeholder{color:var(--mmaq-faint)}
.mmaqe .mmaqe__panel{position:relative;border-radius:14px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2),var(--mmaq-lift);overflow:hidden}
.mmaqe .mmaqe__head{display:flex;gap:8px;padding:10px 10px 8px}
.mmaqe .mmaqe__s{position:relative;flex:1;min-width:0}
.mmaqe .mmaqe__s svg{position:absolute;left:10px;top:9px;color:var(--mmaq-faint)}
.mmaqe .mmaqe__s input{width:100%;height:36px;padding:0 12px 0 34px;border:0;border-radius:9px;outline:0;background:var(--mmaq-well);color:var(--mmaq-tx);font:inherit;font-size:14px}
.mmaqe .mmaqe__s input:focus{box-shadow:0 0 0 1px var(--mmaq-a)}
.mmaqe .mmaqe__s input::placeholder{color:var(--mmaq-faint)}
.mmaqe .mmaqe__s input::-webkit-search-cancel-button{filter:grayscale(1);opacity:.6}
.mmaqe .mmaqe__tone{position:relative;flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:9px;background:var(--mmaq-well);font:20px/1 var(--mmaq-emoji)}
.mmaqe .mmaqe__tones{position:absolute;z-index:5;right:10px;top:50px;display:flex;gap:2px;padding:4px;border-radius:11px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2),var(--mmaq-lift)}
.mmaqe .mmaqe__tones button{display:grid;place-items:center;width:36px;height:36px;border-radius:8px;font:20px/1 var(--mmaq-emoji)}
.mmaqe .mmaqe__tones button:hover,.mmaqe .mmaqe__tones button[aria-checked=true]{background:var(--mmaq-hover)}
.mmaqe .mmaqe__tones button[aria-checked=true]{box-shadow:inset 0 0 0 1.5px var(--mmaq-a)}
.mmaqe .mmaqe__nav{position:relative;display:flex;justify-content:space-between;padding:0 8px;border-bottom:1px solid var(--mmaq-line);transition:opacity .2s}
.mmaqe .mmaqe__nav.is-dim{opacity:.4}
.mmaqe .mmaqe__cat{display:grid;place-items:center;width:36px;height:36px;border-radius:8px;color:var(--mmaq-faint);transition:color .15s}
.mmaqe .mmaqe__cat:hover{color:var(--mmaq-tx)}
.mmaqe .mmaqe__cat[aria-current=true]{color:var(--mmaq-at)}
.mmaqe .mmaqe__bar{position:absolute;left:0;bottom:-1px;width:24px;height:2px;border-radius:2px;background:var(--mmaq-a);will-change:transform}
.mmaqe .mmaqe__body{position:relative;height:var(--mmaqe-h,272px);overflow-y:auto;overscroll-behavior:contain;padding:0 6px 8px;scrollbar-width:thin}
.mmaqe .mmaqe__sh{position:sticky;top:0;z-index:1;margin:0;padding:10px 6px 6px;background:var(--mmaq-card);font-size:12.5px;font-weight:500;color:var(--mmaq-soft)}
.mmaqe .mmaqe__grid{display:grid;grid-template-columns:repeat(var(--mmaqe-c,8),1fr)}
.mmaqe .mmaqe__e{display:grid;place-items:center;aspect-ratio:1;border-radius:9px;font:24px/1 var(--mmaq-emoji);transition:background-color .1s}
.mmaqe .mmaqe__e>span{display:block;transition:transform .14s cubic-bezier(.2,.9,.3,1.4)}
.mmaqe .mmaqe__e:hover,.mmaqe .mmaqe__e.is-at{background:var(--mmaq-hover)}
.mmaqe .mmaqe__e:hover>span,.mmaqe .mmaqe__e.is-at>span{transform:scale(1.16)}
.mmaqe .mmaqe__e:focus-visible{outline-offset:-2px}
.mmaqe .mmaqe__e.is-pick>span{animation:mmaqe-pick .32s cubic-bezier(.2,.9,.3,1.4)}
.mmaqe .mmaqe__none{padding:36px 16px;text-align:center;color:var(--mmaq-faint);font-size:13.5px}
.mmaqe .mmaqe__foot{display:flex;align-items:center;gap:12px;height:58px;padding:0 14px;border-top:1px solid var(--mmaq-line)}
.mmaqe .mmaqe__big{flex:none;width:34px;font:32px/1 var(--mmaq-emoji);text-align:center}
.mmaqe .mmaqe__name{min-width:0;font-size:14px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmaqe .mmaqe__name::first-letter{text-transform:uppercase}
.mmaqe .mmaqe__code{display:block;font:12px/1.4 var(--mmaq-mono);color:var(--mmaq-faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmaqe .mmaqe__fly{position:absolute;left:0;top:0;z-index:20;font:24px/1 var(--mmaq-emoji);pointer-events:none;will-change:transform}
@keyframes mmaqe-pick{40%{transform:scale(.7)}}
@media (prefers-reduced-motion:reduce){.mmaqe .mmaqe__e>span{transition:none}.mmaqe .mmaqe__e.is-pick>span{animation:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmaqe-css')) return;
  const s = document.createElement('style');
  s.id = 'mmaqe-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---- data: "emoji name,keyword,keyword;" per category. A * after the emoji means it takes a skin tone. ----
const DATA: [id: string, label: string, icon: string, list: string][] = [
  ['smileys', 'Smileys and emotion', 'smile', '😀 grinning face;😃 grinning face with big eyes;😄 grinning face with smiling eyes;😁 beaming face with smiling eyes;😆 grinning squinting face,laugh;😅 grinning face with sweat;🤣 rolling on the floor laughing,lol;😂 face with tears of joy,lol,laugh;🙂 slightly smiling face;🙃 upside-down face;😉 winking face;😊 smiling face with smiling eyes,blush;😇 smiling face with halo,angel;🥰 smiling face with hearts,love;😍 smiling face with heart-eyes,love;🤩 star-struck;😘 face blowing a kiss;😗 kissing face;😋 face savoring food,yum;😛 face with tongue;😜 winking face with tongue;🤪 zany face;😝 squinting face with tongue;🤑 money-mouth face;🤗 smiling face with open hands,hug;🤭 face with hand over mouth;🤫 shushing face;🤔 thinking face,hmm;🤐 zipper-mouth face;🤨 face with raised eyebrow;😐 neutral face;😑 expressionless face;😶 face without mouth;😏 smirking face;😒 unamused face;🙄 face with rolling eyes;😬 grimacing face;😌 relieved face;😔 pensive face;😪 sleepy face;🤤 drooling face;😴 sleeping face,zzz;😷 face with medical mask;🤒 face with thermometer,sick;🤕 face with head-bandage;🤢 nauseated face;🤧 sneezing face;🥵 hot face;🥶 cold face;🥴 woozy face;😵 dizzy face;🤯 exploding head,mind blown;🤠 cowboy hat face;🥳 partying face,party,birthday;😎 smiling face with sunglasses,cool;🤓 nerd face;🧐 face with monocle;😕 confused face;😟 worried face;🙁 slightly frowning face;😮 face with open mouth,wow;😯 hushed face;😲 astonished face;😳 flushed face;🥺 pleading face;😦 frowning face with open mouth;😧 anguished face;😨 fearful face;😰 anxious face with sweat;😥 sad but relieved face;😢 crying face,sad;😭 loudly crying face,sob;😱 face screaming in fear;😖 confounded face;😣 persevering face;😞 disappointed face;😓 downcast face with sweat;😩 weary face;😫 tired face;🥱 yawning face;😤 face with steam from nose;😡 enraged face,angry;😠 angry face;🤬 face with symbols on mouth;😈 smiling face with horns;💀 skull;💩 pile of poo;🤡 clown face;👻 ghost;👽 alien;🤖 robot;😺 grinning cat;😻 smiling cat with heart-eyes;🙈 see-no-evil monkey;🙉 hear-no-evil monkey;🙊 speak-no-evil monkey;💋 kiss mark;💯 hundred points,100,perfect;💢 anger symbol;💥 collision,boom;💫 dizzy;💦 sweat droplets;💨 dashing away;💬 speech balloon,comment;💭 thought balloon;💤 zzz,sleep'],
  ['people', 'People and body', 'hand', '👋* waving hand,hello,bye;🤚* raised back of hand;✋* raised hand,high five;🖖* vulcan salute;👌* ok hand;🤏* pinching hand;✌️* victory hand,peace;🤞* crossed fingers,luck;🤟* love-you gesture;🤘* sign of the horns,rock;🤙* call me hand;👈* backhand index pointing left;👉* backhand index pointing right;👆* backhand index pointing up;👇* backhand index pointing down;☝️* index pointing up;👍* thumbs up,like,yes,approve;👎* thumbs down,no,dislike;✊* raised fist;👊* oncoming fist;🤛* left-facing fist;🤜* right-facing fist;👏* clapping hands,applause;🙌* raising hands,hooray;👐* open hands;🤲* palms up together;🤝 handshake,deal,agree;🙏* folded hands,please,thanks;✍️* writing hand;💅* nail polish;🤳* selfie;💪* flexed biceps,strong;🦾 mechanical arm;🦵* leg;🦶* foot;👂* ear;👃* nose;🧠 brain;👀 eyes,look;👁️ eye;👅 tongue;👄 mouth;👶* baby;🧒* child;👦* boy;👧* girl;🧑* person;👱* person with blond hair;👨* man;🧔* person with beard;👩* woman;🧓* older person;👴* old man;👵* old woman;🙍* person frowning;🙎* person pouting;🙅* person gesturing no;🙆* person gesturing ok;💁* person tipping hand;🙋* person raising hand;🧏* deaf person;🙇* person bowing;🤦* person facepalming;🤷* person shrugging;👩‍💻* woman technologist,developer,coder;👨‍💻* man technologist,developer,coder;👩‍🎨* woman artist;👨‍🍳* man cook,chef;👩‍🚀* woman astronaut;👩‍🏫* woman teacher;👨‍⚕️* man health worker,doctor;🕺* man dancing;💃* woman dancing;🏃* person running;🚶* person walking;🧘* person in lotus position,yoga;🏄* person surfing;🚴* person biking;👪 family;🗣️ speaking head;👤 bust in silhouette;👥 busts in silhouette,team'],
  ['nature', 'Animals and nature', 'leaf', '🐶 dog face;🐱 cat face;🐭 mouse face;🐹 hamster;🐰 rabbit face;🦊 fox;🐻 bear;🐼 panda;🐨 koala;🐯 tiger face;🦁 lion;🐮 cow face;🐷 pig face;🐸 frog;🐵 monkey face;🐔 chicken;🐧 penguin;🐦 bird;🐤 baby chick;🦆 duck;🦅 eagle;🦉 owl;🦇 bat;🐺 wolf;🐗 boar;🐴 horse face;🦄 unicorn;🐝 honeybee;🐛 bug;🦋 butterfly;🐌 snail;🐞 lady beetle,ladybug;🐢 turtle;🐍 snake;🦎 lizard;🐙 octopus;🦑 squid;🦀 crab;🐠 tropical fish;🐬 dolphin;🐳 spouting whale;🦈 shark;🐊 crocodile;🐘 elephant;🦒 giraffe;🦔 hedgehog;🐾 paw prints;💐 bouquet,flowers;🌸 cherry blossom;🌹 rose;🌻 sunflower;🌼 blossom;🌷 tulip;🌱 seedling,grow;🌲 evergreen tree;🌳 deciduous tree;🌴 palm tree;🌵 cactus;🌿 herb;🍀 four leaf clover,luck;🍁 maple leaf;🍂 fallen leaf,autumn;🍄 mushroom;🌍 globe showing europe-africa,earth,world;🌙 crescent moon,night;⭐ star;🌟 glowing star;⚡ high voltage,lightning,fast;🔥 fire,lit,hot;🌈 rainbow;☀️ sun,sunny;⛅ sun behind cloud;🌧️ cloud with rain;❄️ snowflake,cold;🌊 water wave,ocean'],
  ['food', 'Food and drink', 'cup', '🍏 green apple;🍎 red apple;🍐 pear;🍊 tangerine,orange;🍋 lemon;🍌 banana;🍉 watermelon;🍇 grapes;🍓 strawberry;🍒 cherries;🍑 peach;🥭 mango;🍍 pineapple;🥥 coconut;🥝 kiwi fruit;🍅 tomato;🥑 avocado;🍆 eggplant;🥦 broccoli;🥕 carrot;🌽 ear of corn;🌶️ hot pepper,spicy;🥔 potato;🥐 croissant;🍞 bread;🥖 baguette bread;🧀 cheese wedge;🥚 egg;🍳 cooking,fried egg;🥞 pancakes;🥓 bacon;🍔 hamburger,burger;🍟 french fries;🍕 pizza;🌭 hot dog;🥪 sandwich;🌮 taco;🌯 burrito;🥗 green salad;🍝 spaghetti,pasta;🍜 steaming bowl,ramen,noodles;🍣 sushi;🍱 bento box;🥟 dumpling;🍛 curry rice;🍚 cooked rice;🍦 soft ice cream;🍩 doughnut,donut;🍪 cookie;🎂 birthday cake;🍰 shortcake,cake;🧁 cupcake;🍫 chocolate bar;🍬 candy;🍿 popcorn;☕ hot beverage,coffee;🍵 teacup without handle,tea;🥤 cup with straw;🍺 beer mug;🍷 wine glass;🥂 clinking glasses,cheers;🍾 bottle with popping cork,celebrate;🧊 ice'],
  ['activity', 'Activities', 'ball', '⚽ soccer ball,football;🏀 basketball;🏈 american football;⚾ baseball;🎾 tennis;🏐 volleyball;🏉 rugby football;🎱 pool 8 ball;🏓 ping pong;🏸 badminton;🏒 ice hockey;🏏 cricket game;⛳ flag in hole,golf;🏹 bow and arrow;🎣 fishing pole;🥊 boxing glove;🥋 martial arts uniform;🛹 skateboard;⛸️ ice skate;🎿 skis;🏆 trophy,win,award;🥇 1st place medal,gold,first;🥈 2nd place medal,silver;🥉 3rd place medal,bronze;🏅 sports medal;🎉 party popper,tada,celebrate,party;🎊 confetti ball,party,celebrate;🎈 balloon,party,birthday;🎁 wrapped gift,present;🎀 ribbon;🎃 jack-o-lantern,halloween;🎄 christmas tree;🎆 fireworks;🎮 video game;🕹️ joystick;🎲 game die;🧩 puzzle piece;♟️ chess pawn;🎯 bullseye,target,goal;🎨 artist palette,art;🎭 performing arts;🎬 clapper board,movie;🎤 microphone;🎧 headphone,music;🎸 guitar;🎹 musical keyboard,piano;🥁 drum;🎷 saxophone;🎺 trumpet;🎻 violin'],
  ['travel', 'Travel and places', 'plane', '🚗 automobile,car;🚕 taxi;🚌 bus;🏎️ racing car;🚓 police car;🚑 ambulance;🚒 fire engine;🚚 delivery truck;🚜 tractor;🚲 bicycle,bike;🛴 kick scooter;🏍️ motorcycle;🚨 police car light,alert;🚆 train;🚇 metro;🚊 tram;✈️ airplane,travel,flight;🛫 airplane departure;🛬 airplane arrival;🚁 helicopter;🚀 rocket,launch,ship;🛸 flying saucer;⛵ sailboat;🚤 speedboat;🚢 ship;⚓ anchor;⛽ fuel pump;🚧 construction,wip;🚦 vertical traffic light;🗺️ world map;🧭 compass;🏔️ snow-capped mountain;⛰️ mountain;🌋 volcano;🏕️ camping;🏖️ beach with umbrella;🏝️ desert island;🏠 house,home;🏡 house with garden;🏢 office building,work;🏥 hospital;🏦 bank;🏨 hotel;🏫 school;🏰 castle;⛪ church;🕌 mosque;🌆 cityscape at dusk;🌃 night with stars;🌉 bridge at night;🎡 ferris wheel;🎢 roller coaster'],
  ['objects', 'Objects', 'bulb', '⌚ watch;📱 mobile phone;💻 laptop,computer;⌨️ keyboard;🖥️ desktop computer;🖨️ printer;🖱️ computer mouse;💾 floppy disk,save;💿 optical disk;📷 camera,photo;📹 video camera;🎥 movie camera;📺 television,tv;📻 radio;🔋 battery;🔌 electric plug;💡 light bulb,idea;🔦 flashlight;🕯️ candle;📚 books;📖 open book,read;📝 memo,note;✏️ pencil;🖊️ pen;📎 paperclip,attachment;📌 pushpin,pin;📍 round pushpin,location;✂️ scissors,cut;📁 file folder;📅 calendar,date;📈 chart increasing,growth;📉 chart decreasing;📊 bar chart,stats;📋 clipboard;🗂️ card index dividers;📦 package,box,shipping;✉️ envelope,mail;📧 e-mail;📮 postbox;🔒 locked,secure;🔓 unlocked;🔑 key;🔨 hammer;🛠️ hammer and wrench,tools;⚙️ gear,settings;🧲 magnet;🧪 test tube,experiment;🔬 microscope;🔭 telescope;💊 pill;🩹 adhesive bandage,fix;🛒 shopping cart;💰 money bag;💳 credit card;💎 gem stone;⏰ alarm clock;⏳ hourglass not done,wait;🔔 bell,notification;📣 megaphone,announce;🏷️ label,tag;🧾 receipt;🎒 backpack;👓 glasses;🕶️ sunglasses;👕 t-shirt;👟 running shoe;🧢 billed cap;👑 crown'],
  ['symbols', 'Symbols', 'heart', '❤️ red heart,love;🧡 orange heart;💛 yellow heart;💚 green heart;💙 blue heart;💜 purple heart;🖤 black heart;🤍 white heart;🤎 brown heart;💔 broken heart;❣️ heart exclamation;💕 two hearts;💗 growing heart;💘 heart with arrow;💝 heart with ribbon;✅ check mark button,done,yes;☑️ check box with check;✔️ check mark;❌ cross mark,no;❎ cross mark button;➕ plus;➖ minus;❓ red question mark;❗ red exclamation mark;‼️ double exclamation mark;⚠️ warning;🚫 prohibited;⛔ no entry;🔴 red circle;🟠 orange circle;🟡 yellow circle;🟢 green circle;🔵 blue circle;🟣 purple circle;⚫ black circle;⚪ white circle;🔺 red triangle pointed up;🔻 red triangle pointed down;🔶 large orange diamond;🔷 large blue diamond;♻️ recycling symbol;🔁 repeat button;🔄 counterclockwise arrows button,refresh;▶️ play button;⏸️ pause button;⏹️ stop button;⏩ fast-forward button;🔀 shuffle tracks button;🔊 speaker high volume;🔇 muted speaker;🆕 new button;🆗 ok button;🆒 cool button;🆓 free button;🔝 top arrow;🔜 soon arrow;©️ copyright;®️ registered;™️ trade mark;💲 heavy dollar sign;♾️ infinity;🏁 chequered flag,finish;🚩 triangular flag;🏳️ white flag;🏴 black flag'],
];
interface Emo {
  e: string;
  name: string;
  kw: string[];
  tone: boolean;
  cat: string;
}
let EMO: Emo[] | null = null;
function emojiList() {
  if (EMO) return EMO;
  EMO = [];
  for (const [cat, , , list] of DATA)
    for (const it of list.split(';')) {
      const sp = it.indexOf(' ');
      let e = it.slice(0, sp);
      const tone = e.endsWith('*');
      if (tone) e = e.slice(0, -1);
      const [name, ...kw] = it.slice(sp + 1).split(',');
      EMO.push({ e, name: name!, kw, tone, cat });
    }
  return EMO;
}
const TONES = ['', '\u{1F3FB}', '\u{1F3FC}', '\u{1F3FD}', '\u{1F3FE}', '\u{1F3FF}'];
const TONE_NAMES = ['No skin tone', 'Light skin tone', 'Medium-light skin tone', 'Medium skin tone', 'Medium-dark skin tone', 'Dark skin tone'];
/** Applies a Fitzpatrick modifier after the first code point (dropping a variation selector there). */
export function withTone(e: string, tone: number) {
  if (!tone) return e;
  const cps = [...e];
  const rest = cps.slice(1).join('').replace(/^️/, '');
  return cps[0] + TONES[tone]! + rest;
}
const shortcode = (name: string) => `:${name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}:`;

// ---- Stanza kit (writing and editing: theme, caret maths, a textarea backdrop, announcer, autoplay) ----
const STANZA_CSS = `
.mmaq,.mmaq *,.mmaq *::before,.mmaq *::after{box-sizing:border-box}
.mmaq{--mmaq-a:var(--stanza-accent,#f0a0f0);--mmaq-ink:var(--stanza-ink,#2a0f28);--mmaq-tx:#ececef;--mmaq-soft:rgb(236 236 239/.62);--mmaq-faint:rgb(236 236 239/.4);
--mmaq-line:rgb(255 255 255/.1);--mmaq-line2:rgb(255 255 255/.18);--mmaq-card:#1f2024;--mmaq-well:#17181b;--mmaq-hover:rgb(255 255 255/.06);
--mmaq-at:color-mix(in srgb,var(--mmaq-a) 86%,#fff);--mmaq-aw:color-mix(in srgb,var(--mmaq-a) 18%,transparent);--mmaq-bad:#ff7a6b;--mmaq-badw:rgb(255 122 107/.22);--mmaq-warn:#f2b45c;
--mmaq-lift:0 1px 2px rgb(0 0 0/.4),0 14px 32px -10px rgb(0 0 0/.65);
--mmaq-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
--mmaq-mono:ui-monospace,"SF Mono","Cascadia Mono","Segoe UI Mono",Consolas,"Roboto Mono",monospace;
--mmaq-emoji:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.5 var(--mm-font-body,system-ui,sans-serif);color:var(--mmaq-tx);text-wrap:pretty}
:where([data-theme=light]) .mmaq:not(.mmaq--dark):not(:where([data-theme=dark]) .mmaq),.mmaq.mmaq--light{--mmaq-tx:#1a1b1f;--mmaq-soft:rgb(26 27 31/.64);--mmaq-faint:rgb(26 27 31/.42);
--mmaq-line:rgb(20 20 30/.1);--mmaq-line2:rgb(20 20 30/.17);--mmaq-card:#ffffff;--mmaq-well:#f4f4f6;--mmaq-hover:rgb(20 20 30/.05);
--mmaq-at:color-mix(in srgb,var(--mmaq-a) 46%,#3a0a36);--mmaq-aw:color-mix(in srgb,var(--mmaq-a) 30%,transparent);--mmaq-bad:#c8321f;--mmaq-badw:rgb(214 60 40/.16);--mmaq-warn:#a86410;
--mmaq-lift:0 1px 2px rgb(20 20 40/.1),0 14px 30px -12px rgb(20 20 40/.3)}
:where(.mmaq) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmaq [hidden]{display:none!important}
.mmaq :focus-visible{outline:2px solid var(--mmaq-a);outline-offset:2px}
.mmaq-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmaq .mmaq__tb{display:grid;place-items:center;min-width:32px;height:32px;padding:0 6px;border-radius:7px;color:var(--mmaq-soft);transition:background-color .12s,color .12s,transform .12s}
.mmaq .mmaq__tb:hover{background:var(--mmaq-hover);color:var(--mmaq-tx)}
.mmaq .mmaq__tb[aria-pressed=true]{background:var(--mmaq-aw);color:var(--mmaq-at)}
.mmaq .mmaq__tb:active,.mmaq .mmaq__tb.is-press{transform:scale(.9)}
.mmaq .mmaq__sep{width:1px;height:18px;margin:0 4px;background:var(--mmaq-line2);flex:none}
.mmaq .mmaq__pop{position:absolute;z-index:30;padding:5px;border-radius:11px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2),var(--mmaq-lift);
transform-origin:var(--mmaq-o,0 0);animation:mmaq-pop .18s cubic-bezier(.2,.8,.2,1)}
.mmaq .mmaq__opt{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:6px 10px;border-radius:8px;text-align:left;color:var(--mmaq-tx);cursor:pointer}
.mmaq .mmaq__opt[aria-selected=true]{background:var(--mmaq-hover)}
.mmaq .mmaq__opt b{font-weight:500;color:var(--mmaq-at)}
.mmaq .mmaq__bd{position:absolute;overflow:hidden;pointer-events:none;color:var(--mmaq-tx)}
.mmaq .mmaq__bdi{white-space:pre-wrap;overflow-wrap:break-word;word-break:normal;will-change:transform}
.mmaq .mmaq__ta{position:relative;z-index:1;display:block;width:100%;margin:0;border:0;outline:0;resize:none;background:transparent;color:transparent;caret-color:var(--mmaq-tx);
-webkit-text-fill-color:transparent;font:inherit;white-space:pre-wrap;overflow-wrap:break-word}
.mmaq .mmaq__ta::placeholder{color:var(--mmaq-faint);-webkit-text-fill-color:var(--mmaq-faint)}
.mmaq .mmaq__ta::selection{background:var(--mmaq-aw);color:transparent}
@keyframes mmaq-pop{from{opacity:.0;transform:translateY(-4px) scale(.96)}30%{opacity:1}}
@media (prefers-reduced-motion:reduce){.mmaq .mmaq__pop{animation-duration:.01s}.mmaq .mmaq__tb{transition:none}}
`;
export function stanzaInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmaq-css')) return;
  const s = document.createElement('style');
  s.id = 'mmaq-css';
  s.textContent = STANZA_CSS;
  document.head.appendChild(s);
}
export const aqReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const aqClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
let aqN = 0;
/** A page-unique id for ARIA wiring. */
export const aqId = (p: string) => `${p}-${(++aqN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export function aqRoot(cls: string, dark?: boolean, width?: number) {
  const r = document.createElement('div');
  r.className = `mmaq ${cls}${dark === true ? ' mmaq--dark' : dark === false ? ' mmaq--light' : ''}`;
  if (width) r.style.width = `${width}px`;
  return r;
}
/** Builds an element: aqEl('button', 'cls', { type: 'button' }, 'text'). */
export function aqEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}
/** HTML-escapes text. */
export const aqEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** A polite live region: say() announces a sentence to screen readers. */
export function aqAnnouncer(root: HTMLElement) {
  const r = aqEl('div', 'mmaq-sr', { 'aria-live': 'polite', 'aria-atomic': 'true' });
  root.appendChild(r);
  let t = 0;
  return (msg: string) => {
    r.textContent = '';
    clearTimeout(t);
    t = window.setTimeout(() => (r.textContent = msg), 40);
  };
}
/** Damped spring step (x toward `to`), 240 Hz substeps; returns true while still moving. */
export interface AqSpring {
  x: number;
  v: number;
}
export function aqSpring(s: AqSpring, to: number, dt: number, k = 380, c = 30) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 0.05 || Math.abs(s.v) > 0.5;
}
/** rAF loop that sleeps off screen; frame() returns false to stop until kick(). */
export function aqLoop(el: Element, frame: (dt: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = aqClamp((now - last) / 1000, 0, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return { kick, stop: () => (cancelAnimationFrame(raf), (raf = 0), io?.disconnect()) };
}
/** Box of `el` in `stage` coordinates (host scale divided out). Works for Ranges too. */
export function aqBox(stage: HTMLElement, el: Element | Range) {
  const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / (stage.offsetWidth || s.width || 1) || 1;
  return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k, k };
}
/** Showcase mode: runs fn(n) every `ms` while visible; pauses under a hovering mouse, a press or key stops it for good. */
export function aqAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void, onStop?: () => void) {
  if (!ms) return () => {};
  let seen = true, over = false, n = 0, live = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && !over && fn(n++), ms);
  const enter = (e: PointerEvent) => e.pointerType === 'mouse' && (over = true);
  const leave = () => (over = false);
  const stop = () => {
    if (!live) return;
    live = false;
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerdown', stop, true);
    el.removeEventListener('keydown', stop, true);
    el.removeEventListener('focusin', stop, true);
    el.removeEventListener('pointerenter', enter);
    el.removeEventListener('pointerleave', leave);
    onStop?.();
  };
  el.addEventListener('pointerdown', stop, true);
  el.addEventListener('keydown', stop, true);
  el.addEventListener('focusin', stop, true);
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
  return stop;
}
/** Timers that a showcase can cancel all at once. */
export function aqTimers() {
  let ids: number[] = [];
  return {
    at: (ms: number, fn: () => void) => void ids.push(window.setTimeout(fn, ms)),
    clear: () => (ids.forEach(clearTimeout), (ids = [])),
  };
}
/** Grow-only height: call after each change in a showcase, so a demo never shifts the page below it. */
export function aqHold(el: HTMLElement) {
  let h = 0;
  return () => {
    const c = el.offsetHeight;
    if (c > h) (h = c), (el.style.minHeight = `${h}px`);
  };
}
/** Closes a popup on outside press or Escape; returns the remover. */
export function aqDismiss(root: HTMLElement, close: (byKey: boolean) => void) {
  const down = (e: PointerEvent) => !root.contains(e.target as Node) && close(false);
  const key = (e: KeyboardEvent) => e.key === 'Escape' && (e.stopPropagation(), close(true));
  document.addEventListener('pointerdown', down, true);
  root.addEventListener('keydown', key);
  return () => (document.removeEventListener('pointerdown', down, true), root.removeEventListener('keydown', key));
}
/** Flashes the pressed look on a toolbar button (showcase presses). */
export function aqPress(b: Element | null | undefined) {
  if (!b) return;
  b.classList.add('is-press');
  window.setTimeout(() => b.classList.remove('is-press'), 170);
}
const AQ_MIRROR = ['boxSizing', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
  'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight', 'textTransform', 'wordSpacing', 'textIndent', 'tabSize'] as const;
/**
 * Caret position inside a textarea, in the textarea's own coordinates (scroll taken off):
 * a hidden mirror lays out the text up to `index` and measures a marker there.
 */
export function aqCaret(ta: HTMLTextAreaElement, index: number) {
  const m = document.createElement('div'), cs = getComputedStyle(ta);
  for (const p of AQ_MIRROR) (m.style as unknown as Record<string, string>)[p] = cs[p];
  m.style.cssText += ';position:absolute;visibility:hidden;left:-9999px;top:0;white-space:pre-wrap;overflow-wrap:break-word;height:auto;overflow:hidden';
  m.style.width = `${ta.clientWidth + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)}px`;
  m.textContent = ta.value.slice(0, index);
  const mark = document.createElement('span');
  mark.textContent = ta.value.slice(index, index + 1) || '​';
  m.appendChild(mark);
  document.body.appendChild(m);
  const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
  const out = { x: mark.offsetLeft, y: mark.offsetTop - ta.scrollTop, h: lh };
  m.remove();
  return out;
}
/**
 * A backdrop behind a transparent textarea: it draws the same text with colours and washes
 * (mentions, syntax, overflow). Only colour and box-shadow may differ, never width, so the two
 * layers stay aligned. Scroll is followed with a transform.
 */
export function aqBackdrop(ta: HTMLTextAreaElement, holder: HTMLElement) {
  const bd = document.createElement('div');
  bd.className = 'mmaq__bd';
  bd.setAttribute('aria-hidden', 'true');
  const inner = document.createElement('div');
  inner.className = 'mmaq__bdi';
  bd.appendChild(inner);
  holder.insertBefore(bd, ta);
  let html = '';
  function sync() {
    const cs = getComputedStyle(ta);
    for (const p of AQ_MIRROR) if (p !== 'width' && p !== 'boxSizing') (inner.style as unknown as Record<string, string>)[p] = cs[p];
    inner.style.borderStyle = 'solid';
    inner.style.borderColor = 'transparent';
    bd.style.left = `${ta.offsetLeft}px`;
    bd.style.top = `${ta.offsetTop}px`;
    bd.style.width = `${ta.clientWidth + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)}px`;
    bd.style.height = `${ta.offsetHeight}px`;
    inner.style.width = bd.style.width;
    inner.style.transform = `translateY(${-ta.scrollTop}px)`;
  }
  ta.addEventListener('scroll', () => (inner.style.transform = `translateY(${-ta.scrollTop}px)`), { passive: true });
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
  ro?.observe(ta);
  return {
    el: bd,
    inner,
    /** Sets the drawn HTML (escape text yourself); a trailing newline gets a space so the last line keeps its height. */
    set(h: string) {
      h = h.endsWith('\n') || h === '' ? h + ' ' : h;
      if (h !== html) inner.innerHTML = html = h;
      inner.style.transform = `translateY(${-ta.scrollTop}px)`;
    },
    /** Height of the drawn text (for autosize). */
    height: () => inner.offsetHeight,
    sync,
    destroy: () => (ro?.disconnect(), bd.remove()),
  };
}
/**
 * Replaces text in a textarea. While the field is focused it goes through insertText so native undo
 * keeps working; otherwise (showcase) it sets the text directly. Fires 'input' either way.
 */
export function aqReplace(ta: HTMLTextAreaElement, start: number, end: number, text: string, selStart?: number, selEnd?: number) {
  const focused = document.activeElement === ta;
  let done = false;
  if (focused) {
    ta.setSelectionRange(start, end);
    try {
      done = document.execCommand('insertText', false, text);
    } catch {
      done = false;
    }
  }
  if (!done) {
    ta.setRangeText(text, start, end, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (selStart !== undefined) ta.setSelectionRange(selStart, selEnd ?? selStart);
}
/** Showcase typing: adds `text` at the caret one character at a time (fires input each time). */
export function aqType(ta: HTMLTextAreaElement, text: string, at: (ms: number, fn: () => void) => void, step = 55, then?: () => void) {
  const chars = [...text];
  chars.forEach((ch, i) =>
    at(step * (i + 1), () => {
      const p = ta.selectionEnd;
      aqReplace(ta, p, p, ch);
      ta.setSelectionRange(p + ch.length, p + ch.length);
    }),
  );
  if (then) at(step * (chars.length + 1) + 60, then);
}
/** Line icons drawn for this kit (24 grid, 1.7 stroke). */
export const AQ_ICON: Record<string, string> = {
  bold: '<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>',
  italic: '<path d="M10 5h8M6 19h8M14 5l-4 14"/>',
  strike: '<path d="M5 12h14M16 7.5C15.3 6 13.8 5 12 5c-2.5 0-4 1.3-4 3 0 1.4.9 2.3 2.4 2.9M8 16.5c.7 1.5 2.2 2.5 4 2.5 2.5 0 4-1.3 4-3 0-.6-.2-1.1-.5-1.5"/>',
  code: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  ul: '<path d="M10 6h10M10 12h10M10 18h10M5 6h.01M5 12h.01M5 18h.01" />',
  ol: '<path d="M10 6h10M10 12h10M10 18h10M4.5 5L6 4v4M4.5 14.5c0-1 .7-1.5 1.5-1.5s1.4.6 1.2 1.4L4.5 17h3"/>',
  task: '<path d="M4 5h5v5H4zM5.5 15.5l1.5 1.5 3-3M13 7.5h7M13 16h7"/>',
  quote: '<path d="M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6"/>',
  h: '<path d="M6 5v14M16 5v14M6 12h10"/>',
  undo: '<path d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2"/>',
  redo: '<path d="M15 7l5 5-5 5M20 12H10a5 5 0 0 0 0 10h2"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  send: '<path d="M5 12h12M12 6l6 6-6 6"/>',
  search: '<path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"/>',
  clock: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 8v4l3 2"/>',
  smile: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM8.5 14c.9 1.2 2.1 1.8 3.5 1.8s2.6-.6 3.5-1.8M9 9.5h.01M15 9.5h.01"/>',
  hand: '<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 10V5a1.5 1.5 0 0 1 3 0v5M14 10V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a5.5 5.5 0 0 1-4.4-2.2L4.4 15a1.5 1.5 0 0 1 2.3-1.9L8 14.5"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>',
  cup: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.6.8-.6 1.7 0 2.5M12 3.5c-.6.8-.6 1.7 0 2.5"/>',
  ball: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM4.5 9.5c3 .5 5.5 2.5 6.5 10.3M19.5 9.5c-3 .5-5.5 2.5-6.5 10.3M8 4.9c1.6 2.6 6.4 2.6 8 0"/>',
  plane: '<path d="M10.5 13.5L4 11l1.5-1.5 7 1 4-4c.8-.8 2.2-.8 3 0s.8 2.2 0 3l-4 4 1 7L15 22l-2.5-6.5-3 3V21L8 22l-1-3-3-1 1.5-1.5h2.5z"/>',
  bulb: '<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.9.8-1.5 1.8-1.5 3h-4c0-1.2-.6-2.2-1.5-3z"/>',
  heart: '<path d="M12 19.5s-7-4.3-7-9.5a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.2-7 9.5-7 9.5z"/>',
};
export const aqIcon = (name: string, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AQ_ICON[name] ?? ''}</svg>`;
// ---- end Stanza kit ----
export function createEmojiPicker(host: HTMLElement, opts: EmojiPickerOptions = {}): EmojiPicker {
  stanzaInjectCss();
  injectCss();
  const reduced = aqReduced();
  const all = emojiList();
  const byE = new Map(all.map((x) => [x.e, x]));
  const cols = opts.columns ?? 8;
  const store = (() => {
    if (!opts.persist || typeof localStorage === 'undefined') return null;
    try {
      return JSON.parse(localStorage.getItem(opts.persist) ?? 'null') as { recent?: string[]; tone?: number } | null;
    } catch {
      return null;
    }
  })();
  let tone = aqClamp(store?.tone ?? opts.skinTone ?? 0, 0, 5);
  let recent = (store?.recent ?? opts.recent ?? ['👍', '🎉', '🙏', '😂', '❤️', '🚀', '👀', '✅']).filter((e) => byE.has(e)).slice(0, cols * 2);
  const root = aqRoot('mmaqe', opts.dark, opts.width);
  root.style.setProperty('--mmaqe-c', String(cols));
  const say = aqAnnouncer(root);
  const sId = aqId('mmaqe-s');

  // ---- optional field ----
  const fo = typeof opts.field === 'object' ? opts.field : {};
  let ta: HTMLTextAreaElement | null = null;
  if (opts.field) {
    const f = aqEl('div', 'mmaqe__field');
    const fid = aqId('mmaqe-f');
    f.appendChild(aqEl('label', 'mmaqe__flab', { for: fid }, fo.label ?? 'Message'));
    ta = aqEl('textarea', 'mmaqe__ta', { id: fid, rows: '1', placeholder: fo.placeholder ?? 'Write a message' });
    ta.value = fo.value ?? '';
    f.appendChild(ta);
    root.appendChild(f);
  }

  // ---- panel: search, tone, categories, grid, preview ----
  const panel = aqEl('div', 'mmaqe__panel');
  const head = aqEl('div', 'mmaqe__head');
  const sWrap = aqEl('div', 'mmaqe__s');
  sWrap.innerHTML = aqIcon('search', 17);
  const sIn = aqEl('input', '', { id: sId, type: 'search', placeholder: 'Search emoji', 'aria-label': 'Search emoji', autocomplete: 'off', spellcheck: 'false' });
  sWrap.appendChild(sIn);
  const toneBtn = aqEl('button', 'mmaqe__tone', { type: 'button', 'aria-haspopup': 'true', 'aria-expanded': 'false' });
  head.append(sWrap, toneBtn);
  const tones = aqEl('div', 'mmaqe__tones', { role: 'radiogroup', 'aria-label': 'Skin tone' });
  tones.hidden = true;
  TONES.forEach((_t, i) => {
    const b = aqEl('button', '', { type: 'button', role: 'radio', 'aria-checked': 'false', 'aria-label': TONE_NAMES[i]!, title: TONE_NAMES[i]! }, withTone('✋', i));
    b.addEventListener('click', () => (setTone(i), closeTones(true)));
    tones.appendChild(b);
  });
  const nav = aqEl('div', 'mmaqe__nav', { role: 'tablist', 'aria-label': 'Categories' });
  const marker = aqEl('span', 'mmaqe__bar', { 'aria-hidden': 'true' });
  const body = aqEl('div', 'mmaqe__body');
  const foot = aqEl('div', 'mmaqe__foot', { 'aria-hidden': 'true' });
  const big = aqEl('span', 'mmaqe__big');
  const nameEl = aqEl('div', 'mmaqe__name');
  foot.append(big, nameEl);
  panel.append(head, tones, nav, body, foot);
  root.appendChild(panel);
  host.appendChild(root);

  const cats: { id: string; label: string; icon: string }[] = [{ id: 'recent', label: 'Recent', icon: 'clock' }, ...DATA.map(([id, label, icon]) => ({ id, label, icon }))];
  const catBtn = new Map<string, HTMLButtonElement>();
  cats.forEach((c, i) => {
    const b = aqEl('button', 'mmaqe__cat', { type: 'button', role: 'tab', 'aria-label': c.label, title: c.label, 'aria-current': 'false', tabindex: i ? '-1' : '0' });
    b.innerHTML = aqIcon(c.icon, 19);
    b.addEventListener('click', () => jump(c.id));
    nav.appendChild(b);
    catBtn.set(c.id, b);
  });
  nav.appendChild(marker);
  nav.addEventListener('keydown', (e) => {
    const bs = [...catBtn.values()], i = bs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length;
    bs.forEach((b, k) => (b.tabIndex = k === n ? 0 : -1));
    bs[n]!.focus();
  });

  // ---- cells ----
  const cell = (x: Emo) => {
    const b = aqEl('button', 'mmaqe__e', { type: 'button', tabindex: '-1', 'aria-label': x.name, 'data-e': x.e });
    b.appendChild(aqEl('span', '', { 'aria-hidden': 'true' }, x.tone ? withTone(x.e, tone) : x.e));
    return b;
  };
  const sections = new Map<string, HTMLElement>();
  function section(id: string, label: string, list: Emo[]) {
    const sec = aqEl('section', 'mmaqe__sec', { 'aria-label': label, 'data-cat': id });
    const h = aqEl('h3', 'mmaqe__sh', {}, label);
    const g = aqEl('div', 'mmaqe__grid', { role: 'group', 'aria-label': label });
    g.append(...list.map(cell));
    sec.append(h, g);
    return sec;
  }
  function build() {
    body.replaceChildren();
    sections.clear();
    const r = section('recent', 'Recent', recent.map((e) => byE.get(e)!).filter(Boolean));
    if (!recent.length) r.hidden = true;
    sections.set('recent', r);
    body.appendChild(r);
    for (const [id, label] of DATA) {
      const s = section(id, label, all.filter((x) => x.cat === id));
      sections.set(id, s);
      body.appendChild(s);
    }
    rove(body.querySelector('.mmaqe__e'));
  }
  const cells = () => [...body.querySelectorAll<HTMLButtonElement>('section:not([hidden]) .mmaqe__e')];
  let at: HTMLButtonElement | null = null;
  function rove(b: Element | null, focus = false) {
    if (at) (at.tabIndex = -1), at.classList.remove('is-at');
    at = b as HTMLButtonElement | null;
    if (!at) return preview(null);
    at.tabIndex = 0;
    if (focus) {
      at.focus({ preventScroll: true });
      keepInView(at);
    }
    preview(at);
  }
  function keepInView(b: HTMLElement) {
    // the body's own scroll only; scrollIntoView would move the page too
    // offsetParent of a cell is the body (the only positioned ancestor)
    const top = b.offsetTop, h = b.offsetHeight, head = 34;
    if (top - head < body.scrollTop) body.scrollTop = top - head - 4;
    else if (top + h > body.scrollTop + body.clientHeight) body.scrollTop = top + h - body.clientHeight + 6;
  }
  function info(b: Element) {
    const x = byE.get((b as HTMLElement).dataset.e!)!;
    return { x, emoji: x.tone ? withTone(x.e, tone) : x.e };
  }
  function preview(b: Element | null) {
    if (!b) {
      big.textContent = withTone('👋', tone);
      nameEl.innerHTML = 'Pick an emoji<span class="mmaqe__code">or search by name</span>';
      return;
    }
    const { x, emoji } = info(b);
    big.textContent = emoji;
    nameEl.innerHTML = `${aqEsc(x.name)}<span class="mmaqe__code">${shortcode(x.name)}</span>`;
  }

  // ---- picking ----
  function pick(b: HTMLButtonElement) {
    const { x, emoji } = info(b);
    b.classList.remove('is-pick');
    void b.offsetWidth;
    b.classList.add('is-pick');
    const p: EmojiPick = { emoji, name: x.name, shortcode: shortcode(x.name) };
    if (ta) fly(b, emoji);
    opts.onSelect?.(p);
    recent = [x.e, ...recent.filter((e) => e !== x.e)].slice(0, cols * 2);
    save();
    window.setTimeout(refreshRecent, ta && !reduced ? 420 : 0);
    say(`${x.name} ${ta ? 'added' : 'picked'}`);
  }
  function fly(b: HTMLElement, emoji: string) {
    const t = ta!;
    const caret = t.selectionEnd ?? t.value.length;
    const insert = () => {
      const s = t.selectionStart ?? t.value.length, e = t.selectionEnd ?? s;
      t.setRangeText(emoji, s, e, 'end');
      t.dispatchEvent(new Event('input', { bubbles: true }));
      t.scrollLeft = t.scrollWidth;
    };
    if (reduced) return insert();
    const from = aqBox(root, b.firstElementChild!), tb = aqBox(root, t), c = aqCaret(t, caret);
    const toX = tb.x + aqClamp(c.x - t.scrollLeft, 8, tb.w - 30), toY = tb.y + c.y + 2;
    const g = aqEl('span', 'mmaqe__fly', { 'aria-hidden': 'true' }, emoji);
    root.appendChild(g);
    const mx = (from.x + toX) / 2, my = Math.min(from.y, toY) - 46;
    g.animate(
      [
        { transform: `translate(${from.x}px,${from.y}px) scale(1)` },
        { transform: `translate(${mx}px,${my}px) scale(1.25)`, offset: 0.45 },
        { transform: `translate(${toX}px,${toY}px) scale(.68)` },
      ],
      { duration: 420, easing: 'cubic-bezier(.3,.7,.3,1)' },
    ).onfinish = () => (g.remove(), insert());
  }
  function refreshRecent() {
    const sec = sections.get('recent')!;
    const g = sec.querySelector('.mmaqe__grid')!;
    const old = new Map([...g.children].map((c) => [(c as HTMLElement).dataset.e!, c as HTMLElement]));
    const before = new Map([...old].map(([k, v]) => [k, v.getBoundingClientRect()]));
    const next = recent.map((e) => old.get(e) ?? cell(byE.get(e)!));
    g.replaceChildren(...next);
    sec.hidden = !recent.length;
    if (!reduced)
      for (const el of next) {
        const a = before.get(el.dataset.e!);
        if (!a) {
          el.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
          continue;
        }
        const b = el.getBoundingClientRect(), k = b.width / (el.offsetWidth || 1) || 1;
        const dx = (a.left - b.left) / k, dy = (a.top - b.top) / k;
        if (dx || dy) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.9,.25,1.1)' });
      }
    spy();
  }
  function save() {
    if (!opts.persist || typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(opts.persist, JSON.stringify({ recent, tone }));
    } catch {
      /* private mode */
    }
  }

  // ---- tone ----
  function setTone(t: number) {
    tone = aqClamp(t, 0, 5);
    toneBtn.textContent = withTone('✋', tone);
    toneBtn.setAttribute('aria-label', `Skin tone: ${TONE_NAMES[tone]}`);
    [...tones.children].forEach((b, i) => b.setAttribute('aria-checked', String(i === tone)));
    for (const b of body.querySelectorAll<HTMLElement>('.mmaqe__e')) {
      const x = byE.get(b.dataset.e!);
      if (x?.tone) b.firstElementChild!.textContent = withTone(x.e, tone);
    }
    preview(at);
    save();
  }
  let undismiss = () => {};
  function openTones() {
    tones.hidden = false;
    toneBtn.setAttribute('aria-expanded', 'true');
    const bs = [...tones.children] as HTMLElement[];
    if (!reduced) bs.forEach((b, i) => b.animate([{ transform: `translateX(${(bs.length - i) * 10}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, delay: (bs.length - 1 - i) * 22, easing: 'cubic-bezier(.2,.9,.3,1.2)', fill: 'backwards' }));
    undismiss = aqDismiss(tones, (k) => closeTones(k));
  }
  function closeTones(focusBack: boolean) {
    if (tones.hidden) return;
    tones.hidden = true;
    toneBtn.setAttribute('aria-expanded', 'false');
    undismiss();
    if (focusBack) toneBtn.focus();
  }
  toneBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (tones.hidden) {
      openTones();
      (tones.children[tone] as HTMLElement).focus();
    } else closeTones(false);
  });
  tones.addEventListener('keydown', (e) => {
    const bs = [...tones.children] as HTMLElement[], i = bs.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') e.preventDefault(), bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]!.focus();
  });

  // ---- categories: jump and follow ----
  const mk = { x: { x: 0, v: 0 } };
  let mx = 0, cur = '';
  const loop = aqLoop(root, (dt) => {
    const m = aqSpring(mk.x, mx, dt, 300, 26);
    marker.style.transform = `translateX(${mk.x.x}px)`;
    return m;
  });
  function setCat(id: string, snap = false) {
    if (id === cur && !snap) return;
    cur = id;
    for (const [k, b] of catBtn) b.setAttribute('aria-current', String(k === id));
    const b = catBtn.get(id)!;
    mx = b.offsetLeft + b.offsetWidth / 2 - 12;
    if (snap || reduced) (mk.x.x = mx), (marker.style.transform = `translateX(${mx}px)`);
    else loop.kick();
  }
  function spy() {
    if (searching) return;
    let id = 'recent';
    for (const [k, s] of sections) if (!s.hidden && s.offsetTop <= body.scrollTop + 12) id = k;
    if (body.scrollTop + body.clientHeight >= body.scrollHeight - 2) id = DATA[DATA.length - 1]![0];
    setCat(id);
  }
  function jump(id: string, smooth = !reduced) {
    if (searching) (sIn.value = ''), search('');
    const s = sections.get(id);
    if (!s || s.hidden) return;
    setCat(id);
    body.scrollTo({ top: s.offsetTop, behavior: smooth ? 'smooth' : 'auto' });
    say(cats.find((c) => c.id === id)!.label);
  }
  body.addEventListener('scroll', spy, { passive: true });

  // ---- search ----
  let searching = false;
  let results: HTMLElement | null = null;
  function search(q: string) {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    searching = terms.length > 0;
    nav.classList.toggle('is-dim', searching);
    results?.remove();
    results = null;
    for (const s of sections.values()) s.style.display = searching ? 'none' : '';
    if (!searching) {
      rove(cells()[0] ?? null);
      body.scrollTop = 0;
      spy();
      return;
    }
    const words = (x: Emo) => [x.name, ...x.kw].join(' ').toLowerCase().split(/[\s-]+/);
    const hit = all.filter((x) => {
      const w = words(x);
      return terms.every((t) => w.some((k) => k.startsWith(t)));
    });
    hit.sort((a, b) => +!a.kw.some((k) => k === terms[0]) - +!b.kw.some((k) => k === terms[0]) || +!a.name.startsWith(terms[0]!) - +!b.name.startsWith(terms[0]!));
    results = hit.length ? section('search', 'Search results', hit) : aqEl('div', 'mmaqe__none', {}, `No emoji found for “${q.trim()}”`);
    body.prepend(results);
    body.scrollTop = 0;
    rove(results.querySelector('.mmaqe__e'));
    say(hit.length ? `${hit.length} ${hit.length === 1 ? 'result' : 'results'}` : 'No emoji found');
  }
  sIn.addEventListener('input', () => search(sIn.value));
  sIn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || (e.key === 'Enter' && searching)) {
      const first = (results ?? body).querySelector<HTMLButtonElement>('.mmaqe__e');
      if (!first) return;
      e.preventDefault();
      if (e.key === 'Enter') return pick(first);
      rove(first, true);
    }
  });

  // ---- grid keys: arrows move by what is on screen ----
  const visibleCells = () => [...body.querySelectorAll<HTMLButtonElement>('.mmaqe__e')].filter((b) => b.offsetParent !== null);
  body.addEventListener('keydown', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.mmaqe__e');
    if (!b) return;
    const list = visibleCells(), i = list.indexOf(b);
    let n = -1;
    if (e.key === 'ArrowRight') n = i + 1;
    else if (e.key === 'ArrowLeft') n = i - 1;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = list.length - 1;
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const r = b.getBoundingClientRect(), down = e.key === 'ArrowDown';
      let best = -1, bd = Infinity;
      for (let k = down ? i + 1 : i - 1; down ? k < list.length : k >= 0; down ? k++ : k--) {
        const q = list[k]!.getBoundingClientRect();
        if (down ? q.top <= r.top + 2 : q.top >= r.top - 2) continue;
        const dy = Math.abs(q.top - r.top), dx = Math.abs(q.left - r.left);
        if (best >= 0 && dy > Math.abs(list[best]!.getBoundingClientRect().top - r.top) + 2) break;
        if (dx + dy * 4 < bd) (bd = dx + dy * 4), (best = k);
      }
      if (best < 0 && e.key === 'ArrowUp') {
        e.preventDefault();
        return sIn.focus();
      }
      n = best;
    } else if (e.key === 'Escape') {
      e.preventDefault();
      return sIn.focus();
    } else return;
    e.preventDefault();
    if (n >= 0 && n < list.length) rove(list[n]!, true);
  });
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.mmaqe__e');
    if (b) rove(b), pick(b);
  });
  body.addEventListener('pointerover', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.mmaqe__e');
    if (b) preview(b);
  });
  body.addEventListener('pointerleave', () => preview(at));
  body.addEventListener('focusin', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.mmaqe__e');
    if (b && b !== at) rove(b);
  });

  build();
  setTone(tone);
  requestAnimationFrame(() => (setCat('recent', true), spy()));

  // ---- showcase ----
  const T = aqTimers();
  const find = (e: string, cat = 'search') => body.querySelector<HTMLButtonElement>(`.mmaqe__sec[data-cat=${cat}] .mmaqe__e[data-e="${e}"]`);
  const hover = (b: HTMLButtonElement | null) => {
    if (!b) return;
    rove(b);
    b.classList.add('is-at');
    keepInView(b);
  };
  const startText = ta?.value ?? '';
  const stopAuto = aqAutoplay(
    root,
    opts.autoplay,
    (n) => {
      T.clear();
      const step = n % 7;
      if (step === 0) {
        if (ta) (ta.value = startText), ta.setSelectionRange(ta.value.length, ta.value.length);
        jump('travel', false);
        T.at(300, () => hover(find('🚀', 'travel')));
      } else if (step === 1) {
        const b = find('🚀', 'travel');
        if (b) hover(b), pick(b);
      } else if (step === 2) {
        const word = 'party';
        sIn.value = '';
        [...word].forEach((_c, i) => T.at(80 * (i + 1), () => ((sIn.value = word.slice(0, i + 1)), search(sIn.value))));
        T.at(80 * word.length + 300, () => hover(find('🎉')));
      } else if (step === 3) {
        const b = find('🎉');
        if (b) hover(b), pick(b);
      } else if (step === 4) {
        sIn.value = '';
        search('');
        jump('people', false);
        openTones();
        T.at(650, () => (setTone(3), aqPress(tones.children[3]), T.at(380, () => closeTones(false))));
        T.at(1150, () => hover(find('👍', 'people')));
      } else if (step === 5) {
        const b = find('👍', 'people');
        if (b) hover(b), pick(b);
      } else {
        setTone(0);
        jump('recent', true);
      }
    },
    () => (T.clear(), at?.classList.remove('is-at')),
  );

  return {
    get text() {
      return ta?.value ?? '';
    },
    get recent() {
      return [...recent];
    },
    setSkinTone: setTone,
    search(q: string) {
      sIn.value = q;
      search(q);
    },
    focus: () => sIn.focus(),
    destroy() {
      stopAuto();
      T.clear();
      loop.stop();
      undismiss();
      root.remove();
    },
  };
}


/** Recolor: Stanza components read --stanza-accent / --stanza-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--stanza-accent': accent, '--stanza-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a0f28';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a0f28' : '#ffffff';
}
