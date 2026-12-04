export interface ContactMessage {
  name: string;
  email: string;
  topic?: string;
  message: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  message: string;
}

/** Phase 06 integration boundary. No endpoint is configured; this function must not pretend to send. */
export async function submitContactMessage(
  _message: ContactMessage,
): Promise<ContactSubmissionResult> {
  return {
    ok: false,
    message: "The contact service is not connected. No message was sent.",
  };
}
