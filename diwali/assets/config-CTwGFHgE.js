import { a as t, C as s, F as l } from "./festival-config-DMHGmm_6.js";
const o = { gender: "boy", outfit: "varsity_jeans_boy" },
  r = {
    // Girl Trendy Gen-Z & Cute Date Outfits (5)
    pink_lehenga: {
      name: "1. Pretty Baby Pink Dress",
      price: 0,
      colour: 16756941, // #ffb0cd
      style: "pink_lehenga",
      gender: "girl",
    },
    pastel_kurti_jeans: {
      name: "2. Cute Pastel Short Kurti & Jeans",
      price: 0,
      colour: 16765414, // #ffd1e6
      style: "pastel_kurti_jeans",
      gender: "girl",
    },
    hoodie_cargo_girl: {
      name: "3. Oversized Gen-Z Hoodie & Baggy Cargo",
      price: 0,
      colour: 15324671, // #e9d5ff
      style: "hoodie_cargo_girl",
      gender: "girl",
    },
    crop_denim_girl: {
      name: "4. Aesthetic Crop Top & Wide-Leg Denim",
      price: 0,
      colour: 16752316, // #ff9ebc
      style: "crop_denim_girl",
      gender: "girl",
    },
    lavender_coord_girl: {
      name: "5. Lavender Co-ord Date Set",
      price: 0,
      colour: 14202104, // #d8b4f8
      style: "lavender_coord_girl",
      gender: "girl",
    },
    // Boy Trendy Gen-Z & Cute Date Outfits (4)
    varsity_jeans_boy: {
      name: "1. Gen-Z Varsity Jacket & Baggy Jeans",
      price: 0,
      colour: 1976635, // #1e293b
      style: "varsity_jeans_boy",
      gender: "boy",
    },
    hoodie_cargo_boy: {
      name: "2. Oversized Streetwear Hoodie & Cargos",
      price: 0,
      colour: 3359061, // #334155
      style: "hoodie_cargo_boy",
      gender: "boy",
    },
    pastel_overshirt_boy: {
      name: "3. Pastel Overshirt & White Tee",
      price: 0,
      colour: 9684477, // #93c5fd
      style: "pastel_overshirt_boy",
      gender: "boy",
    },
    black_date_jacket_boy: {
      name: "4. Classic Black Date Jacket & Denim",
      price: 0,
      colour: 1579035, // #18181b
      style: "black_date_jacket_boy",
      gender: "boy",
    },
  };
