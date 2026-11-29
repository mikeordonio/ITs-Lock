<script setup>
import { defineEmits, ref, watch } from "vue"

const emit = defineEmits(['goToRooms', 'goToDashboard', 'goToHistory'])

const loadBoolean = (key, defaultValue) => {
  const value = localStorage.getItem(key)
  return value !== null ? value === 'true' : defaultValue
}

const isDashboardActive = ref(loadBoolean('isDashboardActive', true))
const isRoomsActive = ref(loadBoolean('isRoomsActive', false))
const isHistoryActive = ref(loadBoolean('isHistoryActive', false))

function navigateToRooms() {
  emit('goToRooms')
  isDashboardActive.value = false
  isRoomsActive.value = true
  isHistoryActive.value = false
}

function navigateToDashboard() {
  emit('goToDashboard')
  isDashboardActive.value = true
  isRoomsActive.value = false
  isHistoryActive.value = false
}

function navigateToHistory() {
  emit('goToHistory')
  isDashboardActive.value = false
  isRoomsActive.value = false
  isHistoryActive.value = true
}

function logout() {
  localStorage.removeItem("Login")
  localStorage.removeItem("userData")
  alert("Logged out successfully.")
  window.location.reload()
}

watch(
  [isDashboardActive, isRoomsActive, isHistoryActive],
  ([newDash, newRooms, newHistory]) => {
    localStorage.setItem('isDashboardActive', newDash.toString())
    localStorage.setItem('isRoomsActive', newRooms.toString())
    localStorage.setItem('isHistoryActive', newHistory.toString())
  }
)
</script>

<template>
  <nav class="nav-con">
    <!-- Desktop Sidebar -->
    <div class="sidebar">
      <div class="logo-con">
        <h1 class="logo">IT's<span>Lock</span></h1>
      </div>
      <ul class="nav-links">
        <li :class="{ active: isDashboardActive }" @click="navigateToDashboard">
          <i class="fa-solid fa-table-columns"></i>
          <p>Dashboard</p>
        </li>
        <li :class="{ active: isRoomsActive }" @click="navigateToRooms">
          <i class="fa-solid fa-door-closed"></i>
          <p>Rooms</p>
        </li>
        <li :class="{ active: isHistoryActive }" @click="navigateToHistory">
          <i class="fa-solid fa-file"></i>
          <p>History</p>
        </li>
        <li @click="logout" class="logout">
          <i class="fa-solid fa-right-from-bracket"></i>
          <p>Logout</p>
        </li>
      </ul>
    </div>

    <!-- Mobile Bottom Navigation -->
    <div class="bottom-nav">
      <div class="bottom-item" :class="{ active: isDashboardActive }" @click="navigateToDashboard">
        <i class="fa-solid fa-table-columns"></i>
        <span>Dashboard</span>
      </div>
      <div class="bottom-item" :class="{ active: isRoomsActive }" @click="navigateToRooms">
        <i class="fa-solid fa-door-closed"></i>
        <span>Rooms</span>
      </div>
      <div class="bottom-item" :class="{ active: isHistoryActive }" @click="navigateToHistory">
        <i class="fa-solid fa-file"></i>
        <span>History</span>
      </div>
      <div class="bottom-item" @click="logout">
        <i class="fa-solid fa-right-from-bracket"></i>
        <span>Logout</span>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav-con {
  position: relative;
}

/* Sidebar */
.sidebar {
  width: 12rem;
  background-color: var(--primary-color);
  height: 100vh;
  color: white;
  display: flex;
  flex-direction: column;
}

.logo {
  text-align: center;
  padding: 2rem;
  color: white;
}

.logo span{
    color: rgb(255, 230, 0);
}

.nav-links {
  list-style: none;
  padding: 0;
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
}

.nav-links li {
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.nav-links li:hover,
.nav-links li.active {
  background-color: #f5f7fa;
  color: var(--primary-color);
  font-weight: bold;
}

.nav-links li i {
  font-size: 18px;
}

/* Bottom nav */
.bottom-nav {
  display: none;
}

/* Mobile styles */
@media screen and (max-width: 650px) {
  .sidebar {
    display: none;
  }

  .bottom-nav {
    display: flex;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 60px;
    background-color: var(--primary-color);
    justify-content: space-around;
    align-items: center;
    color: white;
    z-index: 1000;
  }

  .bottom-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 12px;
    cursor: pointer;
    color: white;
  }

  .bottom-item i {
    font-size: 18px;
  }

  .bottom-item.active,
  .bottom-item:hover {
    color: #f5f7fa;
    font-weight: bold;
  }
}
</style>
