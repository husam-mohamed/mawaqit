// Prayer-time astronomy for Mawaqit.
//
// Everything here is arithmetic on the sun's position. No network, no server, no
// model. The formulas follow the standard solar equations used by PrayTimes and
// NOAA: declination, equation of time, and hour angles for the twilight depths and
// the shadow lengths of each prayer.
//
// Two honesty rules live in this file:
//   - a time the sun never reaches at this latitude is null, never a guess;
//   - the method (twilight angles) is always named, because it changes the answer.

const DEG = Math.PI / 180;

const dsin = (d) => Math.sin(d * DEG);
const dcos = (d) => Math.cos(d * DEG);
const dtan = (d) => Math.tan(d * DEG);
const darcsin = (x) => Math.asin(x) / DEG;
const darccos = (x) => Math.acos(x) / DEG;
const darctan2 = (y, x) => Math.atan2(y, x) / DEG;
const darccot = (x) => Math.atan(1 / x) / DEG;

const fix = (a, b) => {
  const r = a - b * Math.floor(a / b);
  return r < 0 ? r + b : r;
};
const fixAngle = (a) => fix(a, 360);
const fixHour = (a) => fix(a, 24);

/** Twilight and shadow conventions, per convention. */
export const METHODS = {
  egypt: {
    id: "egypt",
    name: "Egyptian General Authority of Survey",
    nameAr: "الهيئة المصرية العامة للمساحة",
    fajr: 19.5,
    isha: 17.5,
  },
  mwl: {
    id: "mwl",
    name: "Muslim World League",
    nameAr: "رابطة العالم الإسلامي",
    fajr: 18,
    isha: 17,
  },
  ummalqura: {
    id: "ummalqura",
    name: "Umm al-Qura, Makkah",
    nameAr: "أم القرى، مكة المكرمة",
    fajr: 18.5,
    isha: null,
    ishaMinutes: 90,
  },
  isna: {
    id: "isna",
    name: "Islamic Society of North America",
    nameAr: "الجمعية الإسلامية لأمريكا الشمالية",
    fajr: 15,
    isha: 15,
  },
  karachi: {
    id: "karachi",
    name: "University of Islamic Sciences, Karachi",
    nameAr: "جامعة العلوم الإسلامية، كراتشي",
    fajr: 18,
    isha: 18,
  },
  dubai: {
    id: "dubai",
    name: "Dubai",
    nameAr: "دبي",
    fajr: 18.2,
    isha: 18.2,
  },
  turkey: {
    id: "turkey",
    name: "Diyanet, Türkiye",
    nameAr: "ديانت، تركيا",
    fajr: 18,
    isha: 17,
  },
};

/** The order the site lists them in. */
export const METHOD_ORDER = ["egypt", "mwl", "ummalqura", "isna", "karachi", "dubai", "turkey"];

const SUNRISE_ANGLE = 0.833;

/** Julian day at 00:00 UT for a Gregorian date. */
export function julianDay(year, month, day) {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

/** The sun's declination and the equation of time, in degrees and hours. */
export function sunPosition(jd) {
  const d = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * d);
  const q = fixAngle(280.459 + 0.98564736 * d);
  const l = fixAngle(q + 1.915 * dsin(g) + 0.02 * dsin(2 * g));
  const e = 23.439 - 0.00000036 * d;
  const ra = darctan2(dcos(e) * dsin(l), dcos(l)) / 15;
  return { declination: darcsin(dsin(e) * dsin(l)), equation: q / 15 - fixHour(ra) };
}

/**
 * Prayer times for one place and one date, in local wall-clock hours.
 *
 * @param {object} options
 * @param {number} options.latitude degrees north
 * @param {number} options.longitude degrees east
 * @param {number} options.timezoneHours offset from UTC on that date, in hours
 * @param {number} options.year
 * @param {number} options.month 1-12
 * @param {number} options.day
 * @param {string} options.method a key of METHODS
 * @param {string} options.asr "standard" (Shafi'i, Maliki, Hanbali) or "hanafi"
 * @returns {object} times in hours, or null where the sun never reaches the angle
 */
