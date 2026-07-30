const NETWORK_MESSAGES = [
  "failed to fetch",
  "networkerror when attempting to fetch resource",
  "network request failed",
  "load failed",
  "fetch failed",
];

const SERVER_UNREACHABLE = "Server tidak dapat dijangkau.";

function isEnglishNetworkMessage(message: string) {
  const lower = message.toLowerCase();
  return NETWORK_MESSAGES.some((m) => lower.includes(m));
}

export function indonesianApiMessage(
  status: number,
  bodyMessage?: string | null,
): string {
  const msg = typeof bodyMessage === "string" ? bodyMessage.trim() : "";

  if (msg && !isEnglishNetworkMessage(msg)) {
    if (/^not found\.?$/i.test(msg)) return "Data tidak ditemukan";
    if (/^method .* not allowed\.?$/i.test(msg)) {
      return "Metode permintaan tidak diizinkan";
    }
    return msg;
  }

  switch (status) {
    case 0:
      return SERVER_UNREACHABLE;
    case 400:
      return "Data yang dikirim tidak valid";
    case 404:
      return "Data tidak ditemukan";
    case 405:
      return "Metode permintaan tidak diizinkan";
    case 500:
    case 502:
    case 503:
      return "Terjadi kesalahan pada server. Coba lagi nanti.";
    default:
      return "Terjadi kesalahan. Silakan coba lagi.";
  }
}

export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim()) {
    if (isEnglishNetworkMessage(error.message)) {
      return SERVER_UNREACHABLE;
    }
    return error.message;
  }
  return fallback;
}
