<script setup>
import { ref, computed } from 'vue'
import { roomsData } from "../../stores/roomsData"

const rooms = roomsData()

// Selected filter values
const selectedRoom = ref('All')
const selectedDate = ref('All')

// Extract unique room names and dates
const uniqueRooms = computed(() => {
  const names = rooms.historyData.map(item => item.roomName)
  return ['All', ...new Set(names)]
})

const uniqueDates = computed(() => {
  const dates = rooms.historyData.map(item => item.date)
  return ['All', ...new Set(dates)]
})

// Filtered data
const filteredRooms = computed(() => {
  return rooms.historyData.filter(item => {
    const roomMatch = selectedRoom.value === 'All' || item.roomName === selectedRoom.value
    const dateMatch = selectedDate.value === 'All' || item.date === selectedDate.value
    return roomMatch && dateMatch
  })
})
</script>


<template>
    <section>
      <div class="filter-history-container">
        <div class="filter-method">
          <select v-model="selectedRoom">
            <option v-for="room in uniqueRooms" :key="room" :value="room">{{ room }}</option>
          </select>
        </div>
  
        <div class="filter-date">
          <select v-model="selectedDate">
            <option v-for="date in uniqueDates" :key="date" :value="date">{{ date }}</option>
          </select>
        </div>
      </div>
  
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Room Name</th>
              <th>Permission</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="room in filteredRooms" :key="room.stdId + room.date">
              <td>{{ room.roomName }}</td>
              <td>{{ room.isGranted }}</td>
              <td>{{ room.date }}</td>
              <td>{{ room.action }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </template>
  
<style scoped>
section {
    width: 100%;
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 0px 2.5rem;
    gap: 5px;
}


.filter-history-container {
    width: fit-content;
    height: fit-content;
    display: flex;
    gap: 5px;
    padding: 0px 5px;
    max-width: 100vw;
    flex-wrap: wrap;
}

.filter-method,
.filter-date {
    background:  rgb(15, 126, 89);
    padding: 0px 5px 0 0;
    width: 12rem;
    border-radius: 5px;

}

option {
    background-color: #fff !important;
    color: black;


}
select {
    padding: 10px 1.7rem;
    background-color: transparent;
    color: white;
    border: 0;
    outline: 0;
    cursor: pointer;
}

.table-container {
    height: fit-content;
    background: var(--third-color);
    border-radius: 10px;
    overflow: auto;
    scrollbar-width: thin;
    max-height: 70vh;
  
}

table {
    width: 100%;
    min-width: 60rem;
    padding: 10px;

}

thead {
    font-size: 14px;
    border: 1px solid black;
    text-align: justify;
}

thead tr {
    background-color: rgba(0, 0, 0, 0.555);
}

tbody {
    text-align: justify;
}

th {
    color: rgb(255, 255, 255);
}

td {
    color: rgb(230, 230, 230);
    font-size: clamp(12.78px, 2vw, 14px);
    width: fit-content;
}

tr:not(thead tr):hover {
    background-color: rgba(0, 0, 0, 0.356);
    cursor: pointer;
}

td,
th {
    padding: 10px 10px;
    cursor: pointer;
}

td:not(:last-child),
th:not(:last-child) {

    border-right: 1px solid white;

}
td{
  border-bottom: 1px solid white;
}

td {}


@media screen and (max-width: 520px) {

    section {
        padding: 10px;
    }
    .table-container {
        min-height: 0;
        height: fit-content;
        overflow-x: auto;
        max-width: 100vw !important;
    }
    section{
      padding-bottom: 5rem;
    }

}
</style>