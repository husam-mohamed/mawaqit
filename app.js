// The Mawaqit page: state, the operations the page and the agents share, and the
// rendering. Every fact on the page comes from prayer.js, and every operation here is
// the same one the buttons call.

import {
  METHODS,
  METHOD_ORDER,
  PRAYER_ORDER,
  PRAYER_NAMES,
  formatTime,
  hijriDate,
  hijriLabel,
  prayerTimes,
  qiblaBearing,
  qiblaDistance,
  timezoneOffsetHours,
} from "./prayer.js";
import { CITIES, cityById, nearestCity } from "./cities.js";

const STORAGE_KEY = "mawaqit.settings.v1";

const TEXT = {
  en: {
    fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha",
    imsak: "Imsak", midnight: "Islamic midnight",
    next: "Next", in: "in", now: "now", tomorrow: "tomorrow",
    qibla: "Qibla", fromNorth: "from true north", toKaaba: "to the Kaaba",
    fastLength: "Fast length", fastFrom: "Fajr to Maghrib",
    week: "The week ahead", date: "Date", city: "City", method: "Method", asrSchool: "Asr",
    day: "Day", prayer: "Prayer", time: "Time", timesHeading: "Today's times",
    standard: "Standard (Shafi'i, Maliki, Hanbali)", hanafi: "Hanafi",
    today: "Today", locate: "Use my location", located: "Nearest city to you",
    estimate: "Hijri date is the arithmetic estimate; moon sighting can differ by a day.",
    skip: "Skip to the times", navTimes: "Times", navQibla: "Qibla", navWeek: "Week", navAsk: "Ask", languageLabel: "Switch language between English and Arabic", languageButton: "العربية",
    compassTitle: "Compass showing the qibla direction", north: "N", south: "S", east: "E", west: "W", timesCaption: "Prayer times for the selected city and date", weekCaption: "Prayer times for the next seven days",
    assistantNeedsKey: "Assistant needs your AI provider key. Add it in AI model settings below.", assistantConnected: "Assistant connected to this page.", assistantUnavailable: "The assistant could not load. You can still use the page directly.",
    assistantHeading: "Ask Mawaqit · اسأل مواقيت", assistantLead: "Ask in Arabic or English for times in another city, a date you choose, the qibla from where you are, or a whole trip day by day. The assistant reads this page's own numbers and can change the city and date shown here.", assistantLoading: "Connecting the assistant… If this message stays, the assistant could not load. You can still use the page directly.",
    footerHow: "How these times are made.", footerHowText: "Declination, equation of time and hour angles are computed in the page with the standard solar equations. No server, no API, no key. Validated against the Aladhan API to the minute for Cairo, Makkah and London on the dates in the README.",
    footerScope: "What this site does not do.", footerScopeText: "It gives no religious rulings: not on combining or shortening prayers, not on travel concessions, not on moon sighting. Ask a scholar or your mosque for those. Local authorities may add a small safety margin (temkin) to their published timetable.",
    footerAgent: "Open agentic website.", footerAgentText: "The agent network is described in agent-manifest.json and mawaqit.network.json, and other agent websites can call it. Built to the Worldwide Agentic Web MVP Profile 0.3.",
    noTime: "not reached today",
    highLat: "At this latitude the sun does not reach this angle on this date, so the time is not defined here.",
    refused: "That did not work",
    heroLede: "Times for the sun's position over this city, worked out in your own browser. Change the city, the date or the method below.",
    timesNote: "Fajr and Isha follow the twilight angle of the method you choose. Asr follows the shadow length of the school you choose.",
    qiblaNote2: "The great-circle bearing from this city to the Kaaba, and how far it is.",
    weekNote: "Seven days from the date above, so a trip or a visit can be planned before it starts.",
    assistantLead: "Ask in Arabic or English for times in another city, a date you choose, the qibla from where you are, or a whole trip day by day. The assistant reads this page's own numbers and can change the city and date shown here.",
    assistantNote: "Your messages and the page data the assistant reads go to the LLM provider you choose in the settings below. Nothing is sent until you save a provider. The times themselves are computed in this browser and need no key.",
  },
  ar: {
    fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء",
    imsak: "الإمساك", midnight: "منتصف الليل",
    next: "الصلاة القادمة", in: "بعد", now: "الآن", tomorrow: "غدًا",
    qibla: "القبلة", fromNorth: "من الشمال الحقيقي", toKaaba: "إلى الكعبة",
    fastLength: "مدة الصيام", fastFrom: "من الفجر إلى المغرب",
    week: "الأيام السبعة القادمة", date: "التاريخ", city: "المدينة", method: "طريقة الحساب", asrSchool: "العصر",
    day: "اليوم", prayer: "الصلاة", time: "الوقت", timesHeading: "مواقيت اليوم",
    standard: "الجمهور (شافعي، مالكي، حنبلي)", hanafi: "حنفي",
    today: "اليوم", locate: "استخدم موقعي", located: "أقرب مدينة إليك",
    estimate: "التاريخ الهجري حسابي تقريبي، وقد يختلف يومًا عن رؤية الهلال.",
    skip: "انتقل إلى المواقيت", navTimes: "المواقيت", navQibla: "القبلة", navWeek: "الأسبوع", navAsk: "اسأل", languageLabel: "التبديل بين العربية والإنجليزية", languageButton: "English",
    compassTitle: "بوصلة توضح اتجاه القبلة", north: "ش", south: "ج", east: "ق", west: "غ", timesCaption: "مواقيت الصلاة للمدينة والتاريخ المحددين", weekCaption: "مواقيت الصلاة للأيام السبعة القادمة",
    assistantNeedsKey: "يحتاج المساعد إلى مفتاح من مزود الذكاء الاصطناعي. أضِفه من إعدادات النموذج أدناه.", assistantConnected: "اتصل المساعد بهذه الصفحة.", assistantUnavailable: "تعذّر تحميل المساعد. يمكنك استخدام الصفحة مباشرةً.",
    assistantHeading: "اسأل مواقيت", assistantLead: "اسأل بالعربي أو بالإنجليزية عن وقت أي صلاة في مدينة أخرى، أو في تاريخ تختاره، أو عن اتجاه القبلة، أو عن رحلة كاملة يومًا بيوم. يقرأ المساعد أرقام الصفحة ويمكنه تغيير المدينة والتاريخ المعروضين.", assistantLoading: "جارٍ الاتصال بالمساعد… إذا استمرت هذه الرسالة، تعذّر تحميل المساعد. يمكنك استخدام الصفحة مباشرةً.",
    footerHow: "كيف تُحسب هذه المواقيت؟", footerHowText: "تُحسب زاوية ميل الشمس ومعادلة الزمن وزوايا الساعة في الصفحة باستخدام المعادلات الشمسية المعتمدة. لا خادم ولا واجهة برمجية ولا مفتاح. وقد جرت مطابقة النتائج مع واجهة البرمجة في موقع الأذان، بدقة تصل إلى الدقيقة، للقاهرة ومكة ولندن في التواريخ المذكورة في ملف التوثيق.",
    footerScope: "ما الذي لا تقدمه هذه الصفحة؟", footerScopeText: "لا تصدر الصفحة أحكامًا شرعية بشأن الجمع أو القصر أو رخص السفر أو رؤية الهلال. اسأل عالمًا أو مسجدك في هذه المسائل. وقد تضيف الجهات المحلية هامشًا احتياطيًا صغيرًا إلى جدول المواقيت المنشور لديها.",
    footerAgent: "موقع ويب وكيلي مفتوح.", footerAgentText: "شبكة الوكلاء موصوفة في ملفي بيان الوكلاء وتعريف شبكة مواقيت، ويمكن لمواقع الوكلاء الأخرى الاتصال بها. بُني الموقع وفق الملف التعريفي للويب الوكيلي العالمي، الإصدار 0.3.",
    noTime: "لم يدخل وقته اليوم",
    highLat: "في هذا العرض لا تصل الشمس إلى هذه الزاوية في هذا التاريخ، فالوقت غير محدد هنا.",
    refused: "لم ينجح ذلك",
    heroLede: "مواقيت محسوبة من موضع الشمس فوق هذه المدينة، داخل متصفحك. غيّر المدينة أو التاريخ أو طريقة الحساب من الأسفل.",
    timesNote: "الفجر والعشاء يتبعان زاوية الشفق في طريقة الحساب التي تختارها، والعصر يتبع طول الظل في المذهب الذي تختار.",
    qiblaNote2: "اتجاه الدائرة العظمى من هذه المدينة إلى الكعبة، ومسافتها.",
    weekNote: "سبعة أيام من التاريخ أعلاه، لتخطيط سفر أو زيارة قبل بدايتها.",
    assistantLead: "اسأل بالعربي أو بالإنجليزية عن وقت أي صلاة في مدينة أخرى، أو في تاريخ تختاره، أو عن اتجاه القبلة، أو عن رحلة كاملة يومًا بيوم. المساعد يقرأ أرقام هذه الصفحة ويمكنه تغيير المدينة والتاريخ المعروضين.",
    assistantNote: "رسائلك وبيانات الصفحة التي يقرأها المساعد تُرسل إلى مزوّد الذكاء الاصطناعي الذي تختاره في الإعدادات بالأسفل. لا يُرسل شيء قبل أن تحفظ المزوّد، والمواقيت نفسها تُحسب في متصفحك ولا تحتاج مفتاحًا.",
  },
};

