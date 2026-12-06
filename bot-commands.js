const PREFIX = ".";
const BOT_NAME = "MSiS-MD";
const OWNER_NAME = process.env.OWNER_NAME || "MSiS-MD OWNER";
const MODE = "public";

export const COMMANDS = {
  tools: ["remini","blur","happy","heart","angry","sad","shy","moon","confused","fancy","removebg","ss","hashtag","unblur"],
  ai: ["chatgpt","chatgpt1","chatgpt2","chatgpt3","chatgpt4","chatgptplus","gpt","gpt35","gpt4","gpt4o","gpt4omini","claude","claude1","claude2","claude3","claude35","claude4","claudeopus","gemini","gemini1","gemini2","gemini3","geminipro","geminiflash","geminiultra","grok","grok1","grok2","grok3","grok4","deepseek","deepseekv3","deepseekr1","deepseekcoder","codegpt","claudecode","claudecoder","copilot","blackbox","llama","llama2","llama3","mistral","mixtral","qwen","phi4","bard","kimi","perplexity","askai","brain","think","mathgpt","math","islamic","grammar","proofread"],
  anime: ["waifu","neko","kitsune","husbando","animegirl","animeboy","catgirl","foxgirl","kawaii","otaku","manga","cosplay","schoolgirl","maid","uniform","fantasy","warrior","samurai","ninja","magical","demon","angel","vampire","elf","princess","chibi","idol","gamer","cyberpunk","aesthetic","spring","summer","autumn","winter","rain","snow","sunset","ocean","forest","flower","dragon","creature"],
  misc: ["vv3"],
  owner: ["vv","block","unblock","blocklist","sahil","pair","leave","hidetag","ik","fullpp","countx","count"],
  download: ["autodownload","apk","play","video","song","drama","cartoon","movie","mega","gitdl","pinterestdl","twitter","threads","soundcloud","spotifyalbum","spotifyinfo","webtoon","tiktok","ttaudio","fb","tiktokphoto","tts","tt","instagram","mediafire","tgsticker"],
  main: ["bot","uptime","owner","alive","ping","ping2","menu","help"],
  boydp: Array.from({length:22},(_,i)=>`boydp${i+1}`),
  whatsapp: ["cid"],
  other: ["weather","getpp"],
  group: ["chreact","vote","gstatus","unmute","mute","tagall","kick","promote","demote","gcpp","revoke","link","ginfo","updategdesc","updategname","poll","out","newgc","end","join","invite","tag","acceptall","rejectall","requests","accept","reject","add","gstatus2"],
  image: ["couplepp","pies","dewatermark"],
  downloader: ["instagram","mediafire"],
  admin: ["del"],
  search: ["yts","img","pinterestimg","lyrics","amazon","fbsearch","appstore","playstore","spotify","spotifyweb","spotifyplaylist","ytmusic","ytalbum","soundcloud","cookpad","recipe","manga","anilist","google"],
  fun: ["ringtone","compatibility","aura","roast","8ball","compliment","lovetest","emoji","quote","bacha","bachi","ship","breakup","husband","wife","propose","crush","kiss2","roll","coinflip","flip","pick","shapar","rate","joke","truth","dare","fact","pickupline","character","repeat","send"],
  funtext: ["love","missyou","goodmorning","goodnight","sorrytext","thankstext","friendship","comedytext","sadtext","romantictext"],
  news: ["news","latestnews"],
  girldp: Array.from({length:22},(_,i)=>`girldp${i+1}`),
  maker: ["iphonechat"],
  settings: ["statuslike","antistatus","botdp","welcome","goodbye","setwelcome","setgoodbye","banlist","ban","unban","sudo","delsudo","listsudo","antiedit","editpath","autoread","antilink","antidelete","recording","statusview","autoreact","anticall","anticallmsg","adminaction","autotyping","online","mode","prefix","botname","ownername","ownernumber","description","stickername","delpath","reactemojis","owneremojis","settings"],
  utility: ["msg","rcolor","binary","dbinary","base64","unbase64","urlencode","urldecode","timenow","date","url"],
  convert: ["npm","readmore"],
  information: ["praytime"],
  respect: ["respect","salute","salam","adab","jazakallah","shukria","thankyou","sorry","maafi","izzat","mashallah","subhanallah","congratulations","mubarak","legend","hero","champion","king","queen"],
  sticker: ["take","sticker"],
  utilities: ["calculate"],
  unban: ["unban","unbanlist","unbanguide",...Array.from({length:48},(_,i)=>`unban${i+1}`)],
  safe_alternatives: ["publicprofile","publicgithub","safejoke","friendlyroast","compliment","privacyhelp"]
};