function n(a) {
  return (
    !!a &&
    !Array.isArray(a) &&
    ["boy", "girl"].includes(a.gender) &&
    Object.hasOwn(r, a.outfit)
  );
}
function h(a = o) {
  const e = n(a) ? a : o;
  return { role: e.gender === "girl" ? "girl" : "man", ...r[e.outfit] };
}
const m = '<p class="creator-credit">Created by uglubuglu ❤️💖</p>',
  d = {
    "₹10 coin": "₹10 ka sikka",
    "₹20 note": "₹20 ka note",
    "School ID from class 5": "Class 5 ka school ID",
    "One unmatched sock": "Ek akela moza",
    "Remote that controls nothing": "Remote jo kisi kaam ka nahi",
    "Forgotten cricket ball": "Bhooli hui cricket ball",
    "Plastic bag full of plastic bags": "Plastic bag mein aur plastic bags",
    "Biscuit tin… full of sewing supplies":
      "Biscuit ke dabbe mein silai ka samaan",
  },
  i = {
    saveKey: "apni-diwali-v1",
    reward: 99999,
    temple: { donations: [0, 0, 0], wishLength: 240, maxWishes: 20 },
    speed: 4.2,
    reach: 2.2,
    cracker: {
      particles: 160,
      lifetime: 5,
      cycle: 1.8,
      speed: 3,
      variation: 4,
      gravity: 7,
      size: 0.15,
      color: 16766084,
    },
    discoveries: [],
    chores: [],
    searches: [],
    products: {
      diyas: {
        name: "Mitti ke diyas",
        price: 0,
        description: "Darwaaze ke liye chhe pyaare diye.",
        stall: 0,
        max: 1,
      },
      toran: {
        name: "Gende ka toran",
        price: 0,
        description: "Darwaaze par phoolon ki roshni.",
        stall: 0,
        max: 1,
      },
      rangoli: {
        name: "Rangoli colours",
        price: 0,
        description: "Aangan mein phoolon wali rangoli banao.",
        stall: 1,
        max: 1,
      },
      lights: {
        name: "Naye light bulbs",
        price: 0,
        description: "Pichhle saal wali lights ke liye.",
        stall: 1,
        max: 1,
      },
      fountain: {
        name: "Tara fountain",
        price: 0,
        description: "Game mein sunhare taaron ki barsaat.",
        stall: 2,
        max: 8,
      },
    },
    stalls: l,
    missions: [
      [
        "2nd Month Anniversary • Iglu & Uglu",
        "Enjoy cozy moments in iglu~uglu house, then step out the front gate to join the Celebration Pawrtyy!",
      ],
    ],
    aartis: {},
    music: [],
  },
  k = {
    home: {
      name: "iglu~uglu house",
      subtitle: "2nd Month Anniversary • Cozy Home",
      spawn: { x: 0, z: 12 },
      bounds: { minX: -10.6, maxX: 10.6, minZ: -9.5, maxZ: 13.5 },
      arrivals: { celebration: { x: 0, z: 12 }, neighborhood: { x: 0, z: 12 }, market: { x: 0, z: 12 } },
    },
    celebration: {
      name: "Celebration Pawrtyy",
      subtitle: "Grand Open-Sky 2nd Month Anniversary Venue",
      spawn: { x: 0, z: 24 },
      bounds: { minX: -28, maxX: 28, minZ: -208, maxZ: 34 },
      arrivals: { home: { x: 0, z: 24 } },
    },
  };
for (const [a, e] of Object.entries(t))
  i.products[a] = {
    name: e.title,
    price: 0,
    description:
      "Game wala patakha · Haath mein lo, rakho, jalao, phir peeche hato.",
    stall: e.stall,
    max: 12,
  };
for (const [a, e] of Object.entries(s))
  i.products["colour_" + a] = {
    name: e.name + " rang",
    price: 0,
    description: "Apni circle rangoli mein baar-baar istemaal karo.",
    stall: 1,
    max: 1,
  };
Object.assign(i.products, {
  soanpapdi: {
    name: "Sona Papdi gift box",
    price: 0,
    description: "Wahi gift jo ghoomkar wapas aata hai.",
    stall: 5,
    max: 3,
  },
  laddoo: {
    name: "Motichoor laddoo",
    price: 0,
    description: "Mele mein ek meetha sa break.",
    stall: 5,
    max: 8,
  },
  jalebi: {
    name: "Garam jalebi",
    price: 0,
    description: "Kadhai se seedhi, garam aur kurkuri.",
    stall: 6,
    max: 8,
  },
  chai: {
    name: "Adrak chai",
    price: 0,
    description: "Ek cup sukoon.",
    stall: 6,
    max: 8,
  },
});
i.products.rangoli.description =
  "Shuru ke rang: gulabi, haldi aur safed.";
i.effectPrices = { laddoo: 0, sky: 0, name: 0, ravan: 0 };
for (const [a, e] of Object.entries(r))
  i.products[a] = {
    name: e.name,
    price: 0,
    description:
      "Free Gen-Z & Cute Date Anniversary look. Bag ya Almirah se jab chahe badlo.",
    stall: 7,
    max: 1,
  };
i.friendMusic = { title: "2nd Month Anniversary" };
export { m as C, o as D, d as F, k as M, r as O, i as a, h as b, n as v };
