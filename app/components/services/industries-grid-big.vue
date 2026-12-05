<template>
  <section
    id="branchenerfahrung"
    class="scroll-mt-22 bg-white px-6 pt-22 pb-15 sm:px-10 lg:px-14 lg:pt-24 lg:pb-16"
    aria-labelledby="industries-heading"
  >
    <div class="mb-8 flex items-baseline justify-between gap-6">
      <h2 id="industries-heading" class="text-[clamp(1.75rem,3.7vw,3rem)] leading-[1.1] font-bold tracking-[-0.045em] text-red">
        {{ title }}
      </h2>
      <span class="hidden text-xs tracking-widest whitespace-nowrap text-dark-grey min-[481px]:inline" aria-hidden="true">
        01 — {{ String(items.length).padStart(2, '0') }}
      </span>
    </div>

    <div class="grid grid-cols-1 gap-5 min-[760px]:grid-cols-2 min-[1240px]:grid-cols-3 min-[1240px]:gap-6">
      <services-industry-card
        v-for="(industry, index) in items"
        :key="industry.key"
        :industry="industry"
        :index="index"
        :expanded="expandedKey === industry.key"
        @toggle="expandedKey = expandedKey === industry.key ? null : industry.key"
        @close="expandedKey = null"
      />
    </div>

    <p class="mt-6 text-xs text-dark-grey">
      {{ $t('media.aiImages') }}
    </p>
  </section>
</template>

<script setup lang="ts">
import type { IndustryMomentItem } from '~/utils/industry-art-direction'

defineProps<{ title: string; items: IndustryMomentItem[] }>()
const expandedKey = ref<string | null>(null)
</script>
