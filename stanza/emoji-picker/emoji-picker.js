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
  if (typeof document === "undefined" || document.getElementById("mmaqe-css")) return;
  const s = document.createElement("style");
  s.id = "mmaqe-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const DATA = [
  ["smileys", "Smileys and emotion", "smile", "\u{1F600} grinning face;\u{1F603} grinning face with big eyes;\u{1F604} grinning face with smiling eyes;\u{1F601} beaming face with smiling eyes;\u{1F606} grinning squinting face,laugh;\u{1F605} grinning face with sweat;\u{1F923} rolling on the floor laughing,lol;\u{1F602} face with tears of joy,lol,laugh;\u{1F642} slightly smiling face;\u{1F643} upside-down face;\u{1F609} winking face;\u{1F60A} smiling face with smiling eyes,blush;\u{1F607} smiling face with halo,angel;\u{1F970} smiling face with hearts,love;\u{1F60D} smiling face with heart-eyes,love;\u{1F929} star-struck;\u{1F618} face blowing a kiss;\u{1F617} kissing face;\u{1F60B} face savoring food,yum;\u{1F61B} face with tongue;\u{1F61C} winking face with tongue;\u{1F92A} zany face;\u{1F61D} squinting face with tongue;\u{1F911} money-mouth face;\u{1F917} smiling face with open hands,hug;\u{1F92D} face with hand over mouth;\u{1F92B} shushing face;\u{1F914} thinking face,hmm;\u{1F910} zipper-mouth face;\u{1F928} face with raised eyebrow;\u{1F610} neutral face;\u{1F611} expressionless face;\u{1F636} face without mouth;\u{1F60F} smirking face;\u{1F612} unamused face;\u{1F644} face with rolling eyes;\u{1F62C} grimacing face;\u{1F60C} relieved face;\u{1F614} pensive face;\u{1F62A} sleepy face;\u{1F924} drooling face;\u{1F634} sleeping face,zzz;\u{1F637} face with medical mask;\u{1F912} face with thermometer,sick;\u{1F915} face with head-bandage;\u{1F922} nauseated face;\u{1F927} sneezing face;\u{1F975} hot face;\u{1F976} cold face;\u{1F974} woozy face;\u{1F635} dizzy face;\u{1F92F} exploding head,mind blown;\u{1F920} cowboy hat face;\u{1F973} partying face,party,birthday;\u{1F60E} smiling face with sunglasses,cool;\u{1F913} nerd face;\u{1F9D0} face with monocle;\u{1F615} confused face;\u{1F61F} worried face;\u{1F641} slightly frowning face;\u{1F62E} face with open mouth,wow;\u{1F62F} hushed face;\u{1F632} astonished face;\u{1F633} flushed face;\u{1F97A} pleading face;\u{1F626} frowning face with open mouth;\u{1F627} anguished face;\u{1F628} fearful face;\u{1F630} anxious face with sweat;\u{1F625} sad but relieved face;\u{1F622} crying face,sad;\u{1F62D} loudly crying face,sob;\u{1F631} face screaming in fear;\u{1F616} confounded face;\u{1F623} persevering face;\u{1F61E} disappointed face;\u{1F613} downcast face with sweat;\u{1F629} weary face;\u{1F62B} tired face;\u{1F971} yawning face;\u{1F624} face with steam from nose;\u{1F621} enraged face,angry;\u{1F620} angry face;\u{1F92C} face with symbols on mouth;\u{1F608} smiling face with horns;\u{1F480} skull;\u{1F4A9} pile of poo;\u{1F921} clown face;\u{1F47B} ghost;\u{1F47D} alien;\u{1F916} robot;\u{1F63A} grinning cat;\u{1F63B} smiling cat with heart-eyes;\u{1F648} see-no-evil monkey;\u{1F649} hear-no-evil monkey;\u{1F64A} speak-no-evil monkey;\u{1F48B} kiss mark;\u{1F4AF} hundred points,100,perfect;\u{1F4A2} anger symbol;\u{1F4A5} collision,boom;\u{1F4AB} dizzy;\u{1F4A6} sweat droplets;\u{1F4A8} dashing away;\u{1F4AC} speech balloon,comment;\u{1F4AD} thought balloon;\u{1F4A4} zzz,sleep"],
  ["people", "People and body", "hand", "\u{1F44B}* waving hand,hello,bye;\u{1F91A}* raised back of hand;\u270B* raised hand,high five;\u{1F596}* vulcan salute;\u{1F44C}* ok hand;\u{1F90F}* pinching hand;\u270C\uFE0F* victory hand,peace;\u{1F91E}* crossed fingers,luck;\u{1F91F}* love-you gesture;\u{1F918}* sign of the horns,rock;\u{1F919}* call me hand;\u{1F448}* backhand index pointing left;\u{1F449}* backhand index pointing right;\u{1F446}* backhand index pointing up;\u{1F447}* backhand index pointing down;\u261D\uFE0F* index pointing up;\u{1F44D}* thumbs up,like,yes,approve;\u{1F44E}* thumbs down,no,dislike;\u270A* raised fist;\u{1F44A}* oncoming fist;\u{1F91B}* left-facing fist;\u{1F91C}* right-facing fist;\u{1F44F}* clapping hands,applause;\u{1F64C}* raising hands,hooray;\u{1F450}* open hands;\u{1F932}* palms up together;\u{1F91D} handshake,deal,agree;\u{1F64F}* folded hands,please,thanks;\u270D\uFE0F* writing hand;\u{1F485}* nail polish;\u{1F933}* selfie;\u{1F4AA}* flexed biceps,strong;\u{1F9BE} mechanical arm;\u{1F9B5}* leg;\u{1F9B6}* foot;\u{1F442}* ear;\u{1F443}* nose;\u{1F9E0} brain;\u{1F440} eyes,look;\u{1F441}\uFE0F eye;\u{1F445} tongue;\u{1F444} mouth;\u{1F476}* baby;\u{1F9D2}* child;\u{1F466}* boy;\u{1F467}* girl;\u{1F9D1}* person;\u{1F471}* person with blond hair;\u{1F468}* man;\u{1F9D4}* person with beard;\u{1F469}* woman;\u{1F9D3}* older person;\u{1F474}* old man;\u{1F475}* old woman;\u{1F64D}* person frowning;\u{1F64E}* person pouting;\u{1F645}* person gesturing no;\u{1F646}* person gesturing ok;\u{1F481}* person tipping hand;\u{1F64B}* person raising hand;\u{1F9CF}* deaf person;\u{1F647}* person bowing;\u{1F926}* person facepalming;\u{1F937}* person shrugging;\u{1F469}\u200D\u{1F4BB}* woman technologist,developer,coder;\u{1F468}\u200D\u{1F4BB}* man technologist,developer,coder;\u{1F469}\u200D\u{1F3A8}* woman artist;\u{1F468}\u200D\u{1F373}* man cook,chef;\u{1F469}\u200D\u{1F680}* woman astronaut;\u{1F469}\u200D\u{1F3EB}* woman teacher;\u{1F468}\u200D\u2695\uFE0F* man health worker,doctor;\u{1F57A}* man dancing;\u{1F483}* woman dancing;\u{1F3C3}* person running;\u{1F6B6}* person walking;\u{1F9D8}* person in lotus position,yoga;\u{1F3C4}* person surfing;\u{1F6B4}* person biking;\u{1F46A} family;\u{1F5E3}\uFE0F speaking head;\u{1F464} bust in silhouette;\u{1F465} busts in silhouette,team"],
  ["nature", "Animals and nature", "leaf", "\u{1F436} dog face;\u{1F431} cat face;\u{1F42D} mouse face;\u{1F439} hamster;\u{1F430} rabbit face;\u{1F98A} fox;\u{1F43B} bear;\u{1F43C} panda;\u{1F428} koala;\u{1F42F} tiger face;\u{1F981} lion;\u{1F42E} cow face;\u{1F437} pig face;\u{1F438} frog;\u{1F435} monkey face;\u{1F414} chicken;\u{1F427} penguin;\u{1F426} bird;\u{1F424} baby chick;\u{1F986} duck;\u{1F985} eagle;\u{1F989} owl;\u{1F987} bat;\u{1F43A} wolf;\u{1F417} boar;\u{1F434} horse face;\u{1F984} unicorn;\u{1F41D} honeybee;\u{1F41B} bug;\u{1F98B} butterfly;\u{1F40C} snail;\u{1F41E} lady beetle,ladybug;\u{1F422} turtle;\u{1F40D} snake;\u{1F98E} lizard;\u{1F419} octopus;\u{1F991} squid;\u{1F980} crab;\u{1F420} tropical fish;\u{1F42C} dolphin;\u{1F433} spouting whale;\u{1F988} shark;\u{1F40A} crocodile;\u{1F418} elephant;\u{1F992} giraffe;\u{1F994} hedgehog;\u{1F43E} paw prints;\u{1F490} bouquet,flowers;\u{1F338} cherry blossom;\u{1F339} rose;\u{1F33B} sunflower;\u{1F33C} blossom;\u{1F337} tulip;\u{1F331} seedling,grow;\u{1F332} evergreen tree;\u{1F333} deciduous tree;\u{1F334} palm tree;\u{1F335} cactus;\u{1F33F} herb;\u{1F340} four leaf clover,luck;\u{1F341} maple leaf;\u{1F342} fallen leaf,autumn;\u{1F344} mushroom;\u{1F30D} globe showing europe-africa,earth,world;\u{1F319} crescent moon,night;\u2B50 star;\u{1F31F} glowing star;\u26A1 high voltage,lightning,fast;\u{1F525} fire,lit,hot;\u{1F308} rainbow;\u2600\uFE0F sun,sunny;\u26C5 sun behind cloud;\u{1F327}\uFE0F cloud with rain;\u2744\uFE0F snowflake,cold;\u{1F30A} water wave,ocean"],
  ["food", "Food and drink", "cup", "\u{1F34F} green apple;\u{1F34E} red apple;\u{1F350} pear;\u{1F34A} tangerine,orange;\u{1F34B} lemon;\u{1F34C} banana;\u{1F349} watermelon;\u{1F347} grapes;\u{1F353} strawberry;\u{1F352} cherries;\u{1F351} peach;\u{1F96D} mango;\u{1F34D} pineapple;\u{1F965} coconut;\u{1F95D} kiwi fruit;\u{1F345} tomato;\u{1F951} avocado;\u{1F346} eggplant;\u{1F966} broccoli;\u{1F955} carrot;\u{1F33D} ear of corn;\u{1F336}\uFE0F hot pepper,spicy;\u{1F954} potato;\u{1F950} croissant;\u{1F35E} bread;\u{1F956} baguette bread;\u{1F9C0} cheese wedge;\u{1F95A} egg;\u{1F373} cooking,fried egg;\u{1F95E} pancakes;\u{1F953} bacon;\u{1F354} hamburger,burger;\u{1F35F} french fries;\u{1F355} pizza;\u{1F32D} hot dog;\u{1F96A} sandwich;\u{1F32E} taco;\u{1F32F} burrito;\u{1F957} green salad;\u{1F35D} spaghetti,pasta;\u{1F35C} steaming bowl,ramen,noodles;\u{1F363} sushi;\u{1F371} bento box;\u{1F95F} dumpling;\u{1F35B} curry rice;\u{1F35A} cooked rice;\u{1F366} soft ice cream;\u{1F369} doughnut,donut;\u{1F36A} cookie;\u{1F382} birthday cake;\u{1F370} shortcake,cake;\u{1F9C1} cupcake;\u{1F36B} chocolate bar;\u{1F36C} candy;\u{1F37F} popcorn;\u2615 hot beverage,coffee;\u{1F375} teacup without handle,tea;\u{1F964} cup with straw;\u{1F37A} beer mug;\u{1F377} wine glass;\u{1F942} clinking glasses,cheers;\u{1F37E} bottle with popping cork,celebrate;\u{1F9CA} ice"],
  ["activity", "Activities", "ball", "\u26BD soccer ball,football;\u{1F3C0} basketball;\u{1F3C8} american football;\u26BE baseball;\u{1F3BE} tennis;\u{1F3D0} volleyball;\u{1F3C9} rugby football;\u{1F3B1} pool 8 ball;\u{1F3D3} ping pong;\u{1F3F8} badminton;\u{1F3D2} ice hockey;\u{1F3CF} cricket game;\u26F3 flag in hole,golf;\u{1F3F9} bow and arrow;\u{1F3A3} fishing pole;\u{1F94A} boxing glove;\u{1F94B} martial arts uniform;\u{1F6F9} skateboard;\u26F8\uFE0F ice skate;\u{1F3BF} skis;\u{1F3C6} trophy,win,award;\u{1F947} 1st place medal,gold,first;\u{1F948} 2nd place medal,silver;\u{1F949} 3rd place medal,bronze;\u{1F3C5} sports medal;\u{1F389} party popper,tada,celebrate,party;\u{1F38A} confetti ball,party,celebrate;\u{1F388} balloon,party,birthday;\u{1F381} wrapped gift,present;\u{1F380} ribbon;\u{1F383} jack-o-lantern,halloween;\u{1F384} christmas tree;\u{1F386} fireworks;\u{1F3AE} video game;\u{1F579}\uFE0F joystick;\u{1F3B2} game die;\u{1F9E9} puzzle piece;\u265F\uFE0F chess pawn;\u{1F3AF} bullseye,target,goal;\u{1F3A8} artist palette,art;\u{1F3AD} performing arts;\u{1F3AC} clapper board,movie;\u{1F3A4} microphone;\u{1F3A7} headphone,music;\u{1F3B8} guitar;\u{1F3B9} musical keyboard,piano;\u{1F941} drum;\u{1F3B7} saxophone;\u{1F3BA} trumpet;\u{1F3BB} violin"],
  ["travel", "Travel and places", "plane", "\u{1F697} automobile,car;\u{1F695} taxi;\u{1F68C} bus;\u{1F3CE}\uFE0F racing car;\u{1F693} police car;\u{1F691} ambulance;\u{1F692} fire engine;\u{1F69A} delivery truck;\u{1F69C} tractor;\u{1F6B2} bicycle,bike;\u{1F6F4} kick scooter;\u{1F3CD}\uFE0F motorcycle;\u{1F6A8} police car light,alert;\u{1F686} train;\u{1F687} metro;\u{1F68A} tram;\u2708\uFE0F airplane,travel,flight;\u{1F6EB} airplane departure;\u{1F6EC} airplane arrival;\u{1F681} helicopter;\u{1F680} rocket,launch,ship;\u{1F6F8} flying saucer;\u26F5 sailboat;\u{1F6A4} speedboat;\u{1F6A2} ship;\u2693 anchor;\u26FD fuel pump;\u{1F6A7} construction,wip;\u{1F6A6} vertical traffic light;\u{1F5FA}\uFE0F world map;\u{1F9ED} compass;\u{1F3D4}\uFE0F snow-capped mountain;\u26F0\uFE0F mountain;\u{1F30B} volcano;\u{1F3D5}\uFE0F camping;\u{1F3D6}\uFE0F beach with umbrella;\u{1F3DD}\uFE0F desert island;\u{1F3E0} house,home;\u{1F3E1} house with garden;\u{1F3E2} office building,work;\u{1F3E5} hospital;\u{1F3E6} bank;\u{1F3E8} hotel;\u{1F3EB} school;\u{1F3F0} castle;\u26EA church;\u{1F54C} mosque;\u{1F306} cityscape at dusk;\u{1F303} night with stars;\u{1F309} bridge at night;\u{1F3A1} ferris wheel;\u{1F3A2} roller coaster"],
  ["objects", "Objects", "bulb", "\u231A watch;\u{1F4F1} mobile phone;\u{1F4BB} laptop,computer;\u2328\uFE0F keyboard;\u{1F5A5}\uFE0F desktop computer;\u{1F5A8}\uFE0F printer;\u{1F5B1}\uFE0F computer mouse;\u{1F4BE} floppy disk,save;\u{1F4BF} optical disk;\u{1F4F7} camera,photo;\u{1F4F9} video camera;\u{1F3A5} movie camera;\u{1F4FA} television,tv;\u{1F4FB} radio;\u{1F50B} battery;\u{1F50C} electric plug;\u{1F4A1} light bulb,idea;\u{1F526} flashlight;\u{1F56F}\uFE0F candle;\u{1F4DA} books;\u{1F4D6} open book,read;\u{1F4DD} memo,note;\u270F\uFE0F pencil;\u{1F58A}\uFE0F pen;\u{1F4CE} paperclip,attachment;\u{1F4CC} pushpin,pin;\u{1F4CD} round pushpin,location;\u2702\uFE0F scissors,cut;\u{1F4C1} file folder;\u{1F4C5} calendar,date;\u{1F4C8} chart increasing,growth;\u{1F4C9} chart decreasing;\u{1F4CA} bar chart,stats;\u{1F4CB} clipboard;\u{1F5C2}\uFE0F card index dividers;\u{1F4E6} package,box,shipping;\u2709\uFE0F envelope,mail;\u{1F4E7} e-mail;\u{1F4EE} postbox;\u{1F512} locked,secure;\u{1F513} unlocked;\u{1F511} key;\u{1F528} hammer;\u{1F6E0}\uFE0F hammer and wrench,tools;\u2699\uFE0F gear,settings;\u{1F9F2} magnet;\u{1F9EA} test tube,experiment;\u{1F52C} microscope;\u{1F52D} telescope;\u{1F48A} pill;\u{1FA79} adhesive bandage,fix;\u{1F6D2} shopping cart;\u{1F4B0} money bag;\u{1F4B3} credit card;\u{1F48E} gem stone;\u23F0 alarm clock;\u23F3 hourglass not done,wait;\u{1F514} bell,notification;\u{1F4E3} megaphone,announce;\u{1F3F7}\uFE0F label,tag;\u{1F9FE} receipt;\u{1F392} backpack;\u{1F453} glasses;\u{1F576}\uFE0F sunglasses;\u{1F455} t-shirt;\u{1F45F} running shoe;\u{1F9E2} billed cap;\u{1F451} crown"],
  ["symbols", "Symbols", "heart", "\u2764\uFE0F red heart,love;\u{1F9E1} orange heart;\u{1F49B} yellow heart;\u{1F49A} green heart;\u{1F499} blue heart;\u{1F49C} purple heart;\u{1F5A4} black heart;\u{1F90D} white heart;\u{1F90E} brown heart;\u{1F494} broken heart;\u2763\uFE0F heart exclamation;\u{1F495} two hearts;\u{1F497} growing heart;\u{1F498} heart with arrow;\u{1F49D} heart with ribbon;\u2705 check mark button,done,yes;\u2611\uFE0F check box with check;\u2714\uFE0F check mark;\u274C cross mark,no;\u274E cross mark button;\u2795 plus;\u2796 minus;\u2753 red question mark;\u2757 red exclamation mark;\u203C\uFE0F double exclamation mark;\u26A0\uFE0F warning;\u{1F6AB} prohibited;\u26D4 no entry;\u{1F534} red circle;\u{1F7E0} orange circle;\u{1F7E1} yellow circle;\u{1F7E2} green circle;\u{1F535} blue circle;\u{1F7E3} purple circle;\u26AB black circle;\u26AA white circle;\u{1F53A} red triangle pointed up;\u{1F53B} red triangle pointed down;\u{1F536} large orange diamond;\u{1F537} large blue diamond;\u267B\uFE0F recycling symbol;\u{1F501} repeat button;\u{1F504} counterclockwise arrows button,refresh;\u25B6\uFE0F play button;\u23F8\uFE0F pause button;\u23F9\uFE0F stop button;\u23E9 fast-forward button;\u{1F500} shuffle tracks button;\u{1F50A} speaker high volume;\u{1F507} muted speaker;\u{1F195} new button;\u{1F197} ok button;\u{1F192} cool button;\u{1F193} free button;\u{1F51D} top arrow;\u{1F51C} soon arrow;\xA9\uFE0F copyright;\xAE\uFE0F registered;\u2122\uFE0F trade mark;\u{1F4B2} heavy dollar sign;\u267E\uFE0F infinity;\u{1F3C1} chequered flag,finish;\u{1F6A9} triangular flag;\u{1F3F3}\uFE0F white flag;\u{1F3F4} black flag"]
];
let EMO = null;
function emojiList() {
  if (EMO) return EMO;
  EMO = [];
  for (const [cat, , , list] of DATA)
    for (const it of list.split(";")) {
      const sp = it.indexOf(" ");
      let e = it.slice(0, sp);
      const tone = e.endsWith("*");
      if (tone) e = e.slice(0, -1);
      const [name, ...kw] = it.slice(sp + 1).split(",");
      EMO.push({ e, name, kw, tone, cat });
    }
  return EMO;
}
const TONES = ["", "\u{1F3FB}", "\u{1F3FC}", "\u{1F3FD}", "\u{1F3FE}", "\u{1F3FF}"];
const TONE_NAMES = ["No skin tone", "Light skin tone", "Medium-light skin tone", "Medium skin tone", "Medium-dark skin tone", "Dark skin tone"];
function withTone(e, tone) {
  if (!tone) return e;
  const cps = [...e];
  const rest = cps.slice(1).join("").replace(/^️/, "");
  return cps[0] + TONES[tone] + rest;
}
const shortcode = (name) => `:${name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")}:`;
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
function stanzaInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmaq-css")) return;
  const s = document.createElement("style");
  s.id = "mmaq-css";
  s.textContent = STANZA_CSS;
  document.head.appendChild(s);
}
const aqReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const aqClamp = (v, a, b) => v < a ? a : v > b ? b : v;
let aqN = 0;
const aqId = (p) => `${p}-${(++aqN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
function aqRoot(cls, dark, width) {
  const r = document.createElement("div");
  r.className = `mmaq ${cls}${dark === true ? " mmaq--dark" : dark === false ? " mmaq--light" : ""}`;
  if (width) r.style.width = `${width}px`;
  return r;
}
function aqEl(tag, cls = "", attrs = {}, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== void 0) e.textContent = text;
  return e;
}
const aqEsc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function aqAnnouncer(root) {
  const r = aqEl("div", "mmaq-sr", { "aria-live": "polite", "aria-atomic": "true" });
  root.appendChild(r);
  let t = 0;
  return (msg) => {
    r.textContent = "";
    clearTimeout(t);
    t = window.setTimeout(() => r.textContent = msg, 40);
  };
}
function aqSpring(s, to, dt, k = 380, c = 30) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 0.05 || Math.abs(s.v) > 0.5;
}
function aqLoop(el, frame) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting, seen && kick())) : null;
  io?.observe(el);
  function tick(now) {
    const dt = aqClamp((now - last) / 1e3, 0, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return { kick, stop: () => (cancelAnimationFrame(raf), raf = 0, io?.disconnect()) };
}
function aqBox(stage, el) {
  const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / (stage.offsetWidth || s.width || 1) || 1;
  return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k, k };
}
function aqAutoplay(el, ms, fn, onStop) {
  if (!ms) return () => {
  };
  let seen = true, over = false, n = 0, live = true;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && !over && fn(n++), ms);
  const enter = (e) => e.pointerType === "mouse" && (over = true);
  const leave = () => over = false;
  const stop = () => {
    if (!live) return;
    live = false;
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener("pointerdown", stop, true);
    el.removeEventListener("keydown", stop, true);
    el.removeEventListener("focusin", stop, true);
    el.removeEventListener("pointerenter", enter);
    el.removeEventListener("pointerleave", leave);
    onStop?.();
  };
  el.addEventListener("pointerdown", stop, true);
  el.addEventListener("keydown", stop, true);
  el.addEventListener("focusin", stop, true);
  el.addEventListener("pointerenter", enter);
  el.addEventListener("pointerleave", leave);
  return stop;
}
function aqTimers() {
  let ids = [];
  return {
    at: (ms, fn) => void ids.push(window.setTimeout(fn, ms)),
    clear: () => (ids.forEach(clearTimeout), ids = [])
  };
}
function aqHold(el) {
  let h = 0;
  return () => {
    const c = el.offsetHeight;
    if (c > h) h = c, el.style.minHeight = `${h}px`;
  };
}
function aqDismiss(root, close) {
  const down = (e) => !root.contains(e.target) && close(false);
  const key = (e) => e.key === "Escape" && (e.stopPropagation(), close(true));
  document.addEventListener("pointerdown", down, true);
  root.addEventListener("keydown", key);
  return () => (document.removeEventListener("pointerdown", down, true), root.removeEventListener("keydown", key));
}
function aqPress(b) {
  if (!b) return;
  b.classList.add("is-press");
  window.setTimeout(() => b.classList.remove("is-press"), 170);
}
const AQ_MIRROR = [
  "boxSizing",
  "width",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "fontFamily",
  "fontSize",
  "fontWeight",
  "fontStyle",
  "letterSpacing",
  "lineHeight",
  "textTransform",
  "wordSpacing",
  "textIndent",
  "tabSize"
];
function aqCaret(ta, index) {
  const m = document.createElement("div"), cs = getComputedStyle(ta);
  for (const p of AQ_MIRROR) m.style[p] = cs[p];
  m.style.cssText += ";position:absolute;visibility:hidden;left:-9999px;top:0;white-space:pre-wrap;overflow-wrap:break-word;height:auto;overflow:hidden";
  m.style.width = `${ta.clientWidth + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)}px`;
  m.textContent = ta.value.slice(0, index);
  const mark = document.createElement("span");
  mark.textContent = ta.value.slice(index, index + 1) || "\u200B";
  m.appendChild(mark);
  document.body.appendChild(m);
  const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
  const out = { x: mark.offsetLeft, y: mark.offsetTop - ta.scrollTop, h: lh };
  m.remove();
  return out;
}
function aqBackdrop(ta, holder) {
  const bd = document.createElement("div");
  bd.className = "mmaq__bd";
  bd.setAttribute("aria-hidden", "true");
  const inner = document.createElement("div");
  inner.className = "mmaq__bdi";
  bd.appendChild(inner);
  holder.insertBefore(bd, ta);
  let html = "";
  function sync() {
    const cs = getComputedStyle(ta);
    for (const p of AQ_MIRROR) if (p !== "width" && p !== "boxSizing") inner.style[p] = cs[p];
    inner.style.borderStyle = "solid";
    inner.style.borderColor = "transparent";
    bd.style.left = `${ta.offsetLeft}px`;
    bd.style.top = `${ta.offsetTop}px`;
    bd.style.width = `${ta.clientWidth + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)}px`;
    bd.style.height = `${ta.offsetHeight}px`;
    inner.style.width = bd.style.width;
    inner.style.transform = `translateY(${-ta.scrollTop}px)`;
  }
  ta.addEventListener("scroll", () => inner.style.transform = `translateY(${-ta.scrollTop}px)`, { passive: true });
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
  ro?.observe(ta);
  return {
    el: bd,
    inner,
    /** Sets the drawn HTML (escape text yourself); a trailing newline gets a space so the last line keeps its height. */
    set(h) {
      h = h.endsWith("\n") || h === "" ? h + " " : h;
      if (h !== html) inner.innerHTML = html = h;
      inner.style.transform = `translateY(${-ta.scrollTop}px)`;
    },
    /** Height of the drawn text (for autosize). */
    height: () => inner.offsetHeight,
    sync,
    destroy: () => (ro?.disconnect(), bd.remove())
  };
}
function aqReplace(ta, start, end, text, selStart, selEnd) {
  const focused = document.activeElement === ta;
  let done = false;
  if (focused) {
    ta.setSelectionRange(start, end);
    try {
      done = document.execCommand("insertText", false, text);
    } catch {
      done = false;
    }
  }
  if (!done) {
    ta.setRangeText(text, start, end, "end");
    ta.dispatchEvent(new Event("input", { bubbles: true }));
  }
  if (selStart !== void 0) ta.setSelectionRange(selStart, selEnd ?? selStart);
}
function aqType(ta, text, at, step = 55, then) {
  const chars = [...text];
  chars.forEach(
    (ch, i) => at(step * (i + 1), () => {
      const p = ta.selectionEnd;
      aqReplace(ta, p, p, ch);
      ta.setSelectionRange(p + ch.length, p + ch.length);
    })
  );
  if (then) at(step * (chars.length + 1) + 60, then);
}
const AQ_ICON = {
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
  heart: '<path d="M12 19.5s-7-4.3-7-9.5a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.2-7 9.5-7 9.5z"/>'
};
const aqIcon = (name, size = 18) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AQ_ICON[name] ?? ""}</svg>`;
function createEmojiPicker(host, opts = {}) {
  stanzaInjectCss();
  injectCss();
  const reduced = aqReduced();
  const all = emojiList();
  const byE = new Map(all.map((x) => [x.e, x]));
  const cols = opts.columns ?? 8;
  const store = (() => {
    if (!opts.persist || typeof localStorage === "undefined") return null;
    try {
      return JSON.parse(localStorage.getItem(opts.persist) ?? "null");
    } catch {
      return null;
    }
  })();
  let tone = aqClamp(store?.tone ?? opts.skinTone ?? 0, 0, 5);
  let recent = (store?.recent ?? opts.recent ?? ["\u{1F44D}", "\u{1F389}", "\u{1F64F}", "\u{1F602}", "\u2764\uFE0F", "\u{1F680}", "\u{1F440}", "\u2705"]).filter((e) => byE.has(e)).slice(0, cols * 2);
  const root = aqRoot("mmaqe", opts.dark, opts.width);
  root.style.setProperty("--mmaqe-c", String(cols));
  const say = aqAnnouncer(root);
  const sId = aqId("mmaqe-s");
  const fo = typeof opts.field === "object" ? opts.field : {};
  let ta = null;
  if (opts.field) {
    const f = aqEl("div", "mmaqe__field");
    const fid = aqId("mmaqe-f");
    f.appendChild(aqEl("label", "mmaqe__flab", { for: fid }, fo.label ?? "Message"));
    ta = aqEl("textarea", "mmaqe__ta", { id: fid, rows: "1", placeholder: fo.placeholder ?? "Write a message" });
    ta.value = fo.value ?? "";
    f.appendChild(ta);
    root.appendChild(f);
  }
  const panel = aqEl("div", "mmaqe__panel");
  const head = aqEl("div", "mmaqe__head");
  const sWrap = aqEl("div", "mmaqe__s");
  sWrap.innerHTML = aqIcon("search", 17);
  const sIn = aqEl("input", "", { id: sId, type: "search", placeholder: "Search emoji", "aria-label": "Search emoji", autocomplete: "off", spellcheck: "false" });
  sWrap.appendChild(sIn);
  const toneBtn = aqEl("button", "mmaqe__tone", { type: "button", "aria-haspopup": "true", "aria-expanded": "false" });
  head.append(sWrap, toneBtn);
  const tones = aqEl("div", "mmaqe__tones", { role: "radiogroup", "aria-label": "Skin tone" });
  tones.hidden = true;
  TONES.forEach((_t, i) => {
    const b = aqEl("button", "", { type: "button", role: "radio", "aria-checked": "false", "aria-label": TONE_NAMES[i], title: TONE_NAMES[i] }, withTone("\u270B", i));
    b.addEventListener("click", () => (setTone(i), closeTones(true)));
    tones.appendChild(b);
  });
  const nav = aqEl("div", "mmaqe__nav", { role: "tablist", "aria-label": "Categories" });
  const marker = aqEl("span", "mmaqe__bar", { "aria-hidden": "true" });
  const body = aqEl("div", "mmaqe__body");
  const foot = aqEl("div", "mmaqe__foot", { "aria-hidden": "true" });
  const big = aqEl("span", "mmaqe__big");
  const nameEl = aqEl("div", "mmaqe__name");
  foot.append(big, nameEl);
  panel.append(head, tones, nav, body, foot);
  root.appendChild(panel);
  host.appendChild(root);
  const cats = [{ id: "recent", label: "Recent", icon: "clock" }, ...DATA.map(([id, label, icon]) => ({ id, label, icon }))];
  const catBtn = /* @__PURE__ */ new Map();
  cats.forEach((c, i) => {
    const b = aqEl("button", "mmaqe__cat", { type: "button", role: "tab", "aria-label": c.label, title: c.label, "aria-current": "false", tabindex: i ? "-1" : "0" });
    b.innerHTML = aqIcon(c.icon, 19);
    b.addEventListener("click", () => jump(c.id));
    nav.appendChild(b);
    catBtn.set(c.id, b);
  });
  nav.appendChild(marker);
  nav.addEventListener("keydown", (e) => {
    const bs = [...catBtn.values()], i = bs.indexOf(document.activeElement);
    if (i < 0 || e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + bs.length) % bs.length;
    bs.forEach((b, k) => b.tabIndex = k === n ? 0 : -1);
    bs[n].focus();
  });
  const cell = (x) => {
    const b = aqEl("button", "mmaqe__e", { type: "button", tabindex: "-1", "aria-label": x.name, "data-e": x.e });
    b.appendChild(aqEl("span", "", { "aria-hidden": "true" }, x.tone ? withTone(x.e, tone) : x.e));
    return b;
  };
  const sections = /* @__PURE__ */ new Map();
  function section(id, label, list) {
    const sec = aqEl("section", "mmaqe__sec", { "aria-label": label, "data-cat": id });
    const h = aqEl("h3", "mmaqe__sh", {}, label);
    const g = aqEl("div", "mmaqe__grid", { role: "group", "aria-label": label });
    g.append(...list.map(cell));
    sec.append(h, g);
    return sec;
  }
  function build() {
    body.replaceChildren();
    sections.clear();
    const r = section("recent", "Recent", recent.map((e) => byE.get(e)).filter(Boolean));
    if (!recent.length) r.hidden = true;
    sections.set("recent", r);
    body.appendChild(r);
    for (const [id, label] of DATA) {
      const s = section(id, label, all.filter((x) => x.cat === id));
      sections.set(id, s);
      body.appendChild(s);
    }
    rove(body.querySelector(".mmaqe__e"));
  }
  const cells = () => [...body.querySelectorAll("section:not([hidden]) .mmaqe__e")];
  let at = null;
  function rove(b, focus = false) {
    if (at) at.tabIndex = -1, at.classList.remove("is-at");
    at = b;
    if (!at) return preview(null);
    at.tabIndex = 0;
    if (focus) {
      at.focus({ preventScroll: true });
      keepInView(at);
    }
    preview(at);
  }
  function keepInView(b) {
    const top = b.offsetTop, h = b.offsetHeight, head2 = 34;
    if (top - head2 < body.scrollTop) body.scrollTop = top - head2 - 4;
    else if (top + h > body.scrollTop + body.clientHeight) body.scrollTop = top + h - body.clientHeight + 6;
  }
  function info(b) {
    const x = byE.get(b.dataset.e);
    return { x, emoji: x.tone ? withTone(x.e, tone) : x.e };
  }
  function preview(b) {
    if (!b) {
      big.textContent = withTone("\u{1F44B}", tone);
      nameEl.innerHTML = 'Pick an emoji<span class="mmaqe__code">or search by name</span>';
      return;
    }
    const { x, emoji } = info(b);
    big.textContent = emoji;
    nameEl.innerHTML = `${aqEsc(x.name)}<span class="mmaqe__code">${shortcode(x.name)}</span>`;
  }
  function pick(b) {
    const { x, emoji } = info(b);
    b.classList.remove("is-pick");
    void b.offsetWidth;
    b.classList.add("is-pick");
    const p = { emoji, name: x.name, shortcode: shortcode(x.name) };
    if (ta) fly(b, emoji);
    opts.onSelect?.(p);
    recent = [x.e, ...recent.filter((e) => e !== x.e)].slice(0, cols * 2);
    save();
    window.setTimeout(refreshRecent, ta && !reduced ? 420 : 0);
    say(`${x.name} ${ta ? "added" : "picked"}`);
  }
  function fly(b, emoji) {
    const t = ta;
    const caret = t.selectionEnd ?? t.value.length;
    const insert = () => {
      const s = t.selectionStart ?? t.value.length, e = t.selectionEnd ?? s;
      t.setRangeText(emoji, s, e, "end");
      t.dispatchEvent(new Event("input", { bubbles: true }));
      t.scrollLeft = t.scrollWidth;
    };
    if (reduced) return insert();
    const from = aqBox(root, b.firstElementChild), tb = aqBox(root, t), c = aqCaret(t, caret);
    const toX = tb.x + aqClamp(c.x - t.scrollLeft, 8, tb.w - 30), toY = tb.y + c.y + 2;
    const g = aqEl("span", "mmaqe__fly", { "aria-hidden": "true" }, emoji);
    root.appendChild(g);
    const mx2 = (from.x + toX) / 2, my = Math.min(from.y, toY) - 46;
    g.animate(
      [
        { transform: `translate(${from.x}px,${from.y}px) scale(1)` },
        { transform: `translate(${mx2}px,${my}px) scale(1.25)`, offset: 0.45 },
        { transform: `translate(${toX}px,${toY}px) scale(.68)` }
      ],
      { duration: 420, easing: "cubic-bezier(.3,.7,.3,1)" }
    ).onfinish = () => (g.remove(), insert());
  }
  function refreshRecent() {
    const sec = sections.get("recent");
    const g = sec.querySelector(".mmaqe__grid");
    const old = new Map([...g.children].map((c) => [c.dataset.e, c]));
    const before = new Map([...old].map(([k, v]) => [k, v.getBoundingClientRect()]));
    const next = recent.map((e) => old.get(e) ?? cell(byE.get(e)));
    g.replaceChildren(...next);
    sec.hidden = !recent.length;
    if (!reduced)
      for (const el of next) {
        const a = before.get(el.dataset.e);
        if (!a) {
          el.animate([{ transform: "scale(.4)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,.9,.3,1.3)" });
          continue;
        }
        const b = el.getBoundingClientRect(), k = b.width / (el.offsetWidth || 1) || 1;
        const dx = (a.left - b.left) / k, dy = (a.top - b.top) / k;
        if (dx || dy) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.9,.25,1.1)" });
      }
    spy();
  }
  function save() {
    if (!opts.persist || typeof localStorage === "undefined") return;
    try {
      localStorage.setItem(opts.persist, JSON.stringify({ recent, tone }));
    } catch {
    }
  }
  function setTone(t) {
    tone = aqClamp(t, 0, 5);
    toneBtn.textContent = withTone("\u270B", tone);
    toneBtn.setAttribute("aria-label", `Skin tone: ${TONE_NAMES[tone]}`);
    [...tones.children].forEach((b, i) => b.setAttribute("aria-checked", String(i === tone)));
    for (const b of body.querySelectorAll(".mmaqe__e")) {
      const x = byE.get(b.dataset.e);
      if (x?.tone) b.firstElementChild.textContent = withTone(x.e, tone);
    }
    preview(at);
    save();
  }
  let undismiss = () => {
  };
  function openTones() {
    tones.hidden = false;
    toneBtn.setAttribute("aria-expanded", "true");
    const bs = [...tones.children];
    if (!reduced) bs.forEach((b, i) => b.animate([{ transform: `translateX(${(bs.length - i) * 10}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 220, delay: (bs.length - 1 - i) * 22, easing: "cubic-bezier(.2,.9,.3,1.2)", fill: "backwards" }));
    undismiss = aqDismiss(tones, (k) => closeTones(k));
  }
  function closeTones(focusBack) {
    if (tones.hidden) return;
    tones.hidden = true;
    toneBtn.setAttribute("aria-expanded", "false");
    undismiss();
    if (focusBack) toneBtn.focus();
  }
  toneBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (tones.hidden) {
      openTones();
      tones.children[tone].focus();
    } else closeTones(false);
  });
  tones.addEventListener("keydown", (e) => {
    const bs = [...tones.children], i = bs.indexOf(document.activeElement);
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") e.preventDefault(), bs[(i + (e.key === "ArrowRight" ? 1 : -1) + bs.length) % bs.length].focus();
  });
  const mk = { x: { x: 0, v: 0 } };
  let mx = 0, cur = "";
  const loop = aqLoop(root, (dt) => {
    const m = aqSpring(mk.x, mx, dt, 300, 26);
    marker.style.transform = `translateX(${mk.x.x}px)`;
    return m;
  });
  function setCat(id, snap = false) {
    if (id === cur && !snap) return;
    cur = id;
    for (const [k, b2] of catBtn) b2.setAttribute("aria-current", String(k === id));
    const b = catBtn.get(id);
    mx = b.offsetLeft + b.offsetWidth / 2 - 12;
    if (snap || reduced) mk.x.x = mx, marker.style.transform = `translateX(${mx}px)`;
    else loop.kick();
  }
  function spy() {
    if (searching) return;
    let id = "recent";
    for (const [k, s] of sections) if (!s.hidden && s.offsetTop <= body.scrollTop + 12) id = k;
    if (body.scrollTop + body.clientHeight >= body.scrollHeight - 2) id = DATA[DATA.length - 1][0];
    setCat(id);
  }
  function jump(id, smooth = !reduced) {
    if (searching) sIn.value = "", search("");
    const s = sections.get(id);
    if (!s || s.hidden) return;
    setCat(id);
    body.scrollTo({ top: s.offsetTop, behavior: smooth ? "smooth" : "auto" });
    say(cats.find((c) => c.id === id).label);
  }
  body.addEventListener("scroll", spy, { passive: true });
  let searching = false;
  let results = null;
  function search(q) {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    searching = terms.length > 0;
    nav.classList.toggle("is-dim", searching);
    results?.remove();
    results = null;
    for (const s of sections.values()) s.style.display = searching ? "none" : "";
    if (!searching) {
      rove(cells()[0] ?? null);
      body.scrollTop = 0;
      spy();
      return;
    }
    const words = (x) => [x.name, ...x.kw].join(" ").toLowerCase().split(/[\s-]+/);
    const hit = all.filter((x) => {
      const w = words(x);
      return terms.every((t) => w.some((k) => k.startsWith(t)));
    });
    hit.sort((a, b) => +!a.kw.some((k) => k === terms[0]) - +!b.kw.some((k) => k === terms[0]) || +!a.name.startsWith(terms[0]) - +!b.name.startsWith(terms[0]));
    results = hit.length ? section("search", "Search results", hit) : aqEl("div", "mmaqe__none", {}, `No emoji found for \u201C${q.trim()}\u201D`);
    body.prepend(results);
    body.scrollTop = 0;
    rove(results.querySelector(".mmaqe__e"));
    say(hit.length ? `${hit.length} ${hit.length === 1 ? "result" : "results"}` : "No emoji found");
  }
  sIn.addEventListener("input", () => search(sIn.value));
  sIn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "Enter" && searching) {
      const first = (results ?? body).querySelector(".mmaqe__e");
      if (!first) return;
      e.preventDefault();
      if (e.key === "Enter") return pick(first);
      rove(first, true);
    }
  });
  const visibleCells = () => [...body.querySelectorAll(".mmaqe__e")].filter((b) => b.offsetParent !== null);
  body.addEventListener("keydown", (e) => {
    const b = e.target.closest(".mmaqe__e");
    if (!b) return;
    const list = visibleCells(), i = list.indexOf(b);
    let n = -1;
    if (e.key === "ArrowRight") n = i + 1;
    else if (e.key === "ArrowLeft") n = i - 1;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = list.length - 1;
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const r = b.getBoundingClientRect(), down = e.key === "ArrowDown";
      let best = -1, bd = Infinity;
      for (let k = down ? i + 1 : i - 1; down ? k < list.length : k >= 0; down ? k++ : k--) {
        const q = list[k].getBoundingClientRect();
        if (down ? q.top <= r.top + 2 : q.top >= r.top - 2) continue;
        const dy = Math.abs(q.top - r.top), dx = Math.abs(q.left - r.left);
        if (best >= 0 && dy > Math.abs(list[best].getBoundingClientRect().top - r.top) + 2) break;
        if (dx + dy * 4 < bd) bd = dx + dy * 4, best = k;
      }
      if (best < 0 && e.key === "ArrowUp") {
        e.preventDefault();
        return sIn.focus();
      }
      n = best;
    } else if (e.key === "Escape") {
      e.preventDefault();
      return sIn.focus();
    } else return;
    e.preventDefault();
    if (n >= 0 && n < list.length) rove(list[n], true);
  });
  body.addEventListener("click", (e) => {
    const b = e.target.closest(".mmaqe__e");
    if (b) rove(b), pick(b);
  });
  body.addEventListener("pointerover", (e) => {
    const b = e.target.closest(".mmaqe__e");
    if (b) preview(b);
  });
  body.addEventListener("pointerleave", () => preview(at));
  body.addEventListener("focusin", (e) => {
    const b = e.target.closest(".mmaqe__e");
    if (b && b !== at) rove(b);
  });
  build();
  setTone(tone);
  requestAnimationFrame(() => (setCat("recent", true), spy()));
  const T = aqTimers();
  const find = (e, cat = "search") => body.querySelector(`.mmaqe__sec[data-cat=${cat}] .mmaqe__e[data-e="${e}"]`);
  const hover = (b) => {
    if (!b) return;
    rove(b);
    b.classList.add("is-at");
    keepInView(b);
  };
  const startText = ta?.value ?? "";
  const stopAuto = aqAutoplay(
    root,
    opts.autoplay,
    (n) => {
      T.clear();
      const step = n % 7;
      if (step === 0) {
        if (ta) ta.value = startText, ta.setSelectionRange(ta.value.length, ta.value.length);
        jump("travel", false);
        T.at(300, () => hover(find("\u{1F680}", "travel")));
      } else if (step === 1) {
        const b = find("\u{1F680}", "travel");
        if (b) hover(b), pick(b);
      } else if (step === 2) {
        const word = "party";
        sIn.value = "";
        [...word].forEach((_c, i) => T.at(80 * (i + 1), () => (sIn.value = word.slice(0, i + 1), search(sIn.value))));
        T.at(80 * word.length + 300, () => hover(find("\u{1F389}")));
      } else if (step === 3) {
        const b = find("\u{1F389}");
        if (b) hover(b), pick(b);
      } else if (step === 4) {
        sIn.value = "";
        search("");
        jump("people", false);
        openTones();
        T.at(650, () => (setTone(3), aqPress(tones.children[3]), T.at(380, () => closeTones(false))));
        T.at(1150, () => hover(find("\u{1F44D}", "people")));
      } else if (step === 5) {
        const b = find("\u{1F44D}", "people");
        if (b) hover(b), pick(b);
      } else {
        setTone(0);
        jump("recent", true);
      }
    },
    () => (T.clear(), at?.classList.remove("is-at"))
  );
  return {
    get text() {
      return ta?.value ?? "";
    },
    get recent() {
      return [...recent];
    },
    setSkinTone: setTone,
    search(q) {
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
    }
  };
}
function accentStyle(accent) {
  return { "--stanza-accent": accent, "--stanza-ink": inkFor(accent) };
}
function inkFor(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#2a0f28";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#2a0f28" : "#ffffff";
}
export {
  AQ_ICON,
  accentStyle,
  aqAnnouncer,
  aqAutoplay,
  aqBackdrop,
  aqBox,
  aqCaret,
  aqClamp,
  aqDismiss,
  aqEl,
  aqEsc,
  aqHold,
  aqIcon,
  aqId,
  aqLoop,
  aqPress,
  aqReduced,
  aqReplace,
  aqRoot,
  aqSpring,
  aqTimers,
  aqType,
  createEmojiPicker,
  stanzaInjectCss,
  withTone
};
