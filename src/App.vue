<script setup>
import { ref } from 'vue';
  const name = ref("Zia");
  const status = ref("active");
  const tasks = ref(["Task one", "task two", "task three"])

  const toggleStatus = () => {
    if(status.value === "active") {
      status.value = "pending"
    }else if(status.value === "pending") {
      status.value = "inactive"
    }else {
      status.value = "active"
    }
  }
</script>

<template>
  <h1>{{ name }}</h1>
  <p v-if="status === 'active'">User is active</p>
  <p v-else-if="status === 'pending'">User is pending</p>
  <p v-else>User is inactive</p>

  <h3>Tasks</h3>
  <ul>
    <li v-for="task in tasks" :key="task">{{ task }}</li>
  </ul>
  <a :href="link">Click for Google</a>
  <br>

  <button @click="toggleStatus">Toggle Button</button>
</template>