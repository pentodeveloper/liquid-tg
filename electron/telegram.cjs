const tdl = require("tdl");
const { getTdjson } = require("prebuilt-tdlib");

let configured = false;

function configureTDLib() {
  if (configured) return;
  tdl.configure({
    tdjson: getTdjson(),
    verbosityLevel: 1
  });
  configured = true;
}

function createTelegramClient({ apiId, apiHash, databaseDirectory }) {
  if (!apiId || !apiHash) {
    throw new Error("Telegram API ID and API Hash are required. Get them at https://my.telegram.org.");
  }

  configureTDLib();

  const client = tdl.createClient({
    apiId: Number(apiId),
    apiHash: String(apiHash),
    databaseDirectory,
    filesDirectory: databaseDirectory,
    systemLanguageCode: "ru",
    deviceModel: "Liquid TG",
    applicationVersion: "0.1.0"
  });

  client.on("error", (error) => {
    console.error("[TDLib]", error);
  });

  return client;
}

module.exports = { createTelegramClient };
