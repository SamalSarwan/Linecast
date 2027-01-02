import { useAuth } from "@clerk/expo";

import { useVoicesQuery } from "@/hooks/queries/use-voices-query";
import { useClipPlayer } from "@/hooks/use-clip-player";
import { useSupabase } from "@/hooks/use-supabase";
import { cachedAudio, downloadAudio, saveAudio } from "@/lib/audio-cache";
import { getAudioUrl } from "@/lib/services/generations";
import { previewPath } from "@/lib/services/voices";

// Plays a short sample of a voice. The first tap gets it from our server (api/voice-preview) and caches
// the MP3 on the phone; later taps play the cached file. Previews don't count toward the monthly limit.
// A cloned voice plays the line recorded in it when it was made, so it costs no request at all.
export function useVoicePreview() {
  const clips = useClipPlayer();
  const supabase = useSupabase();
  const { getToken } = useAuth();
  const clones = useVoicesQuery().data;

  const load = async (voiceId: string) => {
    const cached = cachedAudio(`preview-${voiceId}`);
    if (cached) return cached;

    const clone = clones?.find((voice) => voice.id === voiceId);
    if (clone) {
      const path = previewPath(clone);
      if (!path) throw new Error("This voice has no preview.");
      const url = await getAudioUrl(supabase, path);
      return downloadAudio(`preview-${voiceId}`, url);
    }

    const response = await fetch(`/api/voice-preview?voice=${voiceId}`, {
      headers: { Authorization: `Bearer ${await getToken()}` },
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      throw new Error(body?.error ?? "Couldn't load this preview. Try again.");
    }
    return saveAudio(`preview-${voiceId}`, await response.arrayBuffer());
  };

  return {
    ...clips,
    toggle: (voiceId: string) => clips.toggle(voiceId, () => load(voiceId)),
  };
}
