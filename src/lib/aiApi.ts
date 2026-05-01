/**
 * AI API configuration placeholder.
 * Replace these values with your actual AI service credentials.
 */

export const AI_CONFIG = {
  /** Base URL for the AI voice/navigation API */
  apiBaseUrl: process.env.NEXT_PUBLIC_AI_API_URL ?? "http://localhost:8000",

  /** WebSocket endpoint for real-time voice streaming */
  wsEndpoint: process.env.NEXT_PUBLIC_AI_WS_URL ?? "ws://localhost:8000/ws",

  /** API key — should be set via environment variables, never hardcoded */
  apiKey: process.env.NEXT_PUBLIC_AI_API_KEY ?? "",

  /** Voice model identifier */
  voiceModel: process.env.NEXT_PUBLIC_AI_VOICE_MODEL ?? "default",

  /** Language code for voice recognition */
  language: "en-US",
} as const;

/**
 * Supported AI commands that the VoiceNavigator can dispatch.
 * Extend this union as new AI-driven actions are added.
 */
export type AICommand =
  | { type: "navigate"; target: string }
  | { type: "scroll"; direction: "up" | "down" }
  | { type: "highlight"; elementId: string }
  | { type: "speak"; message: string };

/**
 * Sends a command to the AI backend and returns the response.
 * Placeholder — implement with your actual API client.
 */
export async function sendAICommand(command: AICommand): Promise<unknown> {
  const response = await fetch(`${AI_CONFIG.apiBaseUrl}/command`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(AI_CONFIG.apiKey
        ? { Authorization: `Bearer ${AI_CONFIG.apiKey}` }
        : {}),
    },
    body: JSON.stringify(command),
  });

  if (!response.ok) {
    throw new Error(`AI API error: ${response.status}`);
  }

  return response.json();
}
