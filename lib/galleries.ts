// Galería de productos reales tomados del sitio actual de Time Publicitario (timepublicitario.com).
// Generado a partir de /public/realizados y /public/detalles.

export type GalleryItem = { src: string; title: string; category: string };

const BRANDS: Record<string, string> = {
  intel: "Intel", hp: "HP", amd: "AMD", asus: "Asus", nexxt: "Nexxt",
  samsung: "Samsung", lenovo: "Lenovo", cocacola: "Coca-Cola", adobe: "Adobe",
  forza: "Forza", banexcoin: "Banexcoin", barchini: "Barchini",
};

function classify(file: string): { title: string; category: string } {
  const f = file.toLowerCase();
  let category = "Merchandising";
  if (/(polo|polera|casaca|chaqueta|chaleco|conjunto|uniforme)/.test(f)) category = "Textil";
  else if (/(mochila|bolso|maleta|maletin|cartuchera|funda|porta)/.test(f)) category = "Bolsos & Maletas";
  else if (/(tomatodo|vaso|taza|jarro|cooler|combo)/.test(f)) category = "Drinkware";
  else if (/gorra/.test(f)) category = "Gorras";
  else if (/(libreta|mousepad|lapicero|calculadora|portacelular)/.test(f)) category = "Oficina";
  else if (/(lentes|navaja|encendedor)/.test(f)) category = "Accesorios";
  else if (/(fuente|mostrador|exhibidor)/.test(f)) category = "Stands & Exhibidores";
  let brand = "";
  for (const k in BRANDS) if (f.startsWith(k)) { brand = BRANDS[k]; break; }
  const title = brand ? `${brand} · ${category}` : category;
  return { title, category };
}

