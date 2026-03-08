<script setup lang="ts">
import {ref} from 'vue';
import {metrics} from './data/metrics';
import MetricsTable from './components/MetricsTable.vue';

const selectedMetricId = ref<string | null>(metrics[0]?.id ?? null);

const handleRowClick = (id: string) => {
  selectedMetricId.value = id;
};
</script>

<template>
  <div class="dashboard">
    <h1 class="dashboard__title">Отчет по показателям</h1>
      <div class="dashboard__table">
        <MetricsTable
          :metrics="metrics"
          :selected-metric-id="selectedMetricId"
          @row-click="handleRowClick"
        />
      </div>
    </div>
</template>

<style scoped>
.dashboard {
  max-width: 980px;
  margin: 24px auto;
  padding: 16px 24px 32px;
  background-color: #f2f5f9;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.dashboard__title {
  font-size: 20px;
  margin-bottom: 16px;
}


</style>
