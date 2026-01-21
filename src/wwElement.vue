<template>
  <div class="calendar">
    <!-- Month Header -->
    <div class="calendar-header">
      <span>{{ monthNames[currentMonth] }} {{ currentYear }}</span>
      <div>
        <button @click="prevMonth">&lt;</button>
        <button @click="nextMonth">&gt;</button>
      </div>
    </div>

    <!-- Week Days -->
    <div class="week-days">
      <div v-for="day in weekDays" :key="day" class="week-day">
        {{ day }}
      </div>
    </div>

    <!-- Calendar Grid -->
    <div class="calendar-grid">
      <!-- Blank days -->
      <div
        v-for="(blank, index) in blankDays"
        :key="'blank-' + index"
        class="calendar-day blank"
      ></div>

      <!-- Days -->
      <div
        v-for="day in daysInMonth"
        :key="day"
        class="calendar-day"
        :class="{ unavailable: !isAvailable(day) }"
        :style="getDayStyle(day)"
        @click="selectDay(day)"
      >
        {{ day }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "MyCalendar",

  props: {
    content: { type: Object, required: true },
  },

  emits: ["trigger-event"],

  data() {
    const today = new Date();
    return {
      currentYear: today.getFullYear(),
      currentMonth: today.getMonth(),
      selectedDate: null,
      weekDays: ["S", "M", "T", "W", "T", "F", "S"],
      monthNames: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ],
    };
  },

  computed: {
    unavailableDates() {
      return this.content.unavailableDates || [];
    },
    availableColor() {
      return this.content.availableColor || "#4CAF50";
    },
    unavailableColor() {
      return this.content.unavailableColor || "#E0E0E0";
    },
    selectedColor() {
      return this.content.selectedColor || "#2196F3";
    },
    dayColor() {
      return this.content.dayColor || "#2196F3";
    },

    // Days in current month
    daysInMonth() {
      return Array.from(
        {
          length: new Date(
            this.currentYear,
            this.currentMonth + 1,
            0,
          ).getDate(),
        },
        (_, i) => i + 1,
      );
    },

    // Blank days before first day
    blankDays() {
      const firstDay = new Date(
        this.currentYear,
        this.currentMonth,
        1,
      ).getDay();
      return Array.from({ length: firstDay });
    },

    // Normalize unavailable dates to YYYY-MM-DD
    normalizedUnavailableDates() {
      return this.unavailableDates.map((date) => {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      });
    },
  },

  methods: {
    // Check if day is available
    isAvailable(day) {
      const month = String(this.currentMonth + 1).padStart(2, "0");
      const d = String(day).padStart(2, "0");
      const dateStr = `${this.currentYear}-${month}-${d}`;
      return !this.normalizedUnavailableDates.includes(dateStr);
    },

    // Style for each day
    getDayStyle(day) {
      const month = String(this.currentMonth + 1).padStart(2, "0");
      const d = String(day).padStart(2, "0");
      const dateStr = `${this.currentYear}-${month}-${d}`;
      const available = this.isAvailable(day);

      if (this.selectedDate === dateStr) {
        return {
          backgroundColor: this.selectedColor,
          color: "#fff",
          cursor: available ? "pointer" : "not-allowed",
          border: "none",
        };
      }

      if (!available) {
        return {
          color: "#9ca3af",
          cursor: "not-allowed",
          border: "none",
        };
      }

      return {
        backgroundColor: "transparent",
        color: "#000",
        cursor: "pointer",
      };
    },

    // Day clicked
selectDay(day) {
  if (!this.isAvailable(day)) return;

  const month = String(this.currentMonth + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  const dateStr = `${this.currentYear}-${month}-${d}`;

  this.selectedDate = dateStr;



 this.$emit("trigger-event", {
  name: "day-selected",
  event: {
    value: dateStr,
    date: Date.now(),
   },
  
});
  console.log("Emitting day-selected:", dateStr);
},


    prevMonth() {
      if (this.currentMonth === 0) {
        this.currentMonth = 11;
        this.currentYear--;
      } else {
        this.currentMonth--;
      }

      this.selectedDate = null;

      this.$emit("trigger-event", {
        name: "month-changed",
        event: {
          month: this.currentMonth + 1,
          year: this.currentYear,
        },
      });
    },

    nextMonth() {
      if (this.currentMonth === 11) {
        this.currentMonth = 0;
        this.currentYear++;
      } else {
        this.currentMonth++;
      }

      this.selectedDate = null;

      this.$emit("trigger-event", {
        name: "month-changed",
        event: {
          month: this.currentMonth + 1,
          year: this.currentYear,
        },
      });
    },
  },
};
</script>

<style scoped>
.calendar {
  width: 100%;
  max-width: 400px;
  margin: auto;
  user-select: none;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.calendar-header button {
  padding: 5px 10px;
  color: #a5a5a5;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.calendar-header span {
  font-size: 18px;
  font-weight: 600;
}

.week-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  font-weight: bold;
  text-align: center;
  margin-bottom: 15px;
  color: #6c6c6c;
}

.week-day {
  padding: 5px 0;
  font-size: 14px;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 15px;
}

.calendar-day {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  transition: transform 0.2s;
  font-weight: 500;
  width: 30px;
  height: 30px;
  margin: auto;
  font-size: 13px;
}

.calendar-day:not(.unavailable):not(.blank):hover {
  transform: scale(1.1);
}

.calendar-day.blank {
  background: transparent;
  cursor: default;
  border: none;
}

.calendar-day.unavailable {
  opacity: 0.6;
}
</style>