export const realizadosGallery: GalleryItem[] = [
  { src: "/realizados/adobePolera-Dy2607Q-.webp", ...classify("adobePolera-Dy2607Q-.webp") },
  { src: "/realizados/amdChaleco-_4OWh8Ne.webp", ...classify("amdChaleco-_4OWh8Ne.webp") },
  { src: "/realizados/amdPolo-CtSG6k8C.webp", ...classify("amdPolo-CtSG6k8C.webp") },
  { src: "/realizados/asusCasaca-CaxpYek_.webp", ...classify("asusCasaca-CaxpYek_.webp") },
  { src: "/realizados/asusCasaca2-D5Qv-zGW.webp", ...classify("asusCasaca2-D5Qv-zGW.webp") },
  { src: "/realizados/asusCasaca3-DMniQAyB.webp", ...classify("asusCasaca3-DMniQAyB.webp") },
  { src: "/realizados/asusPolera-Dc-6o-h1.webp", ...classify("asusPolera-Dc-6o-h1.webp") },
  { src: "/realizados/asusPolera2-BWpUizMe.webp", ...classify("asusPolera2-BWpUizMe.webp") },
  { src: "/realizados/asusPoleraEspalda-bH5geSVN.webp", ...classify("asusPoleraEspalda-bH5geSVN.webp") },
  { src: "/realizados/asusPolo-DyO_DvGt.webp", ...classify("asusPolo-DyO_DvGt.webp") },
  { src: "/realizados/banexcoinPolera-6l329JyY.webp", ...classify("banexcoinPolera-6l329JyY.webp") },
  { src: "/realizados/barchiniConjunto-DZF6GK9z.webp", ...classify("barchiniConjunto-DZF6GK9z.webp") },
  { src: "/realizados/calculadora-cNnFqw3y.webp", ...classify("calculadora-cNnFqw3y.webp") },
  { src: "/realizados/chaqueta-lcsvtXo1.webp", ...classify("chaqueta-lcsvtXo1.webp") },
  { src: "/realizados/cocacolaCombo-CBVFydHf.webp", ...classify("cocacolaCombo-CBVFydHf.webp") },
  { src: "/realizados/conjunto-Dl9YQX7z.webp", ...classify("conjunto-Dl9YQX7z.webp") },
  { src: "/realizados/cooler-Cw3XnUS5.webp", ...classify("cooler-Cw3XnUS5.webp") },
  { src: "/realizados/encendedor-C3mxn0AB.webp", ...classify("encendedor-C3mxn0AB.webp") },
  { src: "/realizados/forzaPolo-CHwj94Zn.webp", ...classify("forzaPolo-CHwj94Zn.webp") },
  { src: "/realizados/gorra-C6xGAeV_.webp", ...classify("gorra-C6xGAeV_.webp") },
  { src: "/realizados/gorra-CTjB9OYW.webp", ...classify("gorra-CTjB9OYW.webp") },
  { src: "/realizados/gorra-DY5PQuvo.webp", ...classify("gorra-DY5PQuvo.webp") },
  { src: "/realizados/hpCasaca-CpP1UCP2.webp", ...classify("hpCasaca-CpP1UCP2.webp") },
  { src: "/realizados/hpMaletin-6jqNPjr2.webp", ...classify("hpMaletin-6jqNPjr2.webp") },
  { src: "/realizados/hpPoloCamisero-BHMil3uW.webp", ...classify("hpPoloCamisero-BHMil3uW.webp") },
  { src: "/realizados/hpPoloColores-BrtLqLv1.webp", ...classify("hpPoloColores-BrtLqLv1.webp") },
  { src: "/realizados/intel-gorra-cartuchera-Ahtcya9d.webp", ...classify("intel-gorra-cartuchera-Ahtcya9d.webp") },
  { src: "/realizados/intel-gorra-jarro-TQh2yq1r.webp", ...classify("intel-gorra-jarro-TQh2yq1r.webp") },
  { src: "/realizados/intel-libreta-B5KXPZa2.webp", ...classify("intel-libreta-B5KXPZa2.webp") },
  { src: "/realizados/intel-mochila-DYXEWGeB.webp", ...classify("intel-mochila-DYXEWGeB.webp") },
  { src: "/realizados/intel-mochila3-DGp_21P2.webp", ...classify("intel-mochila3-DGp_21P2.webp") },
  { src: "/realizados/intel-mochila4-BvohNb4f.webp", ...classify("intel-mochila4-BvohNb4f.webp") },
  { src: "/realizados/intel-polo-CWRV4Se-.webp", ...classify("intel-polo-CWRV4Se-.webp") },
  { src: "/realizados/lenovoChaleco-DKDZ9Kid.webp", ...classify("lenovoChaleco-DKDZ9Kid.webp") },
  { src: "/realizados/lentes-zHwbkSDX.webp", ...classify("lentes-zHwbkSDX.webp") },
  { src: "/realizados/libreta-CeTSb1Dy.webp", ...classify("libreta-CeTSb1Dy.webp") },
  { src: "/realizados/maleta-E9EDfBQI.webp", ...classify("maleta-E9EDfBQI.webp") },
  { src: "/realizados/maletin2-BpaYPav8.webp", ...classify("maletin2-BpaYPav8.webp") },
  { src: "/realizados/mochila-BFrtp9Ja.webp", ...classify("mochila-BFrtp9Ja.webp") },
  { src: "/realizados/mochila2-BBkbOQLI.webp", ...classify("mochila2-BBkbOQLI.webp") },
  { src: "/realizados/mochila2-Dm6DRv58.webp", ...classify("mochila2-Dm6DRv58.webp") },
  { src: "/realizados/mochilaViaje-D70nzorE.webp", ...classify("mochilaViaje-D70nzorE.webp") },
  { src: "/realizados/mousepad-DEFgnqBK.webp", ...classify("mousepad-DEFgnqBK.webp") },
  { src: "/realizados/navaja-DQ0K80XJ.webp", ...classify("navaja-DQ0K80XJ.webp") },
  { src: "/realizados/nexxt-bolso-BXYodkDm.webp", ...classify("nexxt-bolso-BXYodkDm.webp") },
  { src: "/realizados/nexxt-bolso-naranja-vkQthjfh.webp", ...classify("nexxt-bolso-naranja-vkQthjfh.webp") },
  { src: "/realizados/nexxt-fuente-DpPaFXqf.webp", ...classify("nexxt-fuente-DpPaFXqf.webp") },
  { src: "/realizados/nexxt-libreta-LptOhSo-.webp", ...classify("nexxt-libreta-LptOhSo-.webp") },
  { src: "/realizados/nexxt-mostrador-BKzZ0re0.webp", ...classify("nexxt-mostrador-BKzZ0re0.webp") },
  { src: "/realizados/nexxt-polo-Cs7ooGWP.webp", ...classify("nexxt-polo-Cs7ooGWP.webp") },
  { src: "/realizados/nexxt-polo2-DCEgwXQS.webp", ...classify("nexxt-polo2-DCEgwXQS.webp") },
  { src: "/realizados/nexxt-polo3-wYwYMsas.webp", ...classify("nexxt-polo3-wYwYMsas.webp") },
  { src: "/realizados/nexxt-polo4-B1IsK5Ka.webp", ...classify("nexxt-polo4-B1IsK5Ka.webp") },
  { src: "/realizados/nexxt-tomatodo-c9-D5H8N.webp", ...classify("nexxt-tomatodo-c9-D5H8N.webp") },
  { src: "/realizados/polera-DHkWD3rd.webp", ...classify("polera-DHkWD3rd.webp") },
  { src: "/realizados/polo-C-yDpe3I.webp", ...classify("polo-C-yDpe3I.webp") },
  { src: "/realizados/polo-Dyish6Bx.webp", ...classify("polo-Dyish6Bx.webp") },
  { src: "/realizados/polo-QfZAmlRL.webp", ...classify("polo-QfZAmlRL.webp") },
  { src: "/realizados/polo1-DQBV1hws.webp", ...classify("polo1-DQBV1hws.webp") },
  { src: "/realizados/polo1-FgR5J3gk.webp", ...classify("polo1-FgR5J3gk.webp") },
  { src: "/realizados/polo1-vLLOdfEw.webp", ...classify("polo1-vLLOdfEw.webp") },
  { src: "/realizados/polo2-CSq8jo2g.webp", ...classify("polo2-CSq8jo2g.webp") },
  { src: "/realizados/polo2-CTlyM5VD.webp", ...classify("polo2-CTlyM5VD.webp") },
  { src: "/realizados/polo2-CjmyteTe.webp", ...classify("polo2-CjmyteTe.webp") },
  { src: "/realizados/portaCelular-CTIFCiDz.webp", ...classify("portaCelular-CTIFCiDz.webp") },
  { src: "/realizados/portaLapiceros-BB9wD8XJ.webp", ...classify("portaLapiceros-BB9wD8XJ.webp") },
  { src: "/realizados/samsungPortaTablets-DNTUwfBB.webp", ...classify("samsungPortaTablets-DNTUwfBB.webp") },
  { src: "/realizados/taza-TMJqrqbG.webp", ...classify("taza-TMJqrqbG.webp") },
  { src: "/realizados/tomatodo-BWRMCqnt.webp", ...classify("tomatodo-BWRMCqnt.webp") },
  { src: "/realizados/tomatodo-BlbbxPER.webp", ...classify("tomatodo-BlbbxPER.webp") },
  { src: "/realizados/tomatodo-C-Olzr2n.webp", ...classify("tomatodo-C-Olzr2n.webp") },
  { src: "/realizados/tomatodo-CAtRUGVM.webp", ...classify("tomatodo-CAtRUGVM.webp") },
  { src: "/realizados/tomatodo-DWvkHisA.webp", ...classify("tomatodo-DWvkHisA.webp") },
  { src: "/realizados/tomatodo-ZvqWggMe.webp", ...classify("tomatodo-ZvqWggMe.webp") },
  { src: "/realizados/tomatodo-nUBjkOaY.webp", ...classify("tomatodo-nUBjkOaY.webp") },
  { src: "/realizados/vaso-BBzKpfFJ.webp", ...classify("vaso-BBzKpfFJ.webp") },
  { src: "/realizados/vaso-C0RkQxPi.webp", ...classify("vaso-C0RkQxPi.webp") },
  { src: "/realizados/vaso-grande-BYdeYX9_.webp", ...classify("vaso-grande-BYdeYX9_.webp") },
];

export const detallesGallery: string[] = [
  "/detalles/Detalles1-1fIi6S1e.webp",
  "/detalles/Detalles2-C05xTjYk.webp",
  "/detalles/Detalles3-BS2Y_179.webp",
  "/detalles/Detalles4-kJXxugBG.webp",
  "/detalles/Detalles5-BTJNeVzn.webp",
  "/detalles/Detalles6-X_6TdI_t.webp",
  "/detalles/Detalles7-Ctbpaw9R.webp",
  "/detalles/Detalles8-Czb1G8er.webp",
  "/detalles/Detalles9-RIQ3bnsF.webp",
];
