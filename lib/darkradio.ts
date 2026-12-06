export const STATUS_URL =
  'https://d36nr0u3xmc4mm.cloudfront.net/index.php/api/streaming/status/8130/86995530747bc1b53bbc817edbc6bf90/SV3BR';
export const SCHEDULE_URL = 'https://www.darkradio.com.br/programacao';
const HISTORY_SIZE = 10;

export type ScheduleItem = { time: string; program: string; broadcaster: string; photo: string | null };

export const addToHistory = (list: string[], track: string) =>
  list[0] === track ? list : [track, ...list].slice(0, HISTORY_SIZE);

// shortcut: scrapes the site's HTML (no JSON API for the schedule); update if the markup changes.
export function parseSchedule(html: string): ScheduleItem[] {
  return html
    .split('id="program-schedule-')
    .slice(1)
    .map((b) => ({
      time: /schedule-time-value">\s*<div>([^<]*)/.exec(b)?.[1].trim() ?? '',
      program: /class="program-name">\s*<a[^>]*>\s*([^<]*?)\s*<\/a>/.exec(b)?.[1] ?? '',
      photo: /<img[^>]*src="([^"]+)"/.exec(b)?.[1] ?? null,
      broadcaster: /broadcaster-name">\s*([^<]*?)\s*<\/strong>/.exec(b)?.[1] ?? '',
    }))
    .filter((i) => i.program);
}

export async function fetchSchedule(day: number): Promise<ScheduleItem[]> {
  const res = await fetch(`${SCHEDULE_URL}/${day}/`);
  if (!res.ok) throw new Error(`schedule ${res.status}`);
  return parseSchedule(await res.text());
}

// Schedule times are Brasília time (UTC-3, no DST since 2019).
const BRT_OFFSET_MS = -3 * 3600000;

export const brtNow = (now = new Date()) => new Date(now.getTime() + BRT_OFFSET_MS);

export function isOnAir(range: string, now = new Date()): boolean {
  const m = /(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/.exec(range);
  if (!m) return false;
  const [start, end] = [+m[1] * 60 + +m[2], +m[3] * 60 + +m[4]];
  const b = brtNow(now);
  const cur = b.getUTCHours() * 60 + b.getUTCMinutes();
  return start <= end ? cur >= start && cur < end : cur >= start || cur < end;
}

// iTunes Search: free, no key; only the track title is sent.
export async function fetchCover(track: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?entity=song&limit=1&term=${encodeURIComponent(track)}`
    );
    const art = (await res.json()).results?.[0]?.artworkUrl100;
    return art ? art.replace('100x100', '400x400') : null;
  } catch {
    return null;
  }
}
