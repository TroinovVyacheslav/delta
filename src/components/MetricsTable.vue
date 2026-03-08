<script setup lang="ts">
import type { Metric } from '../types/metrics';
import MetricsChart from './MetricsChart.vue';

const props = defineProps<{
  metrics: Metric[];
  selectedMetricId: string | null;
}>();

const emit = defineEmits<{
  'row-click': [id: string];
}>();
const formatNumber = (value: number): string =>
  value.toLocaleString('ru-RU');

const handleRowClick = (id: string) => {
  emit('row-click', id);
};

const getChangeClass = (value: number) => {
  if(value === 0) return {};
  if (value > 0) return {'cell-positive':true};
  return {'cell-negative':true};
};
</script>

<template>
  <table class="metrics-table">
    <thead>
      <tr>
        <th class="col-name">Показатель</th>
        <th class="col-current-day">Текущий день</th>
        <th class="col-yesterday">Вчера</th>
        <th class="col-current-week">Этот день недели</th>
      </tr>
    </thead>
    <tbody>
      <template v-for="metric in props.metrics" :key="metric.id">
        <tr
          :class="[
            'metrics-row',
            { 'metrics-row--selected': metric.id === props.selectedMetricId },
          ]"
          @click="handleRowClick(metric.id)"
        >
          <td class="col-name">
            {{ metric.name }}
          </td>
          <td class="col-current-day">{{ formatNumber(metric.currentDay) }}</td>
          <td class="cell-yesterday col-yesterday" :class="getChangeClass(metric.changePercent)">
            <span>{{ formatNumber(metric.yesterday) }}</span>
            <span class="cell-yesterday__change">
              {{ metric.changePercent }}%
            </span>
          </td>
          <td :class="{ 'week-main': metric.id === 'revenue',...getChangeClass(metric.currentDay - metric.weekDay) }" class="col-current-week">
            {{ formatNumber(metric.weekDay) }}
          </td>
        </tr>
        <tr
          v-if="metric.id === props.selectedMetricId"
          class="chart-row"
        >
          <td colspan="4" class="chart-cell">
            <MetricsChart :metric="metric" />
          </td>
        </tr>
      </template>
    </tbody>
  </table>
</template>

<style scoped lang="scss">
.metrics-table {
  border-spacing: 4px 4px;
  width: 760px;
  font-size: 14px;
  background-color: white;

  & td,& th {
    background: var(--td-gray);
    padding: 8px 12px;
    text-align: left;
  }
  & .col-name {
    max-width: 275px;
    width: 225px;
  }
  & td.col-current-day ,
  & td.col-yesterday ,
  & td.col-current-week  {
      text-align: right;

  }
  & .metrics-row {
    cursor: pointer;
    transition: background-color 10.15s ease;

    &.metrics-row--selected {
      font-weight: 600;
    }
  }
  & .cell-yesterday__change {
    padding: 2px 6px;
    border-radius: 3px;
    font-size: 12px;
  }
  & .cell-positive {
    background-color: var(--td-green);
    & .cell-yesterday__change {
      color: var(--text-green);
    }
    font-weight: 600;
  }

  & .cell-negative {
    background-color: var(--td-red);
    & .cell-yesterday__change {
      color: var(--text-red);
    }
    font-weight: 600;
  }
  & .col-current-day {
    background: var(--td-blue);
    max-width: 100px;
    width: 100px;

  }
  & .col-yesterday {
    max-width: 100px;
    width: 100px;
  }
  & .col-current-week {
    max-width: 120px;
    width: 130px;
  }
  & thead tr th {
    text-align: center ;
  }
}
</style>