/** Today's date in a time zone, as YYYY-MM-DD. */
export function todayIn(timeZone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const found = {};
  for (const part of parts) {
    found[part.type] = part.value;
  }
  return `${found.year}-${found.month}-${found.day}`;
}

/** Split YYYY-MM-DD into numbers, or null when it is not a real date. */
export function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2100) {
    return null;
  }
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (probe.getUTCFullYear() !== year || probe.getUTCMonth() !== month - 1 || probe.getUTCDate() !== day) {
    return null;
  }
  return { year, month, day };
}

/** YYYY-MM-DD plus a number of days. */
export function addDays(value, days) {
  const parsed = parseDate(value);
  const probe = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day + days));
  return `${probe.getUTCFullYear()}-${String(probe.getUTCMonth() + 1).padStart(2, "0")}-${String(probe.getUTCDate()).padStart(2, "0")}`;
}

class MawaqitPage {
  constructor() {
    const stored = this.readStored();
    const cityId = stored && cityById(stored.cityId) ? stored.cityId : "cairo";
    const city = cityById(cityId);
    this.state = {
      cityId,
      date: todayIn(city.tz),
      method: city.method,
      asr: stored && stored.asr === "hanafi" ? "hanafi" : "standard",
      language: stored && stored.language === "ar" ? "ar" : "en",
      locatedFrom: null,
    };
    this.version = 0;
    this.lastCustom = null;
    this.readLink();
  }