export const COMMAND_LIST = [...new Set(Object.values(COMMANDS).flat())];

const ADMIN_COMMANDS = new Set([
  "chreact","gstatus","unmute","mute","tagall","kick","promote",
  "demote","revoke","updategdesc","updategname","out","end",
  "acceptall","rejectall","requests","accept","reject","add","del",
  "ban","unban","welcome","goodbye","setwelcome","setgoodbye",
  "antilink","antidelete","antiedit"
]);

const OWNER_COMMANDS = new Set([
  "vv","block","unblock","blocklist","sahil","pair","leave",
  "mode","prefix","botname","ownername","ownernumber","sudo",
  "delsudo","listsudo","botdp","description","editpath","delpath",
  "owneremojis"
]);

const READY_HANDLERS = new Set([
  "menu","help","ping","ping2","alive","bot","owner","count"
]);

export function getAllCommands() {
  return COMMAND_LIST;
}

export function parseCommand(message="", prefix=PREFIX) {
  if (typeof message !== "string" || !prefix) return null;
  const input = message.trim();
  if (!input.startsWith(prefix)) return null;

  const parts = input.slice(prefix.length).trim().split(/\s+/);
  const name = (parts.shift() || "").toLowerCase();

  if (!/^[a-z0-9_-]{1,40}$/.test(name)) return null;
  return {name,args:parts};
}

export function getMenu() {
  const lines = [
    `🤖 ${BOT_NAME} COMMAND MENU`,
    `Prefix: ${PREFIX}`,
    `Mode: ${MODE}`,
    `Registered names: ${COMMAND_LIST.length}`,
    "Registered does not mean implemented.",
    ""
  ];

  for (const [category,commands] of Object.entries(COMMANDS)) {
    lines.push(`━━ ${category.toUpperCase()} ━━`);
    lines.push(commands.map(command=>PREFIX+command).join(" | "));
    lines.push("");
  }

  return lines.join("\n");
}

export function getCommandStatus(name) {
  const command = String(name || "").toLowerCase();
  if (!COMMAND_LIST.includes(command)) return "unknown";
  return READY_HANDLERS.has(command)
    ? "ready"
    : "registered_not_implemented";
}

export function handleCommand(message,context={}) {
  const parsed = parseCommand(message,context.prefix || PREFIX);
  if (!parsed) return null;

  const {name} = parsed;

  if (!COMMAND_LIST.includes(name)) {
    return `❌ Unknown command. Type ${context.prefix || PREFIX}menu`;
  }

  if (OWNER_COMMANDS.has(name) && !context.isOwner) {
    return "❌ এই কমান্ড শুধু বট Owner ব্যবহার করতে পারবেন।";
  }

  if (ADMIN_COMMANDS.has(name)) {
    if (!context.isGroup) {
      return "এই কমান্ড শুধু গ্রুপে ব্যবহার করা যাবে।";
    }
    if (!context.isAdmin && !context.isOwner) {
      return "শুধু গ্রুপ অ্যাডমিন এই কমান্ড ব্যবহার করতে পারবেন।";
    }
  }

  switch (name) {
    case "menu":
    case "help":
      return getMenu();

    case "ping":
    case "ping2":
      return "🏓 Pong! MSiS-MD is responding.";

    case "alive":
    case "bot":
      return "✅ MSiS-MD is running.";

    case "owner":
      return `👑 Owner: ${OWNER_NAME}`;

    case "count":
      return `📚 Registered command names: ${COMMAND_LIST.length}`;

    default:
      return `⚙️ .${name} তালিকায় আছে, কিন্তু এর কার্যকর ফাংশন/API এখনো সংযুক্ত হয়নি।`;
  }
  }
