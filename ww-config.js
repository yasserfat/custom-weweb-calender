export default {
  editor: {
    label: { en: "Mon Calendrier", fr: "Mon Calendrier" },
  },

  properties: {
    availableDates: {
      label: { en: "Dates disponibles (AAAA-MM-JJ)", fr: "Dates disponibles (AAAA-MM-JJ)" },
      type: "Array",
      section: "settings",
      options: {
        item: {
          type: "Text",
          defaultValue: "",
        },
      },
      defaultValue: [],
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "array",
        tooltip:
          "Une liste de dates : ['2026-01-10', '2026-01-15']. Si vide, toutes les dates sont disponibles.",
      },
      /* wwEditor:end */
    },

    availableColor: {
      label: { en: "Couleur jour disponible", fr: "Couleur jour disponible" },
      type: "Color",
      default: "#4CAF50",
    },

    unavailableColor: {
      label: { en: "Couleur jour indisponible", fr: "Couleur jour indisponible" },
      type: "Color",
      default: "#E0E0E0",
    },

    selectedColor: {
      label: { en: "Couleur jour sélectionné", fr: "Couleur jour sélectionné" },
      type: "Color",
      default: "#2196F3",
    },

    dayColor: {
      label: { en: "Couleur du texte", fr: "Couleur du texte" },
      type: "Color",
      default: "#2196F3",
    },
  },

  triggerEvents: [
    {
      name: "day-selected",
      label: { en: "On day selected", fr: "Jour sélectionné" },
      event: {
        value: "",
        date: 0,
      },
      default: true,
    },
    {
      name: "month-changed",
      label: { en: "On month changed", fr: "Mois modifié" },
      event: {
        month: 0,
        year: 0,
      },
    },
  ],
};