  /**
   * Let a link carry the city, date, method or language, so a visitor can share what they
   * are looking at. A link that names something the site does not have is ignored, and the
   * page keeps its defaults.
   */
  readLink() {
    if (typeof window === "undefined" || !window.location) {
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const city = cityById(params.get("city"));
    if (city) {
      this.state.cityId = city.id;
      this.state.method = city.method;
    }
    if (params.get("lang") === "ar" || params.get("lang") === "en") {
      this.state.language = params.get("lang");
    }
    const date = params.get("date");
    if (date && parseDate(date)) {
      this.state.date = date;
    }
    const method = params.get("method");
    if (method && METHODS[method]) {
      this.state.method = method;
    }
    if (params.get("asr") === "hanafi") {
      this.state.asr = "hanafi";
    }
  }

  /** Settings a visitor chose last time, if the browser keeps them. */
  readStored() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  writeStored() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        cityId: this.state.cityId,
        asr: this.state.asr,
        language: this.state.language,
      }));
    } catch (error) {
      // A visitor who blocks storage still gets the page.
    }
  }

  /** The label for one key, in the current language. */
  t(key) {
    return TEXT[this.state.language][key] || TEXT.en[key] || key;
  }

  /** Every city the site knows, for the picker and the agent. */
  listCities() {
    return CITIES.map((city) => ({
      id: city.id,
      name: city.name,
      nameAr: city.nameAr,
      country: city.country,
      countryAr: city.countryAr,
      timezone: city.tz,
      defaultMethod: city.method,
    }));
  }

  /** The ids a model may pass, so it cannot invent one. */
  cityIds() {
    return CITIES.map((city) => city.id);
  }

  /** Every method the site can compute with. */
  listMethods() {
    return METHOD_ORDER.map((id) => ({
      id,
      name: METHODS[id].name,
      nameAr: METHODS[id].nameAr,
      fajrAngle: METHODS[id].fajr,
      ishaAngle: METHODS[id].isha,
      ishaMinutes: METHODS[id].ishaMinutes || null,
    }));
  }

  /** Work out the times for a place and a date, without changing the page. */
  computeTimes({ cityId, date, method, asr } = {}) {
    const city = cityById(cityId || this.state.cityId);
    if (!city) {
      return { ok: false, reason: `There is no city with the id "${cityId}" on this site. Call website_list_cities for the ids.` };
    }
    const wanted = date || this.state.date;
    const parsed = parseDate(wanted);
    if (!parsed) {
      return { ok: false, reason: `"${wanted}" is not a date this site accepts. Use YYYY-MM-DD between 1900 and 2100.` };
    }
    const methodId = method || (cityId ? city.method : this.state.method);
    if (!METHODS[methodId]) {
      return { ok: false, reason: `There is no calculation method called "${methodId}". Use one of: ${METHOD_ORDER.join(", ")}.` };
    }
    const asrMode = asr === "hanafi" ? "hanafi" : asr === "standard" || asr === undefined ? (asr || this.state.asr) : null;
    if (!asrMode) {
      return { ok: false, reason: `"${asr}" is not an Asr convention. Use "standard" or "hanafi".` };
    }

    const offset = timezoneOffsetHours(city.tz, parsed.year, parsed.month, parsed.day);
    const result = prayerTimes({
      latitude: city.lat,
      longitude: city.lng,
      timezoneHours: offset,
      year: parsed.year,
      month: parsed.month,
      day: parsed.day,
      method: methodId,
      asr: asrMode,
    });

    const times = {};
    const times12 = {};
    const undefinedTimes = [];
    for (const key of [...PRAYER_ORDER, "imsak", "midnight"]) {
      const hours = result.times[key];
      times[key] = formatTime(hours, "ar");
      times12[key] = formatTime(hours, "en");
      if (hours == null) {
        undefinedTimes.push(key);
      }
    }

    const hijri = hijriDate(parsed.year, parsed.month, parsed.day);
    const fastMinutes = result.times.fajr == null || result.times.maghrib == null
      ? null
      : Math.round((result.times.maghrib - result.times.fajr) * 60);

    return {
      ok: true,
      city: { id: city.id, name: city.name, country: city.country, latitude: city.lat, longitude: city.lng, timezone: city.tz, utcOffsetHours: offset },
      date: wanted,
      method: { id: methodId, name: METHODS[methodId].name, fajrAngle: METHODS[methodId].fajr, ishaAngle: METHODS[methodId].isha, ishaMinutes: METHODS[methodId].ishaMinutes || null },
      asr: asrMode,
      times,
      times12,
      undefinedTimes,
      hijri: { ...hijri, label: hijriLabel(hijri, this.state.language) },
      fastingMinutes: fastMinutes,
      source: "Computed in this browser from the sun's position (PrayTimes/NOAA equations). No server, no key.",
    };
  }

  /** Times for several days in a row, for a trip. */
  computeRange({ cityId, from, days } = {}) {
    const city = cityById(cityId || this.state.cityId);
    if (!city) {
      return { ok: false, reason: `There is no city with the id "${cityId}" on this site. Call website_list_cities for the ids.` };
    }
    const start = from || this.state.date;
    if (!parseDate(start)) {
      return { ok: false, reason: `"${start}" is not a date this site accepts. Use YYYY-MM-DD.` };
    }
    const count = days == null ? 7 : Number(days);
    if (!Number.isInteger(count) || count < 1 || count > 31) {
      return { ok: false, reason: "Ask for between 1 and 31 days." };
    }
    const rows = [];
    for (let i = 0; i < count; i += 1) {
      const date = addDays(start, i);
      const day = this.computeTimes({ cityId: city.id, date });
      if (!day.ok) {
        return day;
      }
      rows.push({ date, weekday: weekdayLabel(date, this.state.language), times: day.times, times12: day.times12, hijri: day.hijri.label });
    }
    return { ok: true, city: { id: city.id, name: city.name, timezone: city.tz }, from: start, days: count, rows };
  }

  /** The qibla direction and distance from a place. */
  qibla({ cityId } = {}) {
    const city = cityById(cityId || this.state.cityId);
    if (!city) {
      return { ok: false, reason: `There is no city with the id "${cityId}" on this site. Call website_list_cities for the ids.` };
    }
    return {
      ok: true,
      city: { id: city.id, name: city.name, latitude: city.lat, longitude: city.lng },
      bearingDegrees: Math.round(qiblaBearing(city.lat, city.lng) * 10) / 10,
      distanceKm: Math.round(qiblaDistance(city.lat, city.lng)),
      note: "Bearing is clockwise from true north. A phone compass shows magnetic north, which differs by the local magnetic declination.",
    };
  }

  /** The state the page is showing, as plain data. */
  getState() {
    const computed = this.computeTimes({});
    const city = cityById(this.state.cityId);
    return {
      ok: true,
      version: this.version,
      language: this.state.language,
      city: { id: city.id, name: city.name, nameAr: city.nameAr, country: city.country, timezone: city.tz },
      date: this.state.date,
      method: { id: this.state.method, name: METHODS[this.state.method].name },
      asr: this.state.asr,
      hijri: computed.hijri ? computed.hijri.label : null,
      times: computed.times,
      times12: computed.times12,
      undefinedTimes: computed.undefinedTimes,
      next: this.nextPrayer(),
      qibla: this.qibla({}),
      fastingMinutes: computed.fastingMinutes,
      locatedFrom: this.state.locatedFrom,
    };
  }

  /** The next prayer at the shown place, counting from now. */
  nextPrayer() {
    const city = cityById(this.state.cityId);
    const offset = timezoneOffsetHours(city.tz, ...Object.values(parseDate(this.state.date)));
    const now = new Date();
    const localParts = new Intl.DateTimeFormat("en-GB", {
      timeZone: city.tz, hour: "2-digit", minute: "2-digit", hour12: false,
    }).formatToParts(now);
    const found = {};
    for (const part of localParts) {
      found[part.type] = part.value;
    }
    const nowHours = Number(found.hour) % 24 + Number(found.minute) / 60;
    const isToday = todayIn(city.tz) === this.state.date;

    const today = this.computeTimes({});
    const order = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
    if (isToday) {
      for (const key of order) {
        const hours = hoursOf(today.times[key]);
        if (hours != null && hours > nowHours) {
          return { key, label: PRAYER_NAMES[key][this.state.language], time: today.times[key], inMinutes: Math.round((hours - nowHours) * 60), tomorrow: false };
        }
      }
      const tomorrowDate = addDays(this.state.date, 1);
      const tomorrow = this.computeTimes({ date: tomorrowDate });
      const hours = hoursOf(tomorrow.times.fajr);
      return {
        key: "fajr",
        label: PRAYER_NAMES.fajr[this.state.language],
        time: tomorrow.times.fajr,
        inMinutes: hours == null ? null : Math.round((24 - nowHours + hours) * 60),
        tomorrow: true,
      };
    }
    return { key: "fajr", label: PRAYER_NAMES.fajr[this.state.language], time: today.times.fajr, inMinutes: null, tomorrow: false };
  }

  // Operations the visitor's own controls call, and the agent's write actions wrap.

  setCity({ cityId } = {}) {
    const city = cityById(cityId);
    if (!city) {
      return { ok: false, reason: `There is no city with the id "${cityId}". Call website_list_cities for the ids.` };
    }
    const keepDate = this.state.date;
    this.state.cityId = city.id;
    this.state.method = city.method;
    this.state.date = keepDate;
    this.state.locatedFrom = null;
    this.touch();
    return this.getState();
  }

  setDate({ date } = {}) {
    if (!parseDate(date)) {
      return { ok: false, reason: `"${date}" is not a date this site accepts. Use YYYY-MM-DD.` };
    }
    this.state.date = date;
    this.touch();
    return this.getState();
  }

  setMethod({ method, asr } = {}) {
    if (method != null && !METHODS[method]) {
      return { ok: false, reason: `There is no calculation method called "${method}". Use one of: ${METHOD_ORDER.join(", ")}.` };
    }
    if (asr != null && asr !== "standard" && asr !== "hanafi") {
      return { ok: false, reason: `"${asr}" is not an Asr convention. Use "standard" or "hanafi".` };
    }
    if (method != null) {
      this.state.method = method;
    }
    if (asr != null) {
      this.state.asr = asr;
    }
    this.touch();
    return this.getState();
  }

  setLanguage({ language } = {}) {
    if (language !== "en" && language !== "ar") {
      return { ok: false, reason: `"${language}" is not a language this site has. Use "en" or "ar".` };
    }
    this.state.language = language;
    this.touch();
    return this.getState();
  }

  /** Use the device's position to pick the nearest city, when the visitor allows it. */
  async useMyLocation() {
    if (!navigator.geolocation) {
      return { ok: false, reason: "This browser does not offer a location." };
    }
    const position = await new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(resolve, () => resolve(null), { timeout: 8000 });
    });
    if (!position) {
      return { ok: false, reason: "The browser did not give a location." };
    }
    const near = nearestCity(position.coords.latitude, position.coords.longitude);
    this.state.cityId = near.city.id;
    this.state.method = near.city.method;
    this.state.locatedFrom = { km: Math.round(near.km), city: near.city.name };
    this.touch();
    return { ...this.getState(), nearest: { city: near.city.name, km: Math.round(near.km) } };
  }

  touch() {
    this.version += 1;
    this.writeStored();
    render();
  }
}

