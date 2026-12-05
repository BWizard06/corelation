<template>
  <article
    class="group/industry relative isolate min-h-[340px] overflow-hidden rounded-xl bg-[#f3f4f2]"
    :data-industry="industry.key"
    :aria-labelledby="`${id}-title`"
  >
    <img
      :src="`/media/industries/${industry.key}.webp`"
      alt=""
      class="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 motion-reduce:transition-none"
      :class="[expanded ? 'opacity-[0.08]' : 'opacity-100', industry.key === 'energy' ? 'origin-top scale-120' : '']"
      width="1280"
      height="720"
      loading="lazy"
      decoding="async"
      draggable="false"
    />
    <div
      class="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,30,35,0.65)_0%,rgba(21,30,35,0.1)_30%,rgba(21,30,35,0.6)_58%,rgba(16,25,32,0.9)_100%)] transition-opacity duration-300 motion-reduce:transition-none"
      :class="expanded ? 'opacity-0' : 'opacity-100'"
    />

    <div class="absolute inset-x-6 top-6 z-10 transition-colors duration-300 motion-reduce:transition-none" :class="expanded ? 'text-black' : 'text-white'">
      <span class="mb-2.5 block text-xs tracking-[0.16em] opacity-75" aria-hidden="true">
        {{ String(index + 1).padStart(2, '0') }}
      </span>
      <h3 :id="`${id}-title`" class="text-[clamp(1.75rem,2.25vw,2.125rem)] leading-[1.1] font-medium tracking-[-0.035em]">
        {{ industry.title }}
      </h3>
    </div>

    <div
      class="pointer-events-none absolute inset-x-0 bottom-12 h-[46%] transition-opacity duration-200 motion-reduce:transition-none"
      :class="expanded ? 'invisible opacity-0' : 'visible opacity-100'"
      :aria-hidden="expanded"
      data-industry-journey
    >
      <svg class="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true">
        <path :d="art.path" class="fill-none stroke-[#14202c]/35 stroke-[4px]" vector-effect="non-scaling-stroke" stroke-linecap="round" />
        <path :d="art.path" class="fill-none stroke-white/65 stroke-[1.5px]" vector-effect="non-scaling-stroke" stroke-linecap="round" />
        <path
          :d="art.path"
          :stroke="art.accent"
          class="fill-none stroke-[2.5px] transition-[clip-path] duration-700 ease-out [clip-path:inset(0_100%_0_0)] group-hover/industry:[clip-path:inset(0)] group-has-[:focus-visible]/industry:[clip-path:inset(0)] motion-reduce:transition-none [@media(hover:none)]:[clip-path:inset(0)]"
          vector-effect="non-scaling-stroke"
          stroke-linecap="round"
          data-industry-line-color
        />
      </svg>
      <ol class="absolute inset-0 m-0 h-full w-full list-none p-0">
        <li
          v-for="(point, pointIndex) in art.points"
          :key="pointIndex"
          class="absolute"
          :style="{ left: `${point.x / 6}%`, top: `${point.y / 2.2}%` }"
        >
          <svg class="absolute size-5 -translate-x-1/2 -translate-y-1/2 overflow-visible" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="9" :fill="art.accent" opacity="0.18" />
            <circle cx="10" cy="10" r="4.5" :fill="art.accent" stroke="white" stroke-width="1.3" />
          </svg>
          <span
            class="absolute block text-[15px] leading-tight font-semibold whitespace-nowrap text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.8)] min-[1440px]:text-base"
            :class="[
              pointIndex % 2 === (industry.key === 'energy' ? 1 : 0) ? 'top-5' : 'bottom-5',
              pointIndex === 0 ? '-left-1.5' : pointIndex === 3 ? 'left-1.5 -translate-x-full' : 'left-0 -translate-x-1/2'
            ]"
            data-industry-moment
          >{{ industry.moments?.[pointIndex] }}</span>
        </li>
      </ol>
    </div>

    <div
      :id="`${id}-description`"
      class="relative z-10 px-6 pt-28 pb-16 transition-opacity duration-300 motion-reduce:transition-none"
      :class="expanded ? 'visible opacity-100' : 'invisible opacity-0'"
      :aria-hidden="!expanded"
    >
      <p class="text-base leading-relaxed font-medium text-black min-[1440px]:text-[17px]">
        {{ industry.description }}
      </p>
    </div>

    <button
      type="button"
      class="absolute inset-0 z-20 cursor-pointer rounded-xl text-left outline-none focus-visible:ring-4 focus-visible:ring-red focus-visible:ring-inset"
      :class="expanded ? 'text-red' : 'text-white'"
      :aria-expanded="expanded"
      :aria-controls="`${id}-description`"
      :aria-label="$t(expanded ? 'services.closeDescription' : 'services.showDescription', { title: industry.title })"
      @click="emit('toggle')"
      @keydown.esc.prevent="emit('close')"
    >
      <span class="absolute right-6 bottom-4 flex min-h-7 items-center gap-2 text-xs font-medium">
        {{ $t(expanded ? 'common.close' : 'common.more') }}
        <svg class="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path v-if="expanded" d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          <path v-else d="M4 10h12M10 4v12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </span>
    </button>
  </article>
</template>

<script setup lang="ts">
import { industryArt, type IndustryMomentItem } from '~/utils/industry-art-direction'

const props = defineProps<{ industry: IndustryMomentItem; index: number; expanded: boolean }>()
const emit = defineEmits<{ toggle: []; close: [] }>()
const id = useId()
const art = computed(() => industryArt[props.industry.key] || industryArt.company!)
</script>
