  <script lang="ts" setup>
  const { message } = defineProps<{ message:string}>()
  </script>
<template>
  <UError 
  :error="{
    statusCode: 500,
    statusMessage: 'Ops....',
    message: message
  }" />
</template>


<style></style>