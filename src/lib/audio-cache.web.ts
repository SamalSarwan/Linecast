// The browser version of audio-cache.ts, where expo-file-system doesn't work: audio is kept in
// memory until the page reloads.
const urls = new Map<string, string>();

const keyOf = (name: string, extension: string) => `${name}.${extension}`;

export function cachedAudio(name: string, extension = "mp3") {
  return urls.get(keyOf(name, extension)) ?? null;
}

export async function saveAudio(
  name: string,
  audio: ArrayBuffer,
  extension = "mp3",
) {
  deleteCachedAudio(name, extension);
  const type = extension === "mp3" ? "audio/mpeg" : "audio/mp4";
  const url = URL.createObjectURL(new Blob([audio], { type }));
  urls.set(keyOf(name, extension), url);
  return url;
}

// Browsers can play the address itself
export async function downloadAudio(
  _name: string,
  url: string,
  _extension = "mp3",
) {
  return url;
}

export function deleteCachedAudio(name: string, extension = "mp3") {
  const url = urls.get(keyOf(name, extension));
  if (url) URL.revokeObjectURL(url);
  urls.delete(keyOf(name, extension));
}
