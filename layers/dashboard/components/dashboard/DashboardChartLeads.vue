<script setup lang="ts">
const chart = useTemplateRef('chart');
function random() {
  return Math.round(1 + Math.random() * 21);
}
function getData(): ECOption {
  return {
    animation: false,
    tooltip: {
      className: 'echarts-tooltip',
      trigger: 'axis',
    },
    toolbox: {
      show: false,
      feature: {
        dataZoom: {},
        saveAsImage: {},
      },
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    yAxis: {},
    grid: {
      left: '0%',
      right: '3%',
      bottom: '3%',
      top: '4%',
      containLabel: true,
    },
    itemStyle: { borderRadius: 3 },
    // Declare several bar series, each will be mapped
    // to a column of dataset.source by default.
    series: [
      { type: 'line', smooth: 0.4,
        smoothMonotone: 'x',
        data: [random(), random(), random(), random(), random(), random(), random()],
        name: 'Leads nuevos',
        color: '#5470c6',
        symbol: 'none',
      },
      { type: 'line', smooth: 0.4,
        data: [random(), random(), random(), random(), random(), random(), random()],
        name: 'Leads activos',
        color: '#91cc75',
        smoothMonotone: 'x',
        lineStyle: {
          width: 3,
        },
        symbol: 'none',
      },
      { type: 'line', smooth: 0.4,
        data: [random(), random(), random(), random(), random(), random(), random()],
        name: 'Leads descartados',
        color: 'rgba(128, 128, 128, 0.5)',
        lineStyle: {
          width: 3,
        },
        smoothMonotone: 'x',
        symbol: 'none',
      },
    ],
    dataset: {
    },
  };
}

const option = shallowRef(getData());
</script>

<template>
  <UCard
    :ui="{ body: 'p-7 sm:p-7', header: 'px-7 pb-0 pt-7 sm:px-7' }"
    variant="soft"
  >
    <template #header>
      <div>
        <h5 class="mb-1 font-semibold text-xl">
          Congratulations Jonathan
        </h5>
        <p class="mb-1 text-sm">
          You have done 38% more sales
        </p>
        <div class="mt-6 sm:flex">
          <ul class="flex flex-col gap-5">
            <li class="flex gap-4">
              <div class="size-12 bg-success-100 flex items-center justify-center rounded-full">
                <UIcon
                  name="i-fluent-shopping-bag-24-regular"
                  size="24"
                  class="text-success-500"
                />
              </div>
              <div>
                <h6 class="mb-1 font-semibold">
                  64 new orders
                </h6>
                <p class="font-medium text-sm">
                  Processing
                </p>
              </div>
            </li>
            <li class="flex gap-4">
              <div class="size-12 bg-warning-100 flex items-center justify-center rounded-full">
                <UIcon
                  name="i-fluent-shopping-bag-24-regular"
                  size="24"
                  class="text-warning-500"
                />
              </div>
              <div>
                <h6 class="mb-1 font-semibold">
                  64 new orders
                </h6>
                <p class="font-medium text-sm">
                  Processing
                </p>
              </div>
            </li>
            <li class="flex gap-4">
              <div class="size-12 bg-info-100 flex items-center justify-center rounded-full">
                <UIcon
                  name="i-fluent-shopping-bag-24-regular"
                  size="24"
                  class="text-info-500"
                />
              </div>
              <div>
                <h6 class="mb-1 font-semibold">
                  64 new orders
                </h6>
                <p class="font-medium text-sm">
                  Processing
                </p>
              </div>
            </li>
          </ul>
          <img
            class="ml-auto"
            src="https://spike-nuxtjs-pro-main.netlify.app/images/backgrounds/man-working-on-laptop.png"
            alt=""
          >
        </div>
      </div>
    </template>
    <div class="flex justify-between mb-4">
      <p class="text-xl font-semibold">
        Leads
      </p>
    </div>
    <div class="h-96 w-full">
      <ClientOnly>
        <VChart
          ref="chart"
          autoresize
          :option="option"
        />
      </ClientOnly>
    </div>
  </UCard>
</template>
