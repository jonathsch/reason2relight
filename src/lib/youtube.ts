// Video id from any YouTube link (watch?v=, youtu.be/, /embed/, /shorts/, /live/) or a bare id; "" for "".
export function youtubeId(url: string): string {
  const s = url.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  if (s && !m) throw new Error(`cannot find a YouTube video id in "${url}"`);
  return m ? m[1] : "";
}

// Link for the header button: the canonical short URL, or "#" while no video is set.
export function youtubeLink(url: string): string {
  const id = youtubeId(url);
  return id ? `https://youtu.be/${id}` : "#";
}
