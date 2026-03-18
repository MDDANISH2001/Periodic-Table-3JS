export interface Atom {
  name: string;
  symbol: string;
  electrons: number;
  protons: number;
  neutrons: number;
  mass: number;
  groupColor: string;
}

export const atoms: Atom[] = [
  {
    name: "Hydrogen",
    symbol: "H",
    electrons: 1,
    protons: 1,
    neutrons: 0,
    mass: 1.008,
    groupColor: "#FF9999" // Non-metal
  },
  {
    name: "Helium",
    symbol: "He",
    electrons: 2,
    protons: 2,
    neutrons: 2,
    mass: 4.003,
    groupColor: "#FFCC99" // Noble gas
  },
  {
    name: "Lithium",
    symbol: "Li",
    electrons: 3,
    protons: 3,
    neutrons: 4,
    mass: 6.941,
    groupColor: "#FF99CC" // Alkali metal
  },
  {
    name: "Beryllium",
    symbol: "Be",
    electrons: 4,
    protons: 4,
    neutrons: 5,
    mass: 9.012,
    groupColor: "#CC99FF" // Alkaline earth metal
  },
  {
    name: "Boron",
    symbol: "B",
    electrons: 5,
    protons: 5,
    neutrons: 6,
    mass: 10.811,
    groupColor: "#99FFCC" // Metalloid
  },
  {
    name: "Carbon",
    symbol: "C",
    electrons: 6,
    protons: 6,
    neutrons: 6,
    mass: 12.011,
    groupColor: "#FF9999" // Non-metal
  },
  {
    name: "Nitrogen",
    symbol: "N",
    electrons: 7,
    protons: 7,
    neutrons: 7,
    mass: 14.007,
    groupColor: "#FF9999" // Non-metal
  },
  {
    name: "Oxygen",
    symbol: "O",
    electrons: 8,
    protons: 8,
    neutrons: 8,
    mass: 15.999,
    groupColor: "#FF9999" // Non-metal
  },
  {
    name: "Fluorine",
    symbol: "F",
    electrons: 9,
    protons: 9,
    neutrons: 10,
    mass: 18.998,
    groupColor: "#FFFF99" // Halogen
  },
  {
    name: "Neon",
    symbol: "Ne",
    electrons: 10,
    protons: 10,
    neutrons: 10,
    mass: 20.180,
    groupColor: "#FFCC99" // Noble gas
  },
  {
    name: "Sodium",
    symbol: "Na",
    electrons: 11,
    protons: 11,
    neutrons: 12,
    mass: 22.990,
    groupColor: "#FF99CC" // Alkali metal
  },
  {
    name: "Magnesium",
    symbol: "Mg",
    electrons: 12,
    protons: 12,
    neutrons: 12,
    mass: 24.305,
    groupColor: "#CC99FF" // Alkaline earth metal
  },
  {
    name: "Aluminum",
    symbol: "Al",
    electrons: 13,
    protons: 13,
    neutrons: 14,
    mass: 26.982,
    groupColor: "#99FF99" // Post-transition metal
  },
  {
    name: "Silicon",
    symbol: "Si",
    electrons: 14,
    protons: 14,
    neutrons: 14,
    mass: 28.086,
    groupColor: "#99FFCC" // Metalloid
  },
  {
    name: "Phosphorus",
    symbol: "P",
    electrons: 15,
    protons: 15,
    neutrons: 16,
    mass: 30.974,
    groupColor: "#FF9999" // Non-metal
  },
  {
    name: "Sulfur",
    symbol: "S",
    electrons: 16,
    protons: 16,
    neutrons: 16,
    mass: 32.065,
    groupColor: "#FF9999" // Non-metal
  },
  {
    name: "Chlorine",
    symbol: "Cl",
    electrons: 17,
    protons: 17,
    neutrons: 18,
    mass: 35.453,
    groupColor: "#FFFF99" // Halogen
  },
  {
    name: "Argon",
    symbol: "Ar",
    electrons: 18,
    protons: 18,
    neutrons: 22,
    mass: 39.948,
    groupColor: "#FFCC99" // Noble gas
  },
  {
    name: "Potassium",
    symbol: "K",
    electrons: 19,
    protons: 19,
    neutrons: 20,
    mass: 39.098,
    groupColor: "#FF99CC" // Alkali metal
  },
  {
    name: "Calcium",
    symbol: "Ca",
    electrons: 20,
    protons: 20,
    neutrons: 20,
    mass: 40.078,
    groupColor: "#CC99FF" // Alkaline earth metal
  },
  {
    name: "Scandium",
    symbol: "Sc",
    electrons: 21,
    protons: 21,
    neutrons: 24,
    mass: 44.956,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Titanium",
    symbol: "Ti",
    electrons: 22,
    protons: 22,
    neutrons: 26,
    mass: 47.867,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Vanadium",
    symbol: "V",
    electrons: 23,
    protons: 23,
    neutrons: 28,
    mass: 50.942,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Chromium",
    symbol: "Cr",
    electrons: 24,
    protons: 24,
    neutrons: 28,
    mass: 51.996,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Manganese",
    symbol: "Mn",
    electrons: 25,
    protons: 25,
    neutrons: 30,
    mass: 54.938,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Iron",
    symbol: "Fe",
    electrons: 26,
    protons: 26,
    neutrons: 30,
    mass: 55.845,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Cobalt",
    symbol: "Co",
    electrons: 27,
    protons: 27,
    neutrons: 32,
    mass: 58.933,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Nickel",
    symbol: "Ni",
    electrons: 28,
    protons: 28,
    neutrons: 31,
    mass: 58.693,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Copper",
    symbol: "Cu",
    electrons: 29,
    protons: 29,
    neutrons: 35,
    mass: 63.546,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Zinc",
    symbol: "Zn",
    electrons: 30,
    protons: 30,
    neutrons: 35,
    mass: 65.380,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Gallium",
    symbol: "Ga",
    electrons: 31,
    protons: 31,
    neutrons: 39,
    mass: 69.723,
    groupColor: "#99FF99" // Post-transition metal
  },
  {
    name: "Germanium",
    symbol: "Ge",
    electrons: 32,
    protons: 32,
    neutrons: 41,
    mass: 72.630,
    groupColor: "#99FFCC" // Metalloid
  },
  {
    name: "Arsenic",
    symbol: "As",
    electrons: 33,
    protons: 33,
    neutrons: 42,
    mass: 74.922,
    groupColor: "#99FFCC" // Metalloid
  },
  {
    name: "Selenium",
    symbol: "Se",
    electrons: 34,
    protons: 34,
    neutrons: 45,
    mass: 78.971,
    groupColor: "#FF9999" // Non-metal
  },
  {
    name: "Bromine",
    symbol: "Br",
    electrons: 35,
    protons: 35,
    neutrons: 45,
    mass: 79.904,
    groupColor: "#FFFF99" // Halogen
  },
  {
    name: "Krypton",
    symbol: "Kr",
    electrons: 36,
    protons: 36,
    neutrons: 48,
    mass: 83.798,
    groupColor: "#FFCC99" // Noble gas
  },
  {
    name: "Rubidium",
    symbol: "Rb",
    electrons: 37,
    protons: 37,
    neutrons: 48,
    mass: 85.468,
    groupColor: "#FF99CC" // Alkali metal
  },
  {
    name: "Strontium",
    symbol: "Sr",
    electrons: 38,
    protons: 38,
    neutrons: 50,
    mass: 87.620,
    groupColor: "#CC99FF" // Alkaline earth metal
  },
  {
    name: "Yttrium",
    symbol: "Y",
    electrons: 39,
    protons: 39,
    neutrons: 50,
    mass: 88.906,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Zirconium",
    symbol: "Zr",
    electrons: 40,
    protons: 40,
    neutrons: 51,
    mass: 91.224,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Niobium",
    symbol: "Nb",
    electrons: 41,
    protons: 41,
    neutrons: 52,
    mass: 92.906,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Molybdenum",
    symbol: "Mo",
    electrons: 42,
    protons: 42,
    neutrons: 54,
    mass: 95.950,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Technetium",
    symbol: "Tc",
    electrons: 43,
    protons: 43,
    neutrons: 55,
    mass: 98.000,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Ruthenium",
    symbol: "Ru",
    electrons: 44,
    protons: 44,
    neutrons: 57,
    mass: 101.070,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Rhodium",
    symbol: "Rh",
    electrons: 45,
    protons: 45,
    neutrons: 58,
    mass: 102.906,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Palladium",
    symbol: "Pd",
    electrons: 46,
    protons: 46,
    neutrons: 60,
    mass: 106.420,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Silver",
    symbol: "Ag",
    electrons: 47,
    protons: 47,
    neutrons: 61,
    mass: 107.868,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Cadmium",
    symbol: "Cd",
    electrons: 48,
    protons: 48,
    neutrons: 64,
    mass: 112.414,
    groupColor: "#99CCFF" // Transition metal
  },
  {
    name: "Indium",
    symbol: "In",
    electrons: 49,
    protons: 49,
    neutrons: 66,
    mass: 114.818,
    groupColor: "#99FF99" // Post-transition metal
  },
  {
    name: "Tin",
    symbol: "Sn",
    electrons: 50,
    protons: 50,
    neutrons: 69,
    mass: 118.710,
    groupColor: "#99FF99" // Post-transition metal
  },
  {
    name: "Antimony",
    symbol: "Sb",
    electrons: 51,
    protons: 51,
    neutrons: 71,
    mass: 121.760,
    groupColor: "#99FFCC" // Metalloid
  },
  {
    name: "Tellurium",
    symbol: "Te",
    electrons: 52,
    protons: 52,
    neutrons: 76,
    mass: 127.600,
    groupColor: "#99FFCC" // Metalloid
  },
  {
    name: "Iodine",
    symbol: "I",
    electrons: 53,
    protons: 53,
    neutrons: 74,
    mass: 126.904,
    groupColor: "#FFFF99" // Halogen
  },
  {
    name: "Xenon",
    symbol: "Xe",
    electrons: 54,
    protons: 54,
    neutrons: 77,
    mass: 131.293,
    groupColor: "#FFCC99" // Noble gas
  },
  {
    name: "Cesium",
    symbol: "Cs",
    electrons: 55,
    protons: 55,
    neutrons: 78,
    mass: 132.905,
    groupColor: "#FF99CC" // Alkali metal
  },
  {
    name: "Barium",
    symbol: "Ba",
    electrons: 56,
    protons: 56,
    neutrons: 81,
    mass: 137.327,
    groupColor: "#CC99FF" // Alkaline earth metal
  },
  {
    name: "Lanthanum",
    symbol: "La",
    electrons: 57,
    protons: 57,
    neutrons: 82,
    mass: 138.905,
    groupColor: "#FF99FF" // Lanthanide
  },
  {
    name: "Cerium",
    symbol: "Ce",
    electrons: 58,
    protons: 58,
    neutrons: 82,
    mass: 140.116,
    groupColor: "#FF99FF" // Lanthanide
  },
  {
    name: "Praseodymium",
    symbol: "Pr",
    electrons: 59,
    protons: 59,
    neutrons: 82,
    mass: 140.908,
    groupColor: "#FF99FF" // Lanthanide
  },
  {
    name: "Neodymium",
    symbol: "Nd",
    electrons: 60,
    protons: 60,
    neutrons: 84,
    mass: 144.242,
    groupColor: "#FF99FF" // Lanthanide
  }
] as const;

export default atoms;