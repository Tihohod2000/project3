<script setup>
import {ref} from "vue";
import pLimit from "p-limit";

const statistic = {
  count: ref(""),
  delay: ref(""),
  info: ref([]),
  errors: ref(0),
  successfully: ref(0),
  currCount: ref(0),
  limit: ref(""),
  offset: ref(""),
  isLoading: ref(false),
  time: ref(0)
}


function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function onSubmit() {
  if (statistic.isLoading.value) return;

  statistic.isLoading.value = true;

  statistic.info.value = [];
  statistic.errors.value = 0;
  statistic.successfully.value = 0;
  statistic.currCount.value = 0;
  statistic.time.value = 0;

  const startTime = new Date();

  const total = Number(statistic.count.value) || 1;
  const pause = Number(statistic.delay.value) || 0;


  if (pause) {
    for (let i = 1; i <= total; i++) {
      statistic.info.value.push(`Запрос ${i} отправлен...`);

      try {
        // const response = await fetch(`http://backend:8000/items?limit=${statistic.limit.value}&offset=${statistic.offset.value}`);
        const response = await fetch(`http://localhost:8000/items?limit=${statistic.limit.value}&offset=${statistic.offset.value}`);
        const data = await response.json();

        statistic.info.value.push(`Ответ ${i}: ${JSON.stringify(data)}`);
        statistic.successfully.value++;
      } catch (e) {
        statistic.errors.value++;
        statistic.info.value.push(`Ошибка в запросе ${i}: ${e}`);
      }

      statistic.currCount.value++;

      if (i < total) {
        await sleep(pause);
      }

      const endTime = new Date();
      statistic.time.value = endTime - startTime
    }
  } else {
    const limit = pLimit(1300);
    // const limit = pLimit(10300);


    const total = Number(statistic.count.value) || 1;


    const requests = Array.from({length: total}, (_, i) => i + 1); // [1, 2, ..., total]

    const promises = requests.map((i) =>
        limit(async () => {
          statistic.info.value.push(`Запрос ${i} отправлен...`);

          try {
            // const response = await fetch(`http://backend:8000/items?limit=${statistic.limit.value}&offset=${statistic.offset.value}`);
            const response = await fetch(`http://localhost:8000/items?limit=${statistic.limit.value}&offset=${statistic.offset.value}`);
            const data = await response.json();

            statistic.info.value.push(`Ответ ${i}: ${JSON.stringify(data)}`);
            statistic.successfully.value++;
          } catch (e) {
            statistic.errors.value++;
            statistic.info.value.push(`Ошибка в запросе ${i}: ${e}`);
          }

          statistic.currCount.value++;
          const endTime = new Date();

          statistic.time.value = endTime - startTime
        })
    );

    await Promise.all(promises)
  }


  console.log(statistic)
  console.log(total)

  statistic.isLoading.value = false;

  statistic.info.value.push("Готово!");
}
</script>

<template>
  <main>
    <form @submit.prevent="onSubmit">
      <input v-model="statistic.count.value" type="number" placeholder="Количество запросов"/>
      <input v-model="statistic.delay.value" type="number" placeholder="Задержка (мс)"/>
      <input v-model="statistic.limit.value" type="text" placeholder="limit"/>
      <input v-model="statistic.offset.value" type="text" placeholder="offset"/>
      <button id="fun" type="submit">Старт нагрузочного теста</button>
    </form>

    <div class="info">
      <div>
        Запросов было отправлено: {{ statistic.currCount.value }}
      </div>
      <div>
        Запросов выполнено успешно: {{ statistic.successfully.value }}
      </div>
      <div>
        Запросов завершилось ошибкой: {{ statistic.errors.value }}
      </div>
      <div>
        Время выполнения: {{ statistic.time.value / 1000 }} с.
      </div>
    </div>
  </main>
</template>

<style scoped>
.info {
  margin-top: 20px;
  padding: 10px;
  background: #f0f0f0;
  color: black;
  border-radius: 8px;
  white-space: pre-wrap;
}
</style>
