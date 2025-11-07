import Ably from "ably";

export async function GET() {
  const client = new Ably.Rest({
    key: process.env.NEXT_PUBLIC_ABLY_API_KEY,
  });

  const tokenRequest = await client.auth.createTokenRequest({
    clientId: "chat-user-" + Math.random().toString(36).substr(2, 9),
  });

  return Response.json(tokenRequest);
}