export function prayerTimes(options) {
  const { latitude: lat, longitude: lng, timezoneHours: tz, year, month, day } = options;
  const method = METHODS[options.method] || METHODS.egypt;
  const asrFactor = options.asr === "hanafi" ? 2 : 1;
  const jd = julianDay(year, month, day) - lng / (15 * 24);

  const midDay = (t) => fixHour(12 - sunPosition(jd + t).equation);

  const sunAngleTime = (angle, t, beforeNoon) => {
    const decl = sunPosition(jd + t).declination;
    const noon = midDay(t);
    const numerator = -dsin(angle) - dsin(decl) * dsin(lat);
    const denominator = dcos(decl) * dcos(lat);
    const ratio = numerator / denominator;
    // The sun stays below (or above) the angle all day at this latitude.
    if (ratio > 1 || ratio < -1) {
      return null;
    }
    const hours = darccos(ratio) / 15;
    return beforeNoon ? noon - hours : noon + hours;
  };

  const asrTime = (t) => {
    const decl = sunPosition(jd + t).declination;
    const angle = -darccot(asrFactor + dtan(Math.abs(lat - decl)));
    return sunAngleTime(angle, t, false);
  };

  // Two refinement passes. The helpers take a day fraction and return hours, so each
  // pass feeds the previous answer back as hours / 24.
  let fajr = 5;
  let sunrise = 6;
  let dhuhr = 12;
  let asr = 13;
  let sunset = 18;
  let isha = 18;

  const raw = {};
  for (let pass = 0; pass < 2; pass += 1) {
    fajr = sunAngleTime(method.fajr, fajr / 24, true);
    sunrise = sunAngleTime(SUNRISE_ANGLE, sunrise / 24, true);
    dhuhr = midDay(dhuhr / 24);
    asr = asrTime(asr / 24);
    sunset = sunAngleTime(SUNRISE_ANGLE, sunset / 24, false);
    if (method.isha != null) {
      isha = sunAngleTime(method.isha, isha / 24, false);
    } else {
      isha = sunset == null ? null : sunset + method.ishaMinutes / 60;
    }
    Object.assign(raw, { fajr, sunrise, dhuhr, asr, sunset, isha });
  }

  const toLocal = (hours) => {
    if (hours == null || Number.isNaN(hours)) {
      return null;
    }
    return fixHour(hours + tz - lng / 15);
  };

  const times = {
    fajr: toLocal(raw.fajr),
    sunrise: toLocal(raw.sunrise),
    dhuhr: toLocal(raw.dhuhr),
    asr: toLocal(raw.asr),
    maghrib: toLocal(raw.sunset),
    isha: toLocal(raw.isha),
  };
  times.imsak = times.fajr == null ? null : fixHour(times.fajr - 10 / 60);
  times.midnight = times.maghrib == null || times.fajr == null
    ? null
    : fixHour(times.maghrib + (times.fajr + 24 - times.maghrib) / 2);

  return { times, method: method.id, asr: options.asr === "hanafi" ? "hanafi" : "standard" };
}

/** Great-circle bearing to the Kaaba, in degrees from true north. */
export function qiblaBearing(latitude, longitude) {
  const kaabaLat = 21.4225;
  const kaabaLng = 39.8262;
  const dLng = (kaabaLng - longitude) * DEG;
  const lat1 = latitude * DEG;
  const lat2 = kaabaLat * DEG;
  const y = Math.sin(dLng);
  const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(dLng);
  return fixAngle(Math.atan2(y, x) / DEG);
}

/** Distance to the Kaaba in kilometres. */
export function qiblaDistance(latitude, longitude) {
  const kaabaLat = 21.4225;
  const kaabaLng = 39.8262;
  const r = 6371.0088;
  const dLat = (kaabaLat - latitude) * DEG;
  const dLng = (kaabaLng - longitude) * DEG;
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(latitude * DEG) * Math.cos(kaabaLat * DEG) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.min(1, Math.sqrt(a)));
}

/**
 * Tabular Islamic calendar date for a Gregorian one.
 *
 * This is the arithmetic (Kuwaiti) algorithm. It can differ by a day from a
 * moon-sighting calendar, so the site always calls it an estimate.
 */
export function hijriDate(year, month, day) {
  const jd = Math.floor(julianDay(year, month, day) + 0.5);
  const l0 = jd - 1948440 + 10632;
  const n = Math.floor((l0 - 1) / 10631);
  let l = l0 - 10631 * n + 354;
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719)
    + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50)
    - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const m = Math.floor((24 * l) / 709);
  const d = l - Math.floor((709 * m) / 24);
  const y = 30 * n + j - 30;
  return { year: y, month: m, day: d };
}

const HIJRI_MONTHS = [
  "Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhira",
  "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qa'da", "Dhu al-Hijja",
];

const HIJRI_MONTHS_AR = [
  "محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة",
  "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة",
];

/** "Ramadan 1, 1448" or "١ رمضان ١٤٤٨". */
export function hijriLabel(hijri, language = "en") {
  const month = (language === "ar" ? HIJRI_MONTHS_AR : HIJRI_MONTHS)[hijri.month - 1] || "";
  return language === "ar"
    ? `${hijri.day} ${month} ${hijri.year}`
    : `${month} ${hijri.day}, ${hijri.year}`;
}

/** Format hours as "04:52" (24-hour) or "4:52 AM". */
export function formatTime(hours, language = "en") {
  if (hours == null) {
    return null;
  }
  const total = Math.round(hours * 60);
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  if (language === "ar") {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }
  const suffix = h < 12 ? "AM" : "PM";
  const display = h % 12 === 0 ? 12 : h % 12;
  return `${display}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** The prayers a visitor asks about, in order, with their Arabic names. */
export const PRAYER_ORDER = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];

export const PRAYER_NAMES = {
  fajr: { en: "Fajr", ar: "الفجر" },
  sunrise: { en: "Sunrise", ar: "الشروق" },
  dhuhr: { en: "Dhuhr", ar: "الظهر" },
  asr: { en: "Asr", ar: "العصر" },
  maghrib: { en: "Maghrib", ar: "المغرب" },
  isha: { en: "Isha", ar: "العشاء" },
  imsak: { en: "Imsak", ar: "الإمساك" },
  midnight: { en: "Islamic midnight", ar: "منتصف الليل" },
};

/**
 * The UTC offset of a time zone on a date, in hours, using the browser's own
 * time-zone database, so daylight saving is right without a table of our own.
 */
export function timezoneOffsetHours(timeZone, year, month, day) {
  const probe = Date.UTC(year, month - 1, day, 11, 0, 0);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(probe));
  const found = {};
  for (const part of parts) {
    found[part.type] = part.value;
  }
  const asUtc = Date.UTC(
    Number(found.year),
    Number(found.month) - 1,
    Number(found.day),
    Number(found.hour) % 24,
    Number(found.minute),
    Number(found.second),
  );
  return (asUtc - probe) / 3600000;
}
