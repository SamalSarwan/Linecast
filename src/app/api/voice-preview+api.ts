import { createRemoteJWKSet, jwtVerify } from "jose";

import { createSpeech } from "@/lib/services/openrouter";
import { findLibraryVoice, PREVIEW_LINE } from "@/lib/voices";

// The publishable key holds the address of our Clerk instance: pk_test_<base64 of "host$">
const clerkUrl = `https://${atob(
  process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!.split("_")[2],
).slice(0, -1)}`;
const clerkKeys = createRemoteJWKSet(
  new URL(`${clerkUrl}/.well-known/jwks.json`),
);

async function isSignedIn(request: Request) {
  const token = request.headers.get("Authorization")?.replace("Bearer ", "");
  if (!token) return false;
  try {
    await jwtVerify(token, clerkKeys, {
      issuer: clerkUrl,
      algorithms: ["RS256"],
      clockTolerance: 5,
    });
    return true;
  } catch (error) {
    console.warn("Rejected a session token", error);
    return false;
  }
}

// Each preview is the same for everyone, so generate it once while the server runs
const previews = new Map<string, Promise<ArrayBuffer>>();

function getPreview(voiceId: string) {
  let preview = previews.get(voiceId);
  if (!preview) {
    preview = createSpeech({ input: PREVIEW_LINE, voice: voiceId }).then(
      ({ audio }) => audio,
    );
    previews.set(voiceId, preview);
    // A failed one can be tried again
    preview.catch(() => previews.delete(voiceId));
  }
  return preview;
}

/** GET /api/voice-preview?voice=<library voice id>: an MP3. Signed-in users and library voices only. */
export async function GET(request: Request) {
  if (!(await isSignedIn(request))) {
    return Response.json(
      { error: "Sign in to play previews." },
      { status: 401 },
    );
  }

  const voice = findLibraryVoice(
    new URL(request.url).searchParams.get("voice"),
  );
  if (!voice) {
    return Response.json({ error: "Unknown voice." }, { status: 404 });
  }

  try {
    return new Response(await getPreview(voice.id), {
      headers: { "Content-Type": "audio/mpeg" },
    });
  } catch (error) {
    console.error("Voice preview failed", error);
    const message =
      error instanceof Error ? error.message : "Couldn't load this preview.";
    return Response.json({ error: message }, { status: 502 });
  }
}
