<script setup lang="ts">
import { computed } from 'vue';
import type { Metric } from '../types/metrics';
import type { Options } from 'highcharts';
import Highcharts from 'highcharts';
import { Chart } from 'highcharts-vue';

const props = defineProps<{
  metric: Metric | null;
}>();

const chartOptions = computed<Options>(() => {
  if (!props.metric) {
    return {
      title: { text: '' },
    };
  }

  return {
    chart: {
      type: 'areaspline',
      height: 260,
    },
    title: {
      text: '',
    },
    xAxis: {
      categories: props.metric.trend.map((point) => String(point.x)),
      tickmarkPlacement: 'on',
      lineColor: '#cbd2e1',
    },
    yAxis: {
      title: { text: '' },
      gridLineColor: '#e5e9f2',
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      shared: true,
      valueDecimals: 0,
    },
    series: [
      {
        type: 'areaspline',
        name: props.metric.name,
        data: props.metric.trend.map((point) => point.y),
        color: '#2e9d43',
        fillOpacity: 0,
        lineWidth: 2,
        marker: {
          enabled: true,
          radius: 4,
          lineWidth: 1,
          lineColor: '#2e9d43',
        },
      },
    ],
    credits: {
      enabled: true,
    },
  };
});
</script>

<template>
  <div class="chart-card">
    <div v-if="metric" class="chart-inner">
      <Chart :options="chartOptions" :highcharts="Highcharts" />
    </div>
  </div>
</template>

<style scoped>
.chart-card {
  background-color: #ffffff;
  padding: 0;
  font-size: 14px;
}

.chart-inner {
  width: 100%;
}


</style>

