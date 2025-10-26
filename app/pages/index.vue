<script lang="ts" setup>
import ErrorComponent from '~/components/errorComponent.vue'


const { data, error } = await useFetch('/streamsDetails')
const downloadError = ref<string>("");
const chunks = ref<Uint8Array[]>([])
const receivedLength = ref(0);
const isPause = ref(false)
const size = computed(()=>{
  return data.value?.size ?? 0
})


const displayReceived = computed(()=>{
  return (receivedLength.value / (1024 * 1024)).toFixed(2)
})

const displaySize = computed(() => {
  return (size.value / (1024 * 1024)).toFixed(2)
})


const mediaChunck = computed(()=>{
  if(chunks.value.length === 0) return 0
  const totalChuncks = chunks.value.length
  const sumTotal = chunks.value.reduce((acc,cur)=> acc + cur.length,0)
  return ((sumTotal / 1024) / totalChuncks).toFixed(2)
})

const download = async ()=>{
  try {
    const response = await fetch('/streamsDownload', {
      headers: {
        'Range': `bytes=${receivedLength.value}-`
      }
    });
    if (!response.ok) throw new Error("Erro no download")

    let reader: ReadableStreamDefaultReader<Uint8Array<ArrayBuffer>> | undefined | null = response.body?.getReader()
    if (!reader) throw new Error('Erro no download')
    while (true) {
      if(isPause.value){
        await reader.cancel()
        reader.releaseLock()
        reader = null
        break;
      }
      const { done, value } = await reader.read()
      if (done) break
      chunks.value.push(value)
      receivedLength.value += value.length
    }
    if(isPause.value) return 
    const blob = new Blob(chunks.value as BlobPart[],{type:'video/mp4'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'video.mp4'
    a.click()
  } catch (error) {
    console.log(error)
    downloadError.value = error instanceof Error ? error.message : 'Erro desconhecido no download'
  }
  
}

const restartDownload = () =>{
  isPause.value = false
  download()
}


</script>
<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-900 p-4 gap-6">
    <template v-if="error || downloadError">
      <ErrorComponent :message="error ? error.data.message : downloadError" />
    </template>
    <template v-else>
      <UCard class="w-full max-w-3xl border-2 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]">
        <template #header>
          <h2 class="text-2xl font-bold text-center text-white">Informações do Arquivo</h2>
        </template>

        <div class="space-y-6">
          <div class="flex justify-between items-center p-4 bg-gray-800 rounded-lg">
            <span class="text-gray-300 font-medium text-lg">Tamanho Total:</span>
            <span class="text-green-400 font-bold text-lg">{{ displaySize }} MB</span>
          </div>

          <div class="space-y-2">
            <div class="flex justify-between items-center">
              <span class="text-gray-300 font-medium text-lg">Progresso:</span>
            </div>
            <UProgress v-model="receivedLength" :max="size" color="success" size="lg" status />
            <div class="text-center text-gray-400 text-sm"> {{ displayReceived }} MB de {{ displaySize }} MB</div>
          </div>

          <div class="flex justify-between items-center p-4 bg-gray-800 rounded-lg">
            <span class="text-gray-300 font-medium text-lg">Total de Chunks:</span>
            <span class="text-green-400 font-bold text-lg">{{ chunks.length }}</span>
          </div>

          <div class="flex justify-between items-center p-4 bg-gray-800 rounded-lg">
            <span class="text-gray-300 font-medium text-lg">Média por Chunk:</span>
            <span class="text-green-400 font-bold text-lg">{{ mediaChunck }} KB</span>
          </div>
        </div>
      </UCard>

      <UButton color="success" size="xl" class="px-12 py-3 text-lg font-semibold" @click="download">
        Iniciar Download
      </UButton>

      <div class="flex gap-4">
        <UButton 
        color="warning" size="lg" icon="i-heroicons-pause-20-solid" class="px-8 py-2 text-base font-semibold"
          :disabled="receivedLength === 0" @click="isPause = true"
          >
          Pausar
        </UButton>

        <UButton 
        color="primary" size="lg" icon="i-heroicons-play-20-solid" class="px-8 py-2 text-base font-semibold"
          :disabled="receivedLength === 0 || !isPause" @click="restartDownload">
          Retomar
        </UButton>
      </div>
    </template>
  </div>
</template>


<style></style>