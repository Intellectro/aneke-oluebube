import { createRouter, createWebHistory } from "vue-router";
import { View, Archive } from "../views";

const SITE_URL = "https://aneke-oluebube.vercel.app";

const routes = [
    {
        path: "/",
        name: "view",
        component: View,
        meta: {
            title: "Aneke Oluebube Samuel (Dev Intellectro) — Full-Stack Developer",
            description:
                "Portfolio of Aneke Oluebube Samuel (Dev Intellectro), a Full-Stack Developer building accessible, high-performance web apps with React, Vue, TypeScript, and Node.js.",
            canonicalPath: "/"
        }
    },
    {
        path: "/projects",
        name: "archive",
        component: Archive,
        meta: {
            title: "Past Projects Archive — Aneke Oluebube Samuel (Dev Intellectro)",
            description:
                "Explore past software engineering projects, AI tools, VTU platforms, and full-stack builds created by Aneke Oluebube Samuel (Dev Intellectro).",
            canonicalPath: "/projects"
        }
    }
];

const router = createRouter({
    routes,
    history: createWebHistory()
});

const setMetaTag = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) {
        el.setAttribute(attr, value);
    }
};

router.afterEach((to) => {
    const title = to.meta?.title || routes[0].meta.title;
    const description = to.meta?.description || routes[0].meta.description;
    const canonicalUrl = `${SITE_URL}${to.meta?.canonicalPath || "/"}`;

    document.title = title;
    setMetaTag('meta[name="title"]', "content", title);
    setMetaTag('meta[name="description"]', "content", description);
    setMetaTag('meta[property="og:title"]', "content", title);
    setMetaTag('meta[property="og:description"]', "content", description);
    setMetaTag('meta[property="og:url"]', "content", canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', "content", title);
    setMetaTag('meta[name="twitter:description"]', "content", description);
    setMetaTag('link[rel="canonical"]', "href", canonicalUrl);
});

export default router;