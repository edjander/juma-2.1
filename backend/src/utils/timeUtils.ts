// backend/src/utils/timeUtils.ts
export const mmssToSeconds = (mmss: string | undefined | null) => {
  if (!mmss) return 0;
  const parts = mmss.split(':').map(p => Number(p));
  if (parts.length === 1) return Number(parts[0]) || 0;
  if (parts.length === 2) {
    const [mm, ss] = parts;
    return (Number(mm) || 0) * 60 + (Number(ss) || 0);
  }
  if (parts.length === 3) {
    const [hh, mm, ss] = parts;
    return (Number(hh) || 0) * 3600 + (Number(mm) || 0) * 60 + (Number(ss) || 0);
  }
  return 0;
};

export const secondsToHhmmss = (s: number) => {
  const sign = s < 0 ? '-' : '';
  const total = Math.max(0, Math.abs(Math.round(s)));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  return sign + [h, m, sec].map(v => String(v).padStart(2, '0')).join(':');
};

export const secondsToMmss = (s: number) => {
  const total = Math.max(0, Math.round(s));
  const m = Math.floor(total / 60);
  const sec = total % 60;
  return [m, sec].map(v => String(v).padStart(2, '0')).join(':');
};

// soma um array de tempos no formato MM:SS ou HH:MM:SS
export const sumTimes = (times: (string|undefined|null)[]) => {
  return times.reduce((acc, t) => acc + mmssToSeconds(t || '00:00'), 0);
};
