export default {
  editor: {
    label: { en: "My Calendar" },
  },
  properties: {
    availableDates: {
      label: { en: "Available Dates (YYYY-MM-DD)" },
      type: "Array",
      section: "settings",
      options: {
        item: {
          type: "Text", // each item is a string (date)
          defaultValue: "", // required by WeWeb
        },
      },
      defaultValue: ["2026-01-21"], // start with empty array
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "array",
        tooltip: "A collection of date strings: `['2026-01-10', '2026-01-15', ...]`",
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
  },
};
