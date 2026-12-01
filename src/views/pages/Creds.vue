<script setup>
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import gsap from "gsap";
import { SideScreen } from "../../components";
import { useStore } from "vuex";
import { AnFilledGithub } from "@kalimahapps/vue-icons";
import { AkLinkedinV1Fill } from "@kalimahapps/vue-icons";
import { AnFilledTikTok } from "@kalimahapps/vue-icons";
import { BsWhatsapp } from "@kalimahapps/vue-icons";
import { MdSharpMarkEmailRead } from "@kalimahapps/vue-icons";
import { BsTelephoneOutboundFill } from "@kalimahapps/vue-icons";
import { BsArrowUpRight, BsDownload } from "@kalimahapps/vue-icons";

const utils = ref({
    devName: "Aneke Oluebube Samuel",
    devStack: "Full-Stack Developer",
    devShortNote:
        "I craft accessible, pixel-perfect digital experiences that blend performance, aesthetics, and usability. With a keen eye for detail and a commitment to clean, maintainable code, I build seamless web applications that prioritize both user experience and technical excellence.",
});

const socialLinks = [
    {
        name: "GitHub",
        ariaLabel: "GitHub profile",
        href: "https://github.com/intellectro",
        icon: AnFilledGithub,
        iconClass: "text-[20px]",
    },
    {
        name: "LinkedIn",
        ariaLabel: "LinkedIn profile",
        href: "https://www.linkedin.com/in/dev-ai",
        icon: AkLinkedinV1Fill,
        iconClass: "text-[19px]",
    },
    {
        name: "TikTok",
        ariaLabel: "TikTok profile",
        href: "https://www.tiktok.com/@dev.ai",
        icon: AnFilledTikTok,
        iconClass: "text-[20px]",
    },
    {
        name: "WhatsApp",
        ariaLabel: "Chat on WhatsApp",
        href: "https://wa.me/+2347036616087",
        icon: BsWhatsapp,
        iconClass: "text-[19px]",
    },
    {
        name: "Email",
        ariaLabel: "Send an email",
        href: "mailto:oluebubeaneke247@gmail.com?subject=",
        icon: MdSharpMarkEmailRead,
        iconClass: "text-[19px]",
    },
    {
        name: "Phone",
        ariaLabel: "Call phone number",
        href: "tel:+2347036616087",
        icon: BsTelephoneOutboundFill,
        iconClass: "text-[17px]",
    },
];

const store = useStore();

const routes_data = computed(() => store.getters.routesHandler);
const currentRoute = computed(() => store.getters.showCurrentTag);

const socialsContainerRef = useTemplateRef("socials-container");
let gsapCtx = null;
const cleanups = [];

onMounted(() => {
    const container = socialsContainerRef.value;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    gsapCtx = gsap.context(() => {
        const items = container.querySelectorAll(".social-item");
        const tooltips = container.querySelectorAll(".social-tooltip");

        gsap.set(tooltips, { opacity: 0, y: 6, scale: 0.92 });

        if (!prefersReducedMotion) {
            gsap.from(items, {
                opacity: 0,
                y: 14,
                scale: 0.88,
                duration: 0.5,
                stagger: 0.06,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });
        }

        items.forEach((item) => {
            const link = item.querySelector(".social-link");
            const icon = item.querySelector(".social-icon");
            const tooltip = item.querySelector(".social-tooltip");
            if (!link || !icon || !tooltip) return;

            const showHover = () => {
                if (prefersReducedMotion) {
                    gsap.set(tooltip, { opacity: 1, y: 0, scale: 1 });
                    return;
                }
                gsap.to(link, {
                    y: -3,
                    scale: 1.06,
                    duration: 0.25,
                    ease: "power2.out",
                    overwrite: "auto",
                });
                gsap.to(icon, {
                    scale: 1.12,
                    duration: 0.25,
                    ease: "back.out(2)",
                    overwrite: "auto",
                });
                gsap.to(tooltip, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.22,
                    ease: "power2.out",
                    overwrite: "auto",
                });
            };

            const onPointerMove = (e) => {
                if (prefersReducedMotion || e.pointerType !== "mouse") return;
                const rect = link.getBoundingClientRect();
                const relX = e.clientX - (rect.left + rect.width / 2);
                const relY = e.clientY - (rect.top + rect.height / 2);
                gsap.to(link, {
                    x: relX * 0.26,
                    y: -3 + relY * 0.26,
                    duration: 0.25,
                    ease: "power2.out",
                    overwrite: "auto",
                });
            };

            const hideHover = () => {
                if (prefersReducedMotion) {
                    gsap.set(tooltip, { opacity: 0, y: 6, scale: 0.92 });
                    return;
                }
                gsap.to(link, {
                    x: 0,
                    y: 0,
                    scale: 1,
                    duration: 0.45,
                    ease: "elastic.out(1, 0.5)",
                    overwrite: "auto",
                });
                gsap.to(icon, {
                    scale: 1,
                    duration: 0.25,
                    ease: "power2.out",
                    overwrite: "auto",
                });
                gsap.to(tooltip, {
                    opacity: 0,
                    y: 6,
                    scale: 0.92,
                    duration: 0.18,
                    ease: "power2.in",
                    overwrite: "auto",
                });
            };

            link.addEventListener("pointerenter", showHover);
            link.addEventListener("pointermove", onPointerMove);
            link.addEventListener("pointerleave", hideHover);
            link.addEventListener("focusin", showHover);
            link.addEventListener("focusout", hideHover);

            cleanups.push(() => {
                link.removeEventListener("pointerenter", showHover);
                link.removeEventListener("pointermove", onPointerMove);
                link.removeEventListener("pointerleave", hideHover);
                link.removeEventListener("focusin", showHover);
                link.removeEventListener("focusout", hideHover);
            });
        });
    }, container);
});

