export default {
    routesData: [
        {
            id: 1,
            _name: "about"
        },
        {
            id: 2,
            _name: "experience"
        },
        {
            id: 3,
            _name: "projects"
        }
    ],
    workflow: [
        {
            id: 1,
            _year: "2022 - 2023",
            _title: "Frontend Engineer Co-op, Project manager, DCI",
            _content: "I built and maintained essential components for DCI (Divine Consent Intl)'s frontend, contributing to the entire product’s development. Collaborating closely with another frontend engineer, I focused on implementing and promoting best practices in web accessibility. Though the website is currently inactive due to domain renewal issues, the company plans to restore it soon. This project was my first professional experience, marking a significant milestone in my development journey.",
            _stacks: ["Html", "Css", "Javascript", "Jquery"],
            _link: "https://www.google.com/search?client=firefox-b-d&q=divine+consent+intl"
        },
        {
            id: 2,
            _year: "FEB - NOV 2023",
            _title: "Frontend Engineer Co-op, ASHEFAMU",
            _content: "I collaborated with another frontend engineer to develop this health-focused digital platform, ensuring its responsiveness, interactivity, and credibility. ASHEFAMU, which stands for [Anambra State Health Facilities Accreditation and Management Unit], enables users to book appointments with health specialists or submit inquiries seamlessly. This platform serves the Anambra region, enhancing accessibility to healthcare services. A demo link is available for exploration.",
            _stacks: ["React", "Chakra UI", "Typescript", "REST API"],
            _link: "https://ashefamu.netlify.app"
        },
        {
            id: 3,
            _year: "2023 - 2024",
            _title: "Backend Engineer Co-op, Booking-System",
            _content: "Designed and maintained the backend architecture for the Booking System Dashboard, ensuring scalability and efficiency across the entire product. Worked closely with frontend developers and a product designer to integrate seamless functionality while advocating for best practices in web accessibility and performance.",
            _stacks: ["React", "Express", "MongoDB"],
            _link: "https://booking-admin-six.vercel.app"
        },
        {
            id: 4,
            _year: "2024 - 2025",
            _title: "Lead Engineer, DUAFLOXATTORNEY",
            _content: "I developed this website for an attorney team preparing for an international presentation. Initially, they requested a static site due to time constraints, but I enhanced it with dynamic elements, incorporating backend functionality—primarily on the contact page. The team was highly satisfied with the result and is now considering further expansion of the project.",
            _stacks: ["Html", "Css", "Javascript", "XHR", "PHP"],
            _link: "https://duafloxattorneyslp.com"
        },
        {
            id: 5,
            _year: "2024 - 2025",
            _title: "Lead Engineer, LEGEL CREST & ASSOCIATES",
            _content: "This project was initiated right after **Duaflox Attorneys LP**, when their partner reached out and asked if I could develop their website within just five days. To meet the tight deadline, I leveraged cloning techniques and focused on backend development, particularly the contact page. The team was highly impressed with the final result and appreciated the work.",
            _stacks: ["Html", "Css", "Javascript", "XHR", "PHP"],
            _link: "https://legalcrestandassociates.com"
        },
    ],
    currentTag: {
        _name: "about",
    },
    projects: [
        {
            id: 1,
            _title: "Salesive — Merchant & Admin Dashboard",
            _content: "Salesive is an all-in-one e-commerce and sales automation platform for African SMEs and online merchants. I built and maintained the frontend merchant dashboard and admin dashboard, implementing data-rich tables, server-state caching, and responsive management workflows for orders, inventory, and store operations.",
            _image: "../../assets/images/salesive.svg",
            _link: "https://app.salesive.com",
            _langs: ["ReactJS", "TanStack Query", "TanStack Table", "Shadcn UI"]
        },
        {
            id: 2,
            _title: "Biliik — Digital Utility & VTU Platform",
            _content: "Biliik is a VTU and digital utility platform where users can seamlessly purchase airtime, data bundles, e-SIMs, game vouchers, and more. Built end-to-end with a reactive Vue frontend and an asynchronous Node.js backend powered by Redis and BullMQ job queues for reliable transaction processing.",
            _image: "../../assets/images/biliik.svg",
            _link: "https://biliik.vercel.app",
            _langs: ["VueJS", "Pinia", "ExpressJS", "BullMQ", "Redis", "MongoDB"]
        },
        {
            id: 3,
            _title: "Gyvio — Social Rewards Platform",
            _content: "Gyvio is a social rewards platform where brands pay users for their attention and engagement. I handled core social features including interactive social feeds, comments, and liking flows—combining smooth GSAP animations with responsive client-server state synchronization.",
            _image: "../../assets/images/gyvio.svg",
            _link: "https://gyvio.app",
            _langs: ["ReactJS", "TanStack", "GSAP"]
        },
        {
            id: 4,
            _title: "Clipframe — Browser Video Trimmer & Cropper",
            _content: "Clipframe is a browser-based video utility for trimming videos and clipping borders directly on the client. I engineered the entire project from scratch, combining WebAssembly-powered FFmpeg processing with IntersectionObserver for smooth media playback and editing without server uploads.",
            _image: "../../assets/images/clipframe.svg",
            _link: "https://intellectro-clipframe.vercel.app",
            _langs: ["ReactJS", "IntersectionObserver", "@ffmpeg/core", "@ffmpeg/ffmpeg", "@ffmpeg/utils"]
        },
        {
            id: 5,
            _title: "Medirian — Local Places Discovery App",
            _content: "Medirian helps users discover great spots—such as restaurants, gyms, and local hotspots—within their region. I handled the entire project end-to-end, integrating Google Maps API and Leaflet to deliver interactive regional mapping and effortless place discovery.",
            _image: "../../assets/images/medirian.svg",
            _link: "https://intellectro-medirian.vercel.app",
            _langs: ["ReactJS", "Tailwindcss", "Google Maps API", "Leaflet"]
        },
        {
            id: 6,
            _title: "Vendor — Salesive Client E-Commerce Storefront",
            _content: "Vendor is a custom e-commerce storefront template built within the Salesive ecosystem for a client. I built the entire project end-to-end—implementing responsive product browsing, client-side state management, cached data fetching, and fluid GSAP motion.",
            _image: "../../assets/images/vendor.svg",
            _link: "https://demo.vendor.com.ng",
            _langs: ["ReactJS", "TanStack Query", "React Router", "Zustand", "GSAP"]
        }
    ],
    pastProjects: [
        {
            id: 1,
            _title: "Building a VTU app",
            _content: "SUBZPAY is a VTU app that allows users to buy and sell DATA and AIRTIME, convert AIRTIME into REAL MONEY, purchase GIFT CARD, GAME CPs, E-TOKEN, and much more. I'm still actively working on it and expect to complete it soon.",
            _image: "../../assets/images/subzpay.png",
            _link: "https://github.com/Intellectro/subzpay_landpage",
            _langs: ["Vue", "Vuex", "Tailwindcss", "Expressjs", "MongoDB", "Ionic", "Vue-router", "Zod", "UUID"]
        },
        {
            id: 2,
            _title: "Tech Connect HUB",
            _content: "Tech Connect is the ultimate hub for developers, engineers, and tech enthusiasts to collaborate, share knowledge, and grow their networks. Whether you're looking for job opportunities, mentorship, or a place to showcase your latest project, Tech Connect brings like-minded professionals together.",
            _image: "../../assets/images/techconnect.png",
            _link: "https://tech-connect-hub.vercel.app",
            _langs: ["React", "Typescript", "Tailwindcss", "Express", "MongoDB", "Zod"]
        },
        {
            id: 3,
            _title: "ErrorBreak AI Debugger Tool",
            _content: "ErrorBreak is the ultimate debugging platform for developers. Identify, analyze, and resolve code issues effortlessly with powerful tools designed to simplify troubleshooting and speed up development. Debug smarter, not harder!.",
            _image: "../../assets/images/errorbreak.png",
            _link: "https://errorbreak.vercel.app",
            _langs: ["Vue", "Express", "Vuex", "OpenAI-API", "CodeMirror", "Vue-Router"]
        },
        {
            id: 4,
            _title: "KRACKCO AI Voice Assistant",
            _content: "Krackco is an advanced AI Voice Assistant designed to provide seamless voice interactions, smart automation, and real-time assistance. Whether it's answering queries, managing tasks, or controlling smart devices, Krackco delivers an intuitive and efficient user experience. Unfortunately the repo is hidden, but will be active lil soon",
            _image: "../../assets/images/aiassistant.png",
            _link: "#",
            _langs: ["Typescript", "React", "Tailwindcss", "Style-Component", "Zod", "React-Router", "Redux", "Redux-toolkit", "RASA", "OpenAI API"]
        },
        {
            id: 5,
            _title: "ARTFIC NFT Holder",
            _content: "ARTFIC is an NFT project that delivers EXCLUSIVE, VERITABLE, and UNIQUE ASSETS on the blockchain. From digital art and collectibles to utility-driven tokens, we provide a SEAMLESS and SECURE experience for both creators and collectors.",
            _image: "../../assets/images/artfic.png",
            _link: "https://github.com/Intellectro/artfic-nft",
            _langs: ["Astro", "Tailwindcss", "ExpressJs", "MongoDB", "BcryptJS"]
        },
        {
            id: 6,
            _title: "System Theme Detector",
            _content: "Zyztem Theme Detector [ZTD] is a lightweight tool that detects whether a user's operating system is set to light mode or dark mode. Just basic but nice.",
            _image: "../../assets/images/zyztemtheme.png",
            _link: "https://zyztem-theme-detector.vercel.app",
            _langs: ["Typescript", "ReactJs", "Tailwindcss", "Sonner", "React-Type"]
        }
    ],
    isPhoneView: false,
    showNav: false,
    sectionsOffsets: []
}