/**
 * The page object. The page's own controls and the agent's actions both call these
 * methods, so there is one set of rules and one copy of the state.
 */
export class App {
  static page = new MawaqitPage();
}

/** Hours from a 24-hour "HH:MM" string. */
function hoursOf(text) {
  if (!text) {
    return null;
  }
  const [h, m] = text.split(":").map(Number);
  return h + m / 60;
}

/** "Friday 11 December" in the chosen language. */
function weekdayLabel(date, language, length = "short") {
  const parsed = parseDate(date);
  const probe = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day));
  return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-GB", {
    weekday: length, day: "numeric", month: length === "long" ? "long" : "short", timeZone: "UTC",
  }).format(probe);
}

// Rendering. Everything below reads the state through the same operations the agent
// uses, so the page and the assistant can never disagree.

let ticker = null;

function render() {
  // Node imports this module for the tests, where there is no page to draw.
  if (typeof document === "undefined") {
    return;
  }
  const page = App.page;
  const language = page.state.language;
  const computed = page.computeTimes({});
  const city = cityById(page.state.cityId);
  const root = document.documentElement;

  if (root) {
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";
  }
  const languageButton = document.querySelector("#language-button");
  if (languageButton) {
    languageButton.setAttribute("aria-label", page.t("languageLabel"));
    languageButton.textContent = page.t("languageButton");
  }
  const compassTitle = document.querySelector("#qibla-dial-title");
  if (compassTitle) compassTitle.textContent = page.t("compassTitle");
  for (const node of document.querySelectorAll("[data-i18n]")) {
    const key = node.getAttribute("data-i18n");
    node.textContent = page.t(key);
  }
  const citySelect = document.querySelector("#city-select");
  if (citySelect) {
    const grouped = new Map();
    for (const entry of CITIES) {
      const label = language === "ar" ? entry.countryAr : entry.country;
      if (!grouped.has(label)) {
        grouped.set(label, []);
      }
      grouped.get(label).push(entry);
    }
    citySelect.innerHTML = "";
    for (const [country, entries] of grouped) {
      const group = document.createElement("optgroup");
      group.label = country;
      for (const entry of entries) {
        const option = document.createElement("option");
        option.value = entry.id;
        option.textContent = language === "ar" ? entry.nameAr : entry.name;
        option.selected = entry.id === page.state.cityId;
        group.append(option);
      }
      citySelect.append(group);
    }
  }

  setText("#city-name", language === "ar" ? city.nameAr : city.name);
  setText("#city-country", language === "ar" ? city.countryAr : city.country);
  setText("#date-label", weekdayLabel(page.state.date, language, "long"));
  setText("#hijri-label", computed.hijri ? computed.hijri.label : "");

  const dateInput = document.querySelector("#date-input");
  if (dateInput) {
    dateInput.value = page.state.date;
  }
  const methodSelect = document.querySelector("#method-select");
  if (methodSelect) {
    methodSelect.innerHTML = "";
    for (const id of METHOD_ORDER) {
      const option = document.createElement("option");
      option.value = id;
      option.textContent = language === "ar" ? METHODS[id].nameAr : METHODS[id].name;
      option.selected = id === page.state.method;
      methodSelect.append(option);
    }
  }
  const asrSelect = document.querySelector("#asr-select");
  if (asrSelect) {
    asrSelect.value = page.state.asr;
  }

  const table = document.querySelector("#times-body");
  if (table) {
    table.innerHTML = "";
    for (const key of PRAYER_ORDER) {
      const row = document.createElement("tr");
      row.className = `prayer-row prayer-${key}`;
      const name = document.createElement("th");
      name.scope = "row";
      name.textContent = language === "ar" ? PRAYER_NAMES[key].ar : PRAYER_NAMES[key].en;
      const value = document.createElement("td");
      const shown = language === "ar" ? computed.times[key] : computed.times12[key];
      value.textContent = shown || page.t("noTime");
      row.append(name, value);
      table.append(row);
    }
  }

  const next = page.nextPrayer();
  setText("#next-label", next.label);
  setText("#next-time", next.time || "—");
  setText("#next-when", next.inMinutes == null ? "" : `${page.t("in")} ${duration(next.inMinutes, language)}${next.tomorrow ? ` · ${page.t("tomorrow")}` : ""}`);

  setText("#fast-length", computed.fastingMinutes == null ? "—" : duration(computed.fastingMinutes, language));

  const qibla = page.qibla({});
  setText("#qibla-degrees", `${qibla.bearingDegrees}°`);
  setText("#qibla-note", `${page.t("fromNorth")} · ${qibla.distanceKm.toLocaleString(language === "ar" ? "ar-EG" : "en-GB")} ${language === "ar" ? "كم" : "km"} ${page.t("toKaaba")}`);
  const needle = document.querySelector("#qibla-needle");
  if (needle) {
    needle.setAttribute("transform", `rotate(${qibla.bearingDegrees} 60 60)`);
  }

  const week = document.querySelector("#week-body");
  if (week) {
    const range = page.computeRange({ from: page.state.date, days: 7 });
    week.innerHTML = "";
    if (range.ok) {
      for (const row of range.rows) {
        const tr = document.createElement("tr");
        const day = document.createElement("th");
        day.scope = "row";
        day.textContent = row.weekday;
        tr.append(day);
        for (const key of ["fajr", "dhuhr", "asr", "maghrib", "isha"]) {
          const cell = document.createElement("td");
          const time = language === "ar" ? (row.times[key] || "—") : (row.times12?.[key] || "—");
          cell.textContent = time;
          tr.append(cell);
        }
        week.append(tr);
      }
    }
  }

  const note = document.querySelector("#undefined-note");
  if (note) {
    note.hidden = computed.undefinedTimes.length === 0;
    note.textContent = computed.undefinedTimes.length ? page.t("highLat") : "";
  }

  const located = document.querySelector("#located-note");
  if (located) {
    const from = page.state.locatedFrom;
    located.hidden = !from;
    located.textContent = from ? `${page.t("located")}: ${from.city} (${from.km} km)` : "";
  }

  setText("#estimate-note", page.t("estimate"));

  if (typeof window === "undefined") {
    return;
  }
  if (ticker) {
    window.clearInterval(ticker);
  }
  ticker = window.setInterval(() => {
    const fresh = App.page.nextPrayer();
    setText("#next-label", fresh.label);
    setText("#next-time", fresh.time || "—");
    setText("#next-when", fresh.inMinutes == null ? "" : `${App.page.t("in")} ${duration(fresh.inMinutes, App.page.state.language)}${fresh.tomorrow ? ` · ${App.page.t("tomorrow")}` : ""}`);
  }, 30000);
}