onBeforeUnmount(() => {
    cleanups.forEach((fn) => fn());
    gsapCtx?.revert();
});
</script>

<template>
    <SideScreen class="flex-1 md:flex-[0.5] py-10 md:pt-20 md:pb-8">
        <div class="h-full flex flex-col gap-y-2 md:gap-y-10 px-4 md:px-10">
            <div class="flex flex-col gap-y-5">
                <div
                    class="flex flex-col leading-tight gap-y-[13px] text-slate-200">
                    <h1
                        class="font-display text-[36px] md:text-[44px] font-bold text-pretty tracking-[-0.03em] leading-[1.08] text-slate-100">
                        {{ utils.devName }}
                    </h1>
                    <h2
                        class="font-sans text-[15px] md:text-[17px] font-medium tracking-tight text-slate-300">
                        {{ utils.devStack }}
                    </h2>
                </div>
                <p
                    class="text-[15px] md:text-[15.5px] font-normal leading-relaxed text-slate-400 text-pretty"
                    v-html="utils.devShortNote" />
            </div>
            <div class="flex flex-col gap-y-8">
                <div class="flex flex-col gap-y-3">
                    <div
                        class="hidden md:flex items-center gap-x-2"
                        v-for="(_route, index) in routes_data"
                        :key="index">
                        <div
                            :class="[
                                'h-[1.5px] transition-all duration-700 ease-linear',
                                _route._name == currentRoute
                                    ? 'w-[65px] bg-slate-200'
                                    : 'w-[25px] bg-slate-400',
                            ]"></div>
                        <div
                            :class="[
                                'font-sans tracking-[0.14em] transition duration-300 ease-linear uppercase',
                                _route._name == currentRoute
                                    ? 'text-slate-100 text-[12.5px] font-semibold'
                                    : 'text-slate-400 text-[11.5px] font-medium',
                            ]">
                            {{ _route._name }}
                        </div>
                    </div>
                </div>
                <div
                    ref="socials-container"
                    class="flex flex-wrap items-center gap-2.5 pt-1">
                    <div
                        v-for="social in socialLinks"
                        :key="social.name"
                        class="social-item relative">
                        <a
                            :href="social.href"
                            :aria-label="social.ariaLabel"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="social-link relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-800/45 text-slate-300 transition-colors duration-200 hover:border-chip-text/50 hover:bg-chip-box/80 hover:text-chip-text hover:shadow-[0_0_20px_-4px_rgba(91,227,206,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chip-text/60">
                            <component
                                :is="social.icon"
                                :class="['social-icon', social.iconClass]" />
                            <span
                                class="social-tooltip pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700/80 bg-slate-900/95 px-2.5 py-1 text-[11px] font-medium tracking-tight text-slate-100 shadow-lg">
                                {{ social.name }}
                            </span>
                        </a>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-3 pt-1">
                    <a
                        href="/updated-resume-intellectro.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="group inline-flex items-center gap-x-2 px-4 py-2 rounded-full bg-chip-box text-chip-text border border-chip-text/30 hover:bg-chip-text hover:text-primary-main font-sans text-[13px] font-medium tracking-tight transition duration-300 ease-in-out">
                        <span>View Résumé</span>
                        <BsArrowUpRight
                            class="text-[14px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <a
                        href="/updated-resume-intellectro.pdf"
                        download="Oluebube-Aneke-Samuel-Resume.pdf"
                        aria-label="Download résumé PDF"
                        class="inline-flex items-center gap-x-1.5 px-3.5 py-2 rounded-full border border-slate-700 hover:border-chip-text/50 text-slate-300 hover:text-chip-text font-sans text-[13px] font-medium tracking-tight transition duration-300 ease-in-out">
                        <BsDownload class="text-[13px]" />
                        <span>Download PDF</span>
                    </a>
                </div>
            </div>
        </div>
    </SideScreen>
</template>
