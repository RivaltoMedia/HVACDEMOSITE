/* ------------------------------------------------------------------
   SITE SETTINGS
   Change the details here and every page picks them up.
   Keep the quotation marks and commas where they are.
   ------------------------------------------------------------------ */
window.SITE = {

  /* true  = shows the "fictional business" notices and hides the site from search engines
     false = use when this becomes a real client's website */
  demo: true,
  agency: "Rivalto Media",

  /* Business details */
  name: "Calloway & Frost",
  tagline: "Heating and Air",
  region: "metro Denver",
  phone: "(555) 555-5555",
  email: "service@callowayfrost.example",

  /* Office hours, used for the open/closed message and the hours table.
     24-hour time. Use null for a day you are closed. */
  timezone: "America/Denver",
  hours: {
    Monday:    ["07:00", "18:00"],
    Tuesday:   ["07:00", "18:00"],
    Wednesday: ["07:00", "18:00"],
    Thursday:  ["07:00", "18:00"],
    Friday:    ["07:00", "18:00"],
    Saturday:  ["08:00", "14:00"],
    Sunday:    null
  },

  cities: [
    "Denver", "Arvada", "Aurora", "Broomfield", "Centennial", "Commerce City",
    "Englewood", "Golden", "Lakewood", "Littleton", "Thornton", "Westminster", "Wheat Ridge"
  ],

  /* Brand colors. "accentDark" is the accent used for text on white,
     so keep it dark enough to read. */
  colors: {
    primary:     "#0B1F3A",
    primarySoft: "#163459",
    accent:      "#F47B20",
    accentDark:  "#A94507"
  },

  /* Maintenance plan prices in dollars: one system, then each extra system.
     These are sample prices. */
  plans: {
    single: { monthly: 11, extraMonthly: 8,  yearly: 119, extraYearly: 86 },
    two:    { monthly: 19, extraMonthly: 14, yearly: 205, extraYearly: 151 },
    full:   { monthly: 29, extraMonthly: 21, yearly: 313, extraYearly: 227 }
  }
};
