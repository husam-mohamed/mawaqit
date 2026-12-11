// The actions Mawaqit shares with other agent sites, through its action bridge.
//
// The build names this file in bridge/agent-manifest.json. When another site's assistant
// calls Mawaqit, this module loads in a hidden frame on Mawaqit's origin, which has no
// page, and the partner's agents get the four reads below.
//
// Only the stateless reads are shared. They return exactly what the public page shows, so
// every site may call them. The page's own state (which city this visitor is looking at)
// and the two writes stay local to the page: a partner's visitor has no page here to
// change.
//
// The computation is not copied: it is the same MawaqitPage the page uses, built in this
// frame. Nothing here can see the page or what a visitor did on it.

import { MawaqitPage } from "../app.js";

class BridgeActions {
  /** The sites allowed to call these reads: every site, because they are public facts. */
  static EVERY_SITE = ["*"];

  /** One calculator for this frame. It holds no page and no visitor's choice. */
  static page = new MawaqitPage();

  /**
   * Register the shared reads.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(BridgeActions.listCitiesAction());
    actions.register(BridgeActions.prayerTimesAction());
    actions.register(BridgeActions.prayerTimesRangeAction());
    actions.register(BridgeActions.qiblaAction());
  }

  static listCitiesAction() {
    return {
      name: "list_cities",
      description: "List every city this site can compute for, with its id, country, time zone and default calculation method, and the seven calculation methods. Call it before website_prayer_times when you need a city id.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => ({
        ok: true,
        cities: BridgeActions.page.listCities(),
        methods: BridgeActions.page.listMethods(),
      }),
    };
  }

  static prayerTimesAction() {
    return {
      name: "prayer_times",
      description: "Compute the prayer times for one city on one date. Returns 24-hour times, 12-hour times, the Hijri date, the fasting length and the method used. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["cityId", "date"],
        properties: {
          cityId: { type: "string", enum: BridgeActions.page.cityIds(), description: "City id from website_list_cities." },
          date: { type: "string", description: "Date as YYYY-MM-DD." },
          method: { type: "string", enum: ["egypt", "mwl", "ummalqura", "isna", "karachi", "dubai", "turkey"], description: "Calculation method. Omit for the city's own default." },
          asr: { type: "string", enum: ["standard", "hanafi"], description: "Asr shadow convention. Default standard." },
        },
      },
      execute: (args) => BridgeActions.page.computeTimes({ asr: "standard", ...args }),
    };
  }

  static prayerTimesRangeAction() {
    return {
      name: "prayer_times_range",
      description: "Compute the prayer times for one city over a run of days, up to 31, for a trip or a visit. Returns one row per day. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["cityId", "from"],
        properties: {
          cityId: { type: "string", enum: BridgeActions.page.cityIds(), description: "City id from website_list_cities." },
          from: { type: "string", description: "First date, as YYYY-MM-DD." },
          days: { type: "integer", minimum: 1, maximum: 31, description: "How many days. Default 7." },
        },
      },
      execute: (args) => BridgeActions.page.computeRange(args),
    };
  }

  static qiblaAction() {
    return {
      name: "qibla",
      description: "Give the qibla bearing in degrees clockwise from true north, and the distance to the Kaaba in kilometres, for one city. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["cityId"],
        properties: {
          cityId: { type: "string", enum: BridgeActions.page.cityIds(), description: "City id from website_list_cities." },
        },
      },
      execute: (args) => BridgeActions.page.qibla(args),
    };
  }
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
