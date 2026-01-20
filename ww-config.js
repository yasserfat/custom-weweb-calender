export default {
  editor: {
    label: { en: "My Calendar" },
  },
  properties: {
    unavailableDates: {
      label: { en: "Unavailable Dates (YYYY-MM-DD)" },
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
          "A collection of unavailable date strings: `['2026-01-10', '2026-01-15', ...]`",
      },
      /* wwEditor:end */
    },

    availableColor: {
      label: { en: "Available Day Color" },
      type: "Color",
      default: "#4CAF50",
    },
    unavailableColor: {
      label: { en: "Unavailable Day Color" },
      type: "Color",
      default: "#E0E0E0",
    },
    selectedColor: {
      label: { en: "Selected Day Color" },
      type: "Color",
      default: "#2196F3",
    },
    dayColor: {
      label: { en: "Selected Day Color" },
      type: "Color",
      default: "#2196F3",
    },
  },
};
