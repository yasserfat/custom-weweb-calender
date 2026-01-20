<template>
  <div class="calendar">
    <!-- Month Header -->
    <div class="calendar-header">
      <button @click="prevMonth">&lt;</button>
      <span>{{ monthNames[currentMonth] }} {{ currentYear }}</span>
      <button @click="nextMonth">&gt;</button>
    </div>

    <!-- Week Days -->
    <div class="week-days">
      <div v-for="day in weekDays" :key="day" class="week-day">{{ day }}</div>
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
    availableDates: { type: Array, default: () => [] },
    availableColor: { type: String, default: "#4CAF50" },
    unavailableColor: { type: String, default: "#E0E0E0" },
    selectedColor: { type: String, default: "#2196F3" },
  },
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
    // Days in current month
    daysInMonth() {
      return Array.from(
        {
          length: new Date(
            this.currentYear,
            this.currentMonth + 1,
            0
          ).getDate(),
        },
        (_, i) => i + 1
      );
    },
    // Blank days before first day
    blankDays() {
      const firstDay = new Date(
        this.currentYear,
        this.currentMonth,
        1
      ).getDay();
      return Array.from({ length: firstDay });
    },
    // Normalize available dates to YYYY-MM-DD
    normalizedAvailableDates() {
      return this.availableDates.map((date) => {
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
      return this.normalizedAvailableDates.includes(dateStr);
    },

    // Get style for each day
    getDayStyle(day) {
      const month = String(this.currentMonth + 1).padStart(2, "0");
      const d = String(day).padStart(2, "0");
      const dateStr = `${this.currentYear}-${month}-${d}`;

      if (this.selectedDate === dateStr) {
        return {
          backgroundColor: this.selectedColor,
          color: "#fff",
          cursor: "pointer",
        };
      }

      return {
        backgroundColor: this.isAvailable(day)
          ? this.availableColor
          : this.unavailableColor,
        cursor: "pointer",
      };
    },

    // Day clicked
    selectDay(day) {
      const month = String(this.currentMonth + 1).padStart(2, "0");
      const d = String(day).padStart(2, "0");
      const dateStr = `${this.currentYear}-${month}-${d}`;

      this.selectedDate = dateStr;
      this.$emit("day-selected", dateStr); // Emit to WeWeb
      console.log("Selected date:", dateStr);
    },

    prevMonth() {
      if (this.currentMonth === 0) {
        this.currentMonth = 11;
        this.currentYear--;
      } else {
        this.currentMonth--;
      }
      this.selectedDate = null;
    },

    nextMonth() {
      if (this.currentMonth === 11) {
        this.currentMonth = 0;
        this.currentYear++;
      } else {
        this.currentMonth++;
      }
      this.selectedDate = null;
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
  margin-bottom: 10px;
}

.calendar-header button {
  padding: 5px 10px;
}

.week-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  font-weight: bold;
  text-align: center;
  margin-bottom: 5px;
}

.week-day {
  padding: 5px 0;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px;
}

.calendar-day {
  padding: 10px;
  text-align: center;
  border-radius: 4px;
  transition: transform 0.2s;
}

.calendar-day:hover {
  transform: scale(1.1);
}

.calendar-day.blank {
  background: transparent;
  cursor: default;
}
</style>
