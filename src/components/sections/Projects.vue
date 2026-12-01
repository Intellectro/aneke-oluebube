<script setup>
import { computed, useTemplateRef } from "vue";
import { ProjectCard } from "..";
import { useStore } from "vuex";
import { BsArrowRight } from "@kalimahapps/vue-icons";

const store = useStore();

const projects_data = computed(() => store.getters.projectsHandler);

const _controller_ = useTemplateRef("pro-ref-control");

defineExpose({
    _control: _controller_,
});
</script>

<template>
    <div
        ref="pro-ref-control"
        class="flex flex-col gap-y-6 mt-10 md:mt-20 lg:mt-26">
        <div
            class="block font-sans text-[13px] tracking-[0.14em] px-4 md:px-10 uppercase font-semibold md:hidden text-slate-200">
            Projects
        </div>
        <div class="flex flex-col gap-y-2">
            <ProjectCard
                v-for="(projects, index) in projects_data"
                :key="projects.id || index"
                v-bind="projects" />
        </div>
        <div class="px-4 md:px-10 pt-4">
            <router-link
                to="/projects"
                class="group inline-flex items-center gap-x-2 font-display text-[15px] md:text-[16px] font-semibold tracking-tight text-slate-200 hover:text-chip-text transition duration-300 ease-in-out">
                <span
                    class="border-b border-transparent group-hover:border-chip-text pb-0.5 transition duration-300"
                    >View Past Projects</span
                >
                <BsArrowRight
                    class="text-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </router-link>
        </div>
    </div>
</template>
