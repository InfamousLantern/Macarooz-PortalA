// ============================================================
// MACAROOZ PRODUCT ENGINE — Single source of truth
// Update flavors, availability, and portal visibility here.
// All portals read from this file.
// ============================================================

const PRODUCTS = {

  pops: {
    label: "Mac Pops",
    description: "10-count clamshell",
    popsPerCase: 10,
    flavors: {
      natural: [
        { id: "birthday-cake-n",  name: "Birthday Cake",   sku: "BA Birthday",      available: true },
        { id: "strawberry-n",     name: "Strawberry",      sku: "Strawberry",       available: true },
        { id: "cookies-cream-n",  name: "Cookies & Cream", sku: "Cookies and Cream",available: true },
        { id: "red-velvet-n",     name: "Red Velvet",      sku: "Red Velvet",       available: true },
        { id: "cinnamon-roll-n",  name: "Cinnamon Roll",   sku: "Cinnamon Roll",    available: true },
        { id: "cookie-dough-n",   name: "Cookie Dough",    sku: "Cookie Dough",     available: true },
        //{ id: "cotton-candy-n",   name: "Cotton Candy",    sku: "Cotton Candy",     available: false },
        { id: "chocolate-n",  name: "Chocolate", sku: "Chocolate",  available: true, seasonal: false },
        { id: "fruity-cereal-n",  name: "Fruity Cereal",   sku: "Fruity Cereal",    available: true },
        //{ id: "SB-rose-n",        name: "Strawberry Rose", sku: "Strawberry Rose",  available: false, seasonal: true },
        { id: "pecan-praline-n",  name: "Pecan Praline", sku: "Pecan Praline",  available: true, seasonal: true },
        //{ id: "RV-rose-n",        name: "Red Velvet Rose", sku: "Red Velvet Rose",  available: false, seasonal: true },
        { id: "matcha-n", name: "Matcha", sku: "Matcha", available: true, seasonal: true },
        { id: "Lucky-fortune-n", name: "Lucky Fortune", sku: "Lucky Fortune", available: true, seasonal: true },
        //{ id: "lemon-cake-n", name: "Lemon Cake", sku: "Lemon Cake", available: false, seasonal: true },
        //{ id: "lemon-lavendar-rose-n", name: "Lemon Lavendar Rose", sku: "Lemon Lavendar Rose", available: false, seasonal: true },
        //{ id: "yellow-cake-rose-n", name: "Yellow Cake Rose", sku: "Yellow Cake Rose", available: false, seasonal: true },
        //{ id: "birthday-cake-fourth-n", name: "4th of July Birthday Cake", sku: "4th of July Birthday Cake", available: false, seasonal: true },
        //{ id: "red-velvet-fourth-n", name: "4th of July Red Velvet", sku: "4th of July Red Velvet", available: false, seasonal: true },
        //{ id: "rainbow-sherbet-n", name: "Rainbow Sherbet", sku: "Rainbow Sherbet", available: false, seasonal: true },
        //{ id: "orange-creamsicle-n", name: "Orange Creamsicle", sku: "Orange Creamsicle", available: false, seasonal: true },
        //{ id: "back-to-school-n",        name: "Back to School Chocolate Chip", sku: "Back to School",  available: false, seasonal: true },
        //{ id: "pumpkin-spice-n",  name: "Pumpkin Spice", sku: "Pumpkin Spice",  available: false, seasonal: true },
        //{ id: "oatmeal-cookie-n",  name: "Oatmeal Cookie", sku: "Oatmeal Cookie",  available: false, seasonal: true },
        //{ id: "cauldron-n",  name: "Chocolate Cauldron", sku: "Chocolate Cauldron",  available: false, seasonal: true },
        //{ id: "spider-web-n",  name: "Cotton Candy Spider Web", sku: "Cotton Candy Spider Web",  available: false, seasonal: true },
        //{ id: "gingerbread-n",  name: "Gingerbread", sku: "Gingerbread",  available: true, seasonal: true },
        //{ id: "sugar-cookie-n",  name: "Sugar Cookie", sku: "Sugar Cookie",  available: true, seasonal: true },
      ]
    }
  },

  macarons: {
    label: "Macarons",
    description: "24-count clamshell",
    flavors: {
      natural: [
        { id: "vanilla-mac-n",    name: "Vanilla",     available: true  },
        { id: "chocolate-mac-n",  name: "Chocolate",   available: true  },
        { id: "strawberry-mac-n", name: "Strawberry",  available: true  },
        { id: "pistachio-mac-n",  name: "Pistachio",   available: true },
      ]
    }
  },

  // ============================================================
  // TRUFFLES — new line, 18 per clamshell. Works exactly like pops and macarons.
  // EDIT THE FLAVORS BELOW to your real truffle flavors.
  // Same rules as pops/macs: set available:true to show a flavor,
  // false (or comment the line out with //) to hide it.
  // Give each a unique id; the portal looks for an image at
  // images/<id>.png and falls back to a chocolate icon if none.
  // ============================================================
  truffles: {
    label: "Truffles",
    description: "18-count clamshell",
    trufflesPerCase: 18,
    flavors: {
      natural: [
        { id: "sugar-cookie-truffle-n",   name: "Sugar Cookie",    sku: "Sugar Cookie Truffle",    available: true },
        { id: "snickerdoodle-truffle-n",   name: "Snickerdoodle",    sku: "Snickerdoodle Truffle",    available: true },
        // Add more truffle flavors here, same pattern:
        // { id: "hazelnut-truffle-n", name: "Hazelnut", sku: "Hazelnut Truffle", available: true },
      ]
    }
  },

  printed_macarons: {
    label: "Printed Macarons",
    description: "Custom printed - requires approval",
    portalAccess: ["full"],
    requiresApproval: true,
  }

};

const ORDER_RULES = {
  minCases: 8,
  caseIncrement: 1,
  totalMultiple: 8,
};

const PORTAL_ACCESS = {
  "portal-a": "pops_macs",
};

// Export for use in portal and sales interface
if (typeof module !== 'undefined') module.exports = { PRODUCTS, ORDER_RULES, PORTAL_ACCESS };
