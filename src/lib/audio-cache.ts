import { randomUUID } from "expo-crypto";
import { File, Paths } from "expo-file-system";

// Audio kept in the app's cache folder, so a voice preview is generated once per phone, not on every tap.
// The OS may clear the cache when storage is low; the file is then generated or downloaded again.
// Most files are MP3s; a cloned voice's recorded sample keeps its own extension (usually m4a).
export function cachedAudio(name: string, extension = "mp3") {
  const file = new File(Paths.cache, `${name}.${extension}`);
  return file.exists ? file.uri : null;
}

// Writes under a temporary name and renames it once complete, so a save that stops halfway (no space, no
// signal, app closed) never leaves a broken file that cachedAudio would return.
async function saveComplete(
  name: string,
  extension: string,
  write: (temporary: File) => Promise<unknown>,
) {
  const temporary = new File(Paths.cache, `${randomUUID()}.part`);
  const file = new File(Paths.cache, `${name}.${extension}`);
  const { uri } = file;
  try {
    await write(temporary);
    if (!temporary.size) throw new Error("The audio was empty. Try again.");
    await temporary.move(file, { overwrite: true });
    return uri;
  } catch (error) {
    if (temporary.exists) temporary.delete();
    throw error;
  }
}

export async function saveAudio(
  name: string,
  audio: ArrayBuffer,
  extension = "mp3",
) {
  return saveComplete(name, extension, async (temporary) => {
    temporary.create();
    await temporary.write(new Uint8Array(audio));
  });
}

// Downloads a stored file into the cache (for playing or sharing a clip made on another phone)
export async function downloadAudio(
  name: string,
  url: string,
  extension = "mp3",
) {
  const cached = cachedAudio(name, extension);
  if (cached) return cached;
  return saveComplete(name, extension, (temporary) =>
    File.downloadFileAsync(url, temporary),
  );
}

export function deleteCachedAudio(name: string, extension = "mp3") {
  const file = new File(Paths.cache, `${name}.${extension}`);
  if (file.exists) file.delete();
}
