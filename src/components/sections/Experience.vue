<script setup>
import { computed, useTemplateRef } from "vue";
import Card from "../ui/Card.vue";
import { useStore } from "vuex";
import { BsArrowUpRight } from "@kalimahapps/vue-icons";

const store = useStore();

const workflow_data = computed(() => store.getters.workflowHandler);

const _controller_ = useTemplateRef("exp-ref-control");

defineExpose({
    _control: _controller_,
});
</script>

<template>
    <div
        ref="exp-ref-control"
        class="flex flex-col gap-y-5 mt-10 md:mt-20 lg:mt-26">
        <div
            class="block font-sans text-[13px] tracking-[0.14em] px-4 md:px-10 uppercase font-semibold md:hidden text-slate-200">
            Experience
        </div>
        <div class="flex flex-col gap-y-2">
            <Card
                v-for="(workflow, index) in workflow_data"
                :key="index"
                v-bind="workflow" />
        </div>
        <div class="px-4 md:px-10 pt-4">
            <a
                href="/updated-resume-intellectro.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="group inline-flex items-center gap-x-2 font-display text-[15px] md:text-[16px] font-semibold tracking-tight text-slate-200 hover:text-chip-text transition duration-300 ease-in-out">
                <span
                    class="border-b border-transparent group-hover:border-chip-text pb-0.5 transition duration-300"
                    >View Full Résumé</span
                >
                <BsArrowUpRight
                    class="text-[16px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
        </div>
    </div>
</template>