function setText(selector, text) {
  const node = document.querySelector(selector);
  if (node) {
    node.textContent = text;
  }
}

/** "3h 12m", or "ساعتان و12 دقيقة" is too much; Arabic gets "3 س 12 د". */
function duration(minutes, language) {
  const total = Math.max(0, Math.round(minutes));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (language === "ar") {
    return h > 0 ? `${h} س ${m} د` : `${m} د`;
  }
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

/** Wire the page's own controls. The assistant is optional and mounts separately. */
function wire() {
  const citySelect = document.querySelector("#city-select");
  if (citySelect) {
    citySelect.addEventListener("change", (event) => {
      App.page.setCity({ cityId: event.target.value });
    });
  }
  const dateInput = document.querySelector("#date-input");
  if (dateInput) {
    dateInput.addEventListener("change", (event) => {
      if (event.target.value) {
        App.page.setDate({ date: event.target.value });
      }
    });
  }
  const todayButton = document.querySelector("#today-button");
  if (todayButton) {
    todayButton.addEventListener("click", () => {
      const city = cityById(App.page.state.cityId);
      App.page.setDate({ date: todayIn(city.tz) });
    });
  }
  const methodSelect = document.querySelector("#method-select");
  if (methodSelect) {
    methodSelect.addEventListener("change", (event) => {
      App.page.setMethod({ method: event.target.value });
    });
  }
  const asrSelect = document.querySelector("#asr-select");
  if (asrSelect) {
    asrSelect.addEventListener("change", (event) => {
      App.page.setMethod({ asr: event.target.value });
    });
  }
  const languageButton = document.querySelector("#language-button");
  if (languageButton) {
    languageButton.addEventListener("click", () => {
      App.page.setLanguage({ language: App.page.state.language === "ar" ? "en" : "ar" });
    });
  }
  const locateButton = document.querySelector("#locate-button");
  if (locateButton) {
    locateButton.addEventListener("click", async () => {
      locateButton.disabled = true;
      const result = await App.page.useMyLocation();
      locateButton.disabled = false;
      if (!result.ok) {
        setText("#located-note", `${App.page.t("refused")}: ${result.reason}`);
        const note = document.querySelector("#located-note");
        if (note) {
          note.hidden = false;
        }
      }
    });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      wire();
      render();
    });
  } else {
    wire();
    render();
  }
}

export { MawaqitPage, TEXT };
