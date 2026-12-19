// WANTED SPORT store settings. Based on WANTED SPORT by Syed Ibrahim Ali, MIT License.
const store = {
  name: "WANTED SPORT",
  currency: "MAD",
  supportEmail: "",
  supportPhone: "+212 708-787459",
  whatsapp: "0708787459",
  city: "Laâyoune, Maroc",
  supportHours: "WhatsApp 0708787459",
  shipping: {
    // PLACEHOLDER: confirm fee/free threshold with Youssef before launch.
    standardFee: 0,
    freeShippingThreshold: 999999,
    estimatedDays: { min: 1, max: 5 },
    regions: "Laâyoune et tout le Maroc — frais confirmés sur WhatsApp avant expédition",
  },
  paymentMethods: [{ code: "COD", label: "Paiement à la livraison" }],
  coupons: {},
  categories: [
    { name: "Tonyat", sizes: ["S","M","L","XL","XXL"] },
    { name: "Godasat", sizes: ["40","41","42","43","44","45"] },
    { name: "Survets", sizes: ["S","M","L","XL","XXL"] },
    { name: "Accessoires Foot", sizes: ["Unique"] },
  ],
  policies: {
    shipping: "Livraison à Laâyoune et partout au Maroc. Les frais de livraison sont confirmés sur WhatsApp (0708787459) avant l'expédition.",
    returns: "Échange possible selon l'état du produit et accord sur WhatsApp. Contactez-nous dès la réception en cas de problème.",
    payment: "Paiement à la livraison uniquement au lancement.",
    cancellation: "Annulation possible avant expédition, via WhatsApp.",
    sizing: "Tonyat et Survets: S à XXL. Godasat: pointures 40 à 45. Vérifiez la taille sur chaque fiche produit.",
    care: "Suivez les instructions d'entretien indiquées sur chaque produit.",
  },
  sizeGuide: {
    Tonyat: { unit: "taille", columns: ["Taille"], rows: [["S"],["M"],["L"],["XL"],["XXL"]] },
    Survets: { unit: "taille", columns: ["Taille"], rows: [["S"],["M"],["L"],["XL"],["XXL"]] },
    Godasat: { unit: "pointure", columns: ["Pointure"], rows: [["40"],["41"],["42"],["43"],["44"],["45"]] },
    "Accessoires Foot": { unit: "taille", columns: ["Taille"], rows: [["Unique"]] },
  },
};
module.exports = store;
