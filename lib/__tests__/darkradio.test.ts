import { addToHistory, fetchCover, isOnAir, parseSchedule } from '../darkradio';

const block = (id: number, time: string, name: string, who: string) => `
<div id="program-schedule-${id}" class="schedule border-transparent ">
  <div class="schedule-time-value"><div>${time}</div></div>
  <div class="program-name"><a class="color-2" href="/programa/1/x/">
    ${name}   </a></div>
  <img class="x" src="https://cdn/${who}.png">
  <strong class="color-2 broadcaster-name"> ${who} </strong>
</div>`;

describe('parseSchedule', () => {
  it('extracts time, program and broadcaster from each block', () => {
    const html = block(1, '12:00 - 13:00', 'GREEK METAL ATTACK', 'Daniel Aghehost') +
      block(2, '15:30 - 16:00', 'UMA PROSA UM BLUES', 'Occes');

    expect(parseSchedule(html)).toEqual([
      { time: '12:00 - 13:00', program: 'GREEK METAL ATTACK', broadcaster: 'Daniel Aghehost', photo: 'https://cdn/Daniel Aghehost.png' },
      { time: '15:30 - 16:00', program: 'UMA PROSA UM BLUES', broadcaster: 'Occes', photo: 'https://cdn/Occes.png' },
    ]);
  });

  it('returns an empty list when the page has no schedule', () => {
    expect(parseSchedule('<html>404</html>')).toEqual([]);
  });
});

describe('addToHistory', () => {
  it('prepends a new track and ignores a repeat of the latest one', () => {
    expect(addToHistory(['B'], 'A')).toEqual(['A', 'B']);
    expect(addToHistory(['A', 'B'], 'A')).toEqual(['A', 'B']);
  });

  it('caps the list at 10 entries', () => {
    const full = Array.from({ length: 10 }, (_, i) => `T${i}`);
    expect(addToHistory(full, 'new')).toHaveLength(10);
    expect(addToHistory(full, 'new')[0]).toBe('new');
  });
});

describe('isOnAir', () => {
  // 15:00 UTC = 12:00 in Brasília (UTC-3)
  const at = (h: number, m = 0) => new Date(Date.UTC(2026, 11, 6, h + 3, m));

  it('is true only inside the time range', () => {
    expect(isOnAir('12:00 - 13:00', at(12, 30))).toBe(true);
    expect(isOnAir('12:00 - 13:00', at(13, 0))).toBe(false);
    expect(isOnAir('12:00 - 13:00', at(11, 59))).toBe(false);
  });

  it('handles ranges that end after midnight and malformed text', () => {
    expect(isOnAir('23:00 - 01:00', at(23, 30))).toBe(true);
    expect(isOnAir('23:00 - 01:00', at(0, 30))).toBe(true);
    expect(isOnAir('', at(12))).toBe(false);
  });
});

describe('fetchCover', () => {
  it('returns a larger artwork url from the first result', async () => {
    (globalThis as any).fetch = jest.fn(async () => ({
      ok: true,
      json: async () => ({ results: [{ artworkUrl100: 'https://img/100x100bb.jpg' }] }),
    }));
    expect(await fetchCover('DARKTHRONE - Valkyrie')).toBe('https://img/400x400bb.jpg');
  });

  it('returns null when nothing is found or the request fails', async () => {
    (globalThis as any).fetch = jest.fn(async () => ({ ok: true, json: async () => ({ results: [] }) }));
    expect(await fetchCover('x')).toBeNull();
    (globalThis as any).fetch = jest.fn().mockRejectedValue(new Error('offline'));
    expect(await fetchCover('x')).toBeNull();
  });
});
