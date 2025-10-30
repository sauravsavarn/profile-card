export const languageEmojis = {
  java: "☕️",
  python: "🐍",
  javascript: "📜",
  html: "🌐",
  css: "🎨",
  typescript: "🟦",
  react: "⚛️",
  angular: "🅰️",
  vue: "💚",
  csharp: "🇨#", // Some emojis don't exist, so you can use a creative alternative
  cplusplus: "🧱",
  go: "🐹",
  swift: "🐦",
  php: "🐘",
  // Add more languages and emojis as needed
};

export const getLanguageEmoji = (languageName) => {
  const normalizedName = languageName.toLowerCase();
  return languageEmojis[normalizedName] || "💡"; // Return a default emoji if not found
};
