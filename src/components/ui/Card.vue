<script setup>
import { BsArrowUpRight } from "@kalimahapps/vue-icons";
import "./card.css";

defineProps({
    id: {
        type: Number,
        default: 0,
    },
    _year: {
        type: String,
        default: "",
    },
    _title: {
        type: String,
        default: "",
    },
    _content: {
        type: String,
        default: "",
    },
    _link: {
        type: String,
        default: "",
    },
    _stacks: {
        type: Object,
        default: [],
    },
});
</script>

<template>
    <a
        target="_blank"
        class="hidden lg:block w-full py-3 hover:bg-slate-800/50 px-4 md:px-10 rounded-md hover:shadow-[0px_1px_0px_inset_rgba(148,163,184,0.1)] transition duration-500 ease-in-out _titleffect"
        :href="_link">
        <div
            class="flex flex-wrap flex-col lg:flex-row items-start gap-x-5 gap-y-4">
            <div class="flex-1 md:flex-[0.25] w-full text-left">
                <div
                    class="font-mono tabular-nums text-[12px] font-normal uppercase tracking-wider text-slate-400 pt-1">
                    {{ _year }}
                </div>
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
                        v-for="(lang, index) in _stacks"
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
            <div class="flex-1 md:flex-[0.25] w-full text-left">
                <div
                    class="font-mono tabular-nums text-[12px] font-normal uppercase tracking-wider text-slate-400">
                    {{ _year }}
                </div>
            </div>
            <div class="flex-1 w-full flex flex-col gap-y-2">
                <a :href="_link" target="_blank" rel="noopener noreferrer">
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
                        v-for="(lang, index) in _stacks"
                        :key="index">
                        {{ lang }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
