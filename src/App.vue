<script setup>
import Hero from './components/Hero.vue';
import HomeCards from './components/HomeCards.vue';
import JobListings from './components/JobListings.vue';
import Navbar from './components/Navbar.vue'
</script>

<template>
  <Navbar />
  <Hero title="Become a React Dev" />
  <HomeCards />
  <JobListings :limit="2" :show-all-button="true" />
</template>