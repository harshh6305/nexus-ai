/**
 * API service for communicating with the backend on port 8080.
 * All requests are proxied via Vite's dev server config.
 */

const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Sends a chat message to the backend and returns the assistant's response.
 * @param {Array<{role: string, content: string}>} messages - Conversation history
 * @param {AbortSignal} [signal] - Optional abort signal for cancellation
 * @returns {Promise<{role: string, content: string, imageUrl?: string}>}
 */
export async function sendMessage(messages, signal) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => 'Unknown error');
    throw new Error(`Server error ${response.status}: ${errorBody}`);
  }

  return response.json();
}

/**
 * Checks if the backend server is reachable.
 * @returns {Promise<boolean>}
 */
export async function healthCheck() {
  try {
    const response = await fetch(`${API_BASE}/health`, { method: 'GET' });
    return response.ok;
  } catch {
    return false;
  }
}
