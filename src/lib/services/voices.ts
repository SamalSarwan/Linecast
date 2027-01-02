import type { SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "expo-crypto";

// Only the user's cloned voices; library voices live in the app code.
// Fish clones on the fly: every request in a cloned voice sends the recorded sample along with it,
// so there's no Fish voice id (fish_voice_id stays empty) and the sample in Storage is the voice.
export type Voice = {
  id: string;
  user_id: string;
  name: string;
  color: string | null;
  fish_voice_id: string | null;
  clip_path: string | null;
  // Optional photo shown instead of the initial
  photo_path: string | null;
  created_at: string;
};

// The audio a sample can be in: what the phone records (m4a), or an uploaded file
export const SAMPLE_TYPES: Record<string, string> = {
  m4a: "audio/mp4",
  mp3: "audio/mpeg",
  wav: "audio/wav",
  aac: "audio/aac",
};

// Each clone gets the next colour, so two clones don't look the same
const CLONE_COLORS = ["#2350c8", "#1f7a68", "#b4562b", "#6b4fa8"];

export function sampleExtension(voice: Pick<Voice, "clip_path">) {
  return voice.clip_path?.split(".").pop() ?? "m4a";
}

// Each clone has a folder in the user's part of the audio bucket:
// <user_id>/voices/<voice_id>/sample.m4a (the recording), preview.mp3 (a line in the cloned voice)
// and, if you added one, photo.jpg
export function previewPath(voice: Pick<Voice, "clip_path">) {
  return voice.clip_path?.replace(/[^/]+$/, "preview.mp3") ?? null;
}

export async function getVoices(supabase: SupabaseClient, userId: string) {
  const { data, error } = await supabase
    .from("voices")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Voice[];
}

// Saves a clone: the files first, then the row that points to them. A half-saved clone never shows up
// or counts toward the plan's limit, even if the connection drops partway.
export async function createVoice(
  supabase: SupabaseClient,
  userId: string,
  {
    name,
    count,
    sample,
    extension,
    preview,
    photo,
  }: {
    name: string;
    count: number;
    sample: ArrayBuffer;
    extension: string;
    preview: ArrayBuffer;
    photo?: ArrayBuffer;
  },
) {
  const id = randomUUID();
  const folder = `${userId}/voices/${id}`;
  const samplePath = `${folder}/sample.${extension}`;
  const photoPath = photo ? `${folder}/photo.jpg` : null;
  const bucket = supabase.storage.from("audio");

  try {
    const uploads = await Promise.all([
      bucket.upload(samplePath, sample, {
        contentType: SAMPLE_TYPES[extension],
      }),
      bucket.upload(`${folder}/preview.mp3`, preview, {
        contentType: "audio/mpeg",
      }),
      ...(photo && photoPath
        ? [bucket.upload(photoPath, photo, { contentType: "image/jpeg" })]
        : []),
    ]);
    const failed = uploads.find((upload) => upload.error);
    if (failed?.error) throw failed.error;

    const { data, error } = await supabase
      .from("voices")
      .insert({
        id,
        user_id: userId,
        name,
        color: CLONE_COLORS[count % CLONE_COLORS.length],
        clip_path: samplePath,
        photo_path: photoPath,
      })
      .select()
      .single();
    if (error) throw error;
    return data as Voice;
  } catch (saveError) {
    // The row can exist even though its reply got lost, so the files only go once it's surely gone
    const { error } = await supabase.from("voices").delete().eq("id", id);
    if (!error)
      await bucket.remove([
        samplePath,
        `${folder}/preview.mp3`,
        ...(photoPath ? [photoPath] : []),
      ]);
    throw saveError;
  }
}

export async function renameVoice(
  supabase: SupabaseClient,
  voiceId: string,
  name: string,
) {
  const { error } = await supabase
    .from("voices")
    .update({ name })
    .eq("id", voiceId);
  if (error) throw error;
}

// Removes the clone's files, then its row. Voice-overs already recorded in it keep playing.
export async function deleteVoice(supabase: SupabaseClient, voice: Voice) {
  const paths = [voice.clip_path, previewPath(voice), voice.photo_path].filter(
    (path): path is string => !!path,
  );
  if (paths.length) {
    const { error } = await supabase.storage.from("audio").remove(paths);
    if (error) throw error;
  }

  const { error } = await supabase.from("voices").delete().eq("id", voice.id);
  if (error) throw error;
}
