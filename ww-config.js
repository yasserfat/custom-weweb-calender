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
          "A collection of available date strings: ['2026-01-10', '2026-01-15', ...]. If empty, all dates are available.",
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
      label: { en: "Day Color" },
      type: "Color",
      default: "#2196F3",
    },
  },

  triggerEvents: [
    {
      name: "day-selected",
      label: { en: "On day selected" },
      event: {
        value: "", // must match the key inside emit.event
        date: 0, // optional, must match emit.event
      },
      default: true,
    },
    {
      name: "month-changed",
      label: { en: "On month changed" },
      event: {
        month: 0,
        year: 0,
      },
    },
  ],
};