const PREFIX = ".";
const BOT_NAME = "MSiS-MD";
const OWNER_NAME = "MSiS-MD OWNER";
const MODE = "public";

// Command registry
export const COMMANDS = {
  main: [
    "bot", "uptime", "owner", "alive",
    "ping", "ping2", "menu", "help"
  ],

  ai: [
    "chatgpt", "chatgpt1", "chatgpt2", "chatgpt3",
    "chatgpt4", "chatgptplus", "gpt", "gpt35",
    "gpt4", "gpt4o", "gpt4omini", "claude",
    "claude1", "claude2", "claude3", "claude35",
    "claude4", "claudeopus", "gemini", "gemini1",
    "gemini2", "gemini3", "geminipro", "geminiflash",
    "geminiultra", "grok", "grok1", "grok2",
    "grok3", "grok4", "deepseek", "deepseekv3",
    "deepseekr1", "deepseekcoder", "codegpt",
    "claudecode", "claudecoder", "copilot",
    "blackbox", "llama", "llama2", "llama3",
    "mistral", "mixtral", "qwen", "phi4",
    "bard", "kimi", "perplexity", "askai",
    "brain", "think", "mathgpt", "math"
  ],

  tools: [
    "remini", "blur", "happy", "heart", "angry",
    "sad", "shy", "moon", "confused", "fancy",
    "removebg", "ss", "hashtag", "unblur",
    "calculator", "grammar", "spellcheck",
    "correct", "proofread"
  ],

  anime: [
    "waifu", "neko", "kitsune", "husbando",
    "animegirl", "animeboy", "catgirl", "foxgirl",
    "kawaii", "otaku", "manga", "cosplay",
    "fantasy", "warrior", "samurai", "ninja",
    "demon", "angel", "vampire", "elf",
    "princess", "prince", "chibi", "idol",
    "gamer", "cyberpunk", "aesthetic", "dragon"
  ],

  download: [
    "apk", "play", "video", "song", "drama",
    "cartoon", "movie", "gitdl", "pinterestdl",
    "twitter", "threads", "soundcloud", "spotifyinfo",
    "webtoon", "tiktok", "ttaudio", "fb",
    "tiktokphoto", "tts"
  ],

  search: [
    "yts", "img", "pinterestimg", "lyrics",
    "amazon", "fbsearch", "appstore", "playstore",
    "spotify", "ytmusic", "ytalbum", "google",
    "recipe", "anilist", "weather"
  ],

  group: [
    "vote", "gstatus", "unmute", "mute",
    "tagall", "kick", "promote", "demote",
    "gcpp", "revoke", "link", "ginfo",
    "updategdesc", "updategname", "poll",
    "newgc", "invite", "tag", "requests",
    "accept", "reject", "add"
  ],

  settings: [
    "welcome", "goodbye", "setwelcome", "setgoodbye",
    "banlist", "ban", "unban", "sudo",
    "delsudo", "listsudo", "antiedit", "autoread",
    "antilink", "antidelete", "autoreact",
    "anticall", "autotyping", "online", "mode",
    "prefix", "botname", "ownername", "description",
    "settings"
  ],

  utility: [
    "msg", "binary", "dbinary", "base64",
    "unbase64", "urlencode", "urldecode",
    "timenow", "date", "url", "calculate",
    "readmore"
  ],

  fun: [
    "ringtone", "compatibility", "aura", "roast",
    "8ball", "compliment", "lovetest", "emoji",
    "quote", "ship", "breakup", "propose",
    "crush", "roll", "coinflip", "flip",
    "pick", "rate", "joke", "truth", "dare",
    "fact", "character", "repeat", "numbergame"
  ],

  respect: [
    "respect", "salute", "salam", "adab",
    "jazakallah", "shukria", "thankyou", "sorry",
    "maafi", "izzat", "mashallah", "subhanallah",
    "congratulations", "mubarak", "legend",
    "hero", "champion", "king", "queen"
  ],

  sticker: [
    "take", "sticker"
  ],

  information: [
    "praytime", "news", "weather"
  ]
};

// Commands that require group-admin permission
const ADMIN_COMMANDS = new Set([
  "mute", "unmute", "tagall", "kick",
  "promote", "demote", "revoke", "updategdesc",
  "updategname", "ban", "unban", "antilink",
  "welcome", "goodbye"
]);

// Owner-only commands
const OWNER_COMMANDS = new Set([
  "mode", "prefix", "botname", "ownername",
  "sudo", "delsudo", "listsudo"
]);

export function getAllCommands() {
  return [...new Set(Object.values(COMMANDS).flat())];
}

export function parseCommand(message = "") {
  if (typeof message !== "string") return null;

  const text = message.trim();
  if (!text.startsWith(PREFIX)) return null;

  const parts = text.slice(PREFIX.length).trim().split(/\s+/);
  const name = (parts.shift() || "").toLowerCase();

  if (!/^[a-z0-9_-]{1,40}$/.test(name)) return null;

  return { name, args: parts };
}

export function getMenu() {
  const lines = [
    `🤖 ${BOT_NAME} COMMAND MENU`,
    `Prefix: ${PREFIX}`,
    `Mode: ${MODE}`,
    `Commands: ${getAllCommands().length}`,
    ""
  ];

  for (const [category, commands] of Object.entries(COMMANDS)) {
    lines.push(`━━ ${category.toUpperCase()} ━━`);
    lines.push(commands.map(cmd => `${PREFIX}${cmd}`).join(" | "));
    lines.push("");
  }

  return lines.join("\n");
}

export function handleCommand(message, context = {}) {
  const parsed = parseCommand(message);
  if (!parsed) return null;

  const { name, args } = parsed;
  const allCommands = getAllCommands();

  if (!allCommands.includes(name)) {
    return `❌ Unknown command. Type ${PREFIX}menu`;
  }

  if (OWNER_COMMANDS.has(name) && !context.isOwner) {
    return "❌ এই কমান্ড শুধু Owner ব্যবহার করতে পারবেন।";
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
      return "🏓 Pong! MSiS-MD is online.";

    case "alive":
    case "bot":
      return "✅ MSiS-MD is running.";

    case "owner":
      return `👑 Owner: ${OWNER_NAME}`;

    default:
      return `⚙️ .${name} কমান্ডটি রেজিস্ট্রি হয়েছে, কিন্তু এর কাজের ফাংশন এখনো যুক্ত করা হয়নি।`;
  }
    }
