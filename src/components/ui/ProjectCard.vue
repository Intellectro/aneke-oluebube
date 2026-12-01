<script setup>
import "./card.css";
import { BsArrowUpRight } from "@kalimahapps/vue-icons";
import {
    salesive,
    biliik,
    gyvio,
    clipframe,
    medirian,
    vendor,
    aiassistant,
    artfic,
    errorbreak,
    subzpay,
    techconnect,
    zyztemtheme,
} from "../../assets";
import { computed } from "vue";

const props = defineProps({
    id: Number,
    _title: String,
    _content: String,
    _image: String,
    _link: String,
    _langs: Array,
});

const imageMap = {
    salesive,
    biliik,
    gyvio,
    clipframe,
    medirian,
    vendor,
    subzpay,
    techconnect,
    errorbreak,
    aiassistant,
    artfic,
    zyztemtheme,
};

const imageKey = computed(() => {
    if (!props._image) return "";
    return props._image.split("/").pop().split(".")[0];
});

const resolvedImage = computed(() => imageMap[imageKey.value] || props._image);

const isCoverFit = computed(() => {
    return (
        imageKey.value === "aiassistant" ||
        (props._image && props._image.endsWith(".svg"))
    );
});

const isExternalLink = computed(() =>
    Boolean(props._link && props._link !== "#"),
);
</script>

<template>
    <a
        :data-pid="id + '-' + imageKey"
        class="hidden lg:block w-full py-3 hover:bg-slate-800/50 px-4 md:px-10 rounded-md hover:shadow-[0px_1px_0px_inset_rgba(148,163,184,0.1)] transition duration-500 ease-in-out _titleffect"
        :href="_link"
        :target="isExternalLink ? '_blank' : undefined"
        :rel="isExternalLink ? 'noopener noreferrer' : undefined">
        <div
            class="flex flex-wrap flex-col lg:flex-row items-start gap-x-5 gap-y-4">
            <div class="flex-1 md:flex-[0.3] w-full text-left">
                <img
                    :class="`w-full h-35 lg:h-20 rounded ${isCoverFit ? 'object-cover' : 'object-scale-down'} object-center aspect-video`"
                    :src="resolvedImage"
                    :alt="imageKey" />
            </div>
            <div class="flex-1 w-full flex flex-col gap-y-2">
                <div
                    class="font-display text-[15px] md:text-[16.5px] font-semibold tracking-[-0.015em] flex items-center gap-x-1 text-slate-100 _title_">
                    <span>{{ _title }}</span> <BsArrowUpRight />
                </div>
                <div
                    class="text-[13.5px] md:text-[14.5px] font-normal leading-relaxed text-slate-400">
                    {{ _content }}
                </div>
                <div class="flex flex-wrap gap-1.5 pt-1">
                    <div
                        class="font-sans py-1 px-3 rounded-full font-medium bg-chip-box text-chip-text text-[12px]"
                        v-for="(lang, index) in _langs"
                        :key="index">
                        {{ lang }}
                    </div>
                </div>
            </div>
        </div>
    </a>
    <div
        class="block lg:hidden w-full py-3 hover:bg-slate-800/50 px-4 md:px-10 rounded-md hover:shadow-[0px_1px_0px_inset_rgba(148,163,184,0.1)] transition duration-500 ease-in-out _titleffect">
        <div
            class="flex flex-wrap flex-col lg:flex-row items-start gap-x-5 gap-y-4">
            <div class="flex-1 md:flex-[0.3] w-full text-left">
                <img
                    :class="`w-full h-35 lg:h-20 rounded ${isCoverFit ? 'object-cover' : 'object-scale-down'} object-center aspect-video`"
                    :src="resolvedImage"
                    :alt="imageKey" />
            </div>
            <div class="flex-1 w-full flex flex-col gap-y-2">
                <a
                    :href="_link"
                    :target="isExternalLink ? '_blank' : undefined"
                    :rel="isExternalLink ? 'noopener noreferrer' : undefined">
                    <div
                        class="font-display text-[15px] md:text-[16.5px] font-semibold tracking-[-0.015em] flex items-center gap-x-1 text-slate-100 _title_">
                        <span>{{ _title }}</span> <BsArrowUpRight />
                    </div>
                </a>
                <div
                    class="text-[13.5px] md:text-[14.5px] font-normal leading-relaxed text-slate-400">
                    {{ _content }}
                </div>
                <div class="flex flex-wrap gap-1.5 pt-1">
                    <div
                        class="font-sans py-1 px-3 rounded-full font-medium bg-chip-box text-chip-text text-[12px]"
                        v-for="(lang, index) in _langs"
                        :key="index">
                        {{ lang }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
