<script setup>
    import { computed, onMounted } from "vue";
    import { useStore } from "vuex";
    import { ProjectCard } from "../components";
    import { BsArrowLeft } from "@kalimahapps/vue-icons";

    const store = useStore();

    const past_projects = computed(() => store.getters.pastProjectsHandler);

    onMounted(() => {
        store.dispatch("handleShowNav", false);
    });
</script>

<template>
    <div class="min-h-screen w-full py-12 md:py-20 px-2 md:px-10 max-w-5xl mx-auto flex flex-col gap-y-10">
        <div class="px-10 flex flex-col gap-y-4">
            <router-link
                to="/"
                class="group inline-flex items-center gap-x-2 text-[14px] md:text-[15px] font-bold text-chip-text w-fit transition duration-300"
            >
                <BsArrowLeft class="text-[16px] transition-transform duration-300 group-hover:-translate-x-1" />
                <span>Aneke Oluebube Samuel</span>
            </router-link>
            <div class="flex flex-col gap-y-2">
                <h1
                    class="text-[32px] md:text-[44px] font-bold tracking-tight text-slate-200 leading-tight"
                    style="font-family: 'Poppins', sans-serif;"
                >
                    Past Projects
                </h1>
                <p class="text-[14px] md:text-[15.5px] font-medium text-slate-400 max-w-2xl">
                    An archive of earlier products, tools, and full-stack experiments I previously built.
                </p>
            </div>
        </div>

        <div class="flex flex-col gap-y-2">
            <ProjectCard
                v-for="(project, index) in past_projects"
                :key="project.id || index"
                v-bind="project"
            />
        </div>
    </div>
</template>
