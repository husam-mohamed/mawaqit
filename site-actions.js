// Registers Mawaqit's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// Every action wraps a method on App.page, so the assistant and the page's own controls
// share one set of rules. Nothing is copied here.

import { App } from "./app.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.getStateAction());
    actions.register(SiteActions.listCitiesAction());
    actions.register(SiteActions.prayerTimesAction());
    actions.register(SiteActions.prayerTimesRangeAction());
    actions.register(SiteActions.qiblaAction());
    actions.register(SiteActions.setPlaceAction());
    actions.register(SiteActions.setMethodAction());
  }

  static getStateAction() {
    return {
      name: "get_state",
      description: "Read what this page is showing: the chosen city, date, calculation method, Asr convention, language, the computed times for that date, the Hijri date, the next prayer and the qibla from that city. Call it before answering anything about the times on the page, and again in a turn after the visitor may have changed the page.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    };
  }

  static listCitiesAction() {
    return {
      name: "list_cities",
      description: "List every city this site can compute for, with its id, country, time zone and default calculation method. Call it before website_prayer_times when you need a city id, and when the visitor names a place you are not sure is supported.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => ({ ok: true, cities: App.page.listCities(), methods: App.page.listMethods() }),
    };
  }

  static prayerTimesAction() {
    return {
      name: "prayer_times",
      description: "Compute the prayer times for one city on one date, without changing the page. Returns 24-hour times, 12-hour times, the Hijri date, the fasting length and the method used. Leave the city out to use the one the page shows. Call it whenever the visitor asks about a city or date other than the ones on the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          cityId: { type: "string", enum: App.page.cityIds(), description: "City id from website_list_cities. Omit for the city on the page." },
          date: { type: "string", description: "Date as YYYY-MM-DD. Omit for the date on the page." },
          method: { type: "string", enum: ["egypt", "mwl", "ummalqura", "isna", "karachi", "dubai", "turkey"], description: "Calculation method. Omit for the city's own default." },
          asr: { type: "string", enum: ["standard", "hanafi"], description: "Asr shadow convention. Omit for the page's current choice." },
        },
      },
      execute: (args) => App.page.computeTimes(args),
    };
  }

  static prayerTimesRangeAction() {
    return {
      name: "prayer_times_range",
      description: "Compute the prayer times for one city over a run of days, up to 31, for a trip or a visit. Returns one row per day. Use it when the visitor asks about several days, or about a stay in one place.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["cityId", "from"],
        properties: {
          cityId: { type: "string", enum: App.page.cityIds(), description: "City id from website_list_cities." },
          from: { type: "string", description: "First date, as YYYY-MM-DD." },
          days: { type: "integer", minimum: 1, maximum: 31, description: "How many days. Default 7." },
        },
      },
      execute: (args) => App.page.computeRange(args),
    };
  }

  static qiblaAction() {
    return {
      name: "qibla",
      description: "Give the qibla bearing in degrees clockwise from true north, and the distance to the Kaaba in kilometres, for one city. Omit the city for the one on the page. Call it for any question about the qibla direction or distance.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          cityId: { type: "string", enum: App.page.cityIds(), description: "City id from website_list_cities. Omit for the city on the page." },
        },
      },
      execute: (args) => App.page.qibla(args),
    };
  }

  static setPlaceAction() {
    return {
      name: "set_place",
      description: "Change the city and/or the date the page is showing, so the visitor sees the same numbers you are talking about. Undoable on the page. Call it when the visitor asks to see another city or date on the page itself.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          cityId: { type: "string", enum: App.page.cityIds(), description: "City id from website_list_cities." },
          date: { type: "string", description: "Date as YYYY-MM-DD." },
        },
      },
      execute: (args) => {
        let result = null;
        if (args.cityId != null) {
          result = App.page.setCity({ cityId: args.cityId });
          if (!result.ok) {
            return result;
          }
        }
        if (args.date != null) {
          result = App.page.setDate({ date: args.date });
          if (!result.ok) {
            return result;
          }
        }
        return result || App.page.getState();
      },
    };
  }

  static setMethodAction() {
    return {
      name: "set_method",
      description: "Change the calculation method or the Asr convention the page uses, when the visitor asks for a different authority's timetable or for Hanafi Asr. Undoable on the page. Say which method you set, because it changes Fajr and Isha.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          method: { type: "string", enum: ["egypt", "mwl", "ummalqura", "isna", "karachi", "dubai", "turkey"], description: "Calculation method id." },
          asr: { type: "string", enum: ["standard", "hanafi"], description: "Asr shadow convention." },
        },
      },
      execute: (args) => App.page.setMethod(args),
    };
  }
}

export const registerActions = SiteActions.registerActions;
