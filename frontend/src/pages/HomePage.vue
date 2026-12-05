<template>
  <div class="relative">
    <HeroSection />
    <CardSection />
    <ArticleSection :limit="3" />
  </div>
</template>

<script setup>
import HeroSection from '../components/HeroSection.vue'
import CardSection from '../components/CardSection.vue'
import ArticleSection from '../components/ArticleSection.vue'
</script>
