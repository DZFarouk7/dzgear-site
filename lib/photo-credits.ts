export type PhotoCredit = {
  file: string;
  title: string;
  author: string;
  license: string;
  source: string;
  usedFor: string | null;
  desc: string;
};

export const PHOTOS: PhotoCredit[] = [
  {file: "/photos/heat_press.jpg", title: "File:Heat press for fabirc screen printing.jpg", author: "Scrud123", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Heat_press_for_fabirc_screen_printing.jpg", usedFor: "print-order-and-drying-time", desc: "Screen printed fabric on heat press machine to set the ink, in studio."},
  {file: "/photos/piezo_head.jpg", title: "File:Epson SurePress Micro Piezo Head (5207074058).jpg", author: "Andrew Chan from Singapore, Singapore", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Epson_SurePress_Micro_Piezo_Head_(5207074058).jpg", usedFor: "dont-raise-droplet-size-to-fix-a-clog", desc: "Epson SurePress Micro Piezo Head"},
  {file: "/photos/epson_l800.jpg", title: "File:C11CB57201 Inyección+de+tinta Epson+EcoTank+L800 ES.png", author: "YasmaSA1991", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:C11CB57201_Inyección%2Bde%2Btinta_Epson%2BEcoTank%2BL800_ES.png", usedFor: "ink-limit-vs-dpi", desc: "Impresora Epson L800 de Inyeccion de Tinta"},
  {file: "/photos/epson_l1218.jpg", title: "File:EPSON L1218 Multifunction ink-jet Printer.jpg", author: "Dinkun Chen", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:EPSON_L1218_Multifunction_ink-jet_Printer.jpg", usedFor: null, desc: "EPSON L1218 Multifunction ink-jet Printer"},
  {file: "/photos/tfp_head.jpg", title: "File:Micro Piezo TFP print head (5206444251).jpg", author: "Andrew Chan from Singapore, Singapore", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Micro_Piezo_TFP_print_head_(5206444251).jpg", usedFor: "banding-nozzle-check", desc: "Epson's most advanced Micro Piezo TFP print head - the only in the wor"},
];

export function photoFor(slug: string): PhotoCredit | null {
  return PHOTOS.find((p) => p.usedFor === slug) || null;
}
