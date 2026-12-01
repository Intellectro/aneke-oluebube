<script setup>
import { useTemplateRef } from "vue";

const _controller_ = useTemplateRef("bio-ref-control");

defineExpose({
    _control: _controller_,
});
</script>

<template>
    <div ref="bio-ref-control" class="flex flex-col gap-y-3 px-4 md:px-10">
        <div
            class="block font-sans text-[13px] tracking-[0.14em] uppercase font-semibold md:hidden text-slate-200">
            About
        </div>
        <div class="flex flex-col gap-y-4">
            <div
                class="text-slate-400 text-[14.5px] text-pretty md:text-[15.5px] font-normal leading-relaxed">
                I'm a skilled software engineer with a passion for developing
                highly dynamic and user-friendly websites. I've a talent for
                crafting seamless, interactive interfaces that prioritize user
                experience, ensuring that visitors can navigate effortlessly
                across different devices. My expertise spans various modern
                frameworks like
                <span class="text-slate-100 font-medium"
                    >React, Vue, Alpine, Astro, Next and Nuxt</span
                >
                on the front end, enabling me to build responsive, fast-loading
                web applications that keep users engaged.
            </div>
            <div
                class="text-slate-400 text-[14.5px] text-pretty md:text-[15.5px] font-normal leading-relaxed">
                Security is a top priority for me, and I ensure to implement
                deep security protocols to protect websites from evolving
                threats. From encryption and secure authentication to defending
                against vulnerabilities like
                <span class="text-slate-100 font-medium">XSS and CSRF</span>, my
                approach ensures the safety of both the site and its users. I
                stay up-to-date with the latest cybersecurity trends and
                integrate these measures to build robust, secure platforms.
            </div>
            <div
                class="text-slate-400 text-[14.5px] text-pretty md:text-[15.5px] font-normal leading-relaxed">
                My proficiency extends beyond the front end, with experience in
                frameworks such as
                <span class="text-slate-100 font-medium"
                    >Laravel, Express, and AdonisJs</span
                >
                on the back end. This allows me to create scalable, efficient
                solutions that handle data management and user authentication
                with ease, while adhering to best practices in code organization
                and architecture. I'm focused on building long-lasting, secure,
                and dynamic applications that provide a powerful user
                experience.
            </div>
        </div>
    </div>
</template>
