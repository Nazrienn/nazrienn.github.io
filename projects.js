const projectCategories = {
    "mobile-apps": "Mobile Apps",
    "game-development": "Game Development",
    "web-development": "Web Development",
    "ui-ux-design": "UI/UX Design",
    "video-media": "Video & Media",
    others: "Others",
};

const showSampleProjects = false;

// Keep IDs stable. Use generic project titles until public names are approved.
// Add approved project media to images/projects/ and videos/projects/.
// Optional case study fields and media formats are documented in README.md.
const projects = [
    {
        id: "university-student-application",
        title: "University Student Application",
        category: "mobile-apps",
        description: "Student-facing mobile interfaces for academic records, timetables and attendance.",
        contributions: [
            "Built mobile app interfaces and app-side workflows.",
            "Worked on examination results, student records and timetable views.",
            "Implemented a QR attendance workflow.",
            "Integrated REST APIs and mapped JSON responses to app data.",
        ],
        technologies: ["FlutterFlow", "REST API"],
        order: 10,
    },
    {
        id: "travel-resort-application",
        title: "Travel & Resort Application",
        category: "mobile-apps",
        description: "Mobile workflows for resort reservations, customer services and ticket validation.",
        contributions: [
            "Worked on resort reservations and customer service features.",
            "Built app-side booking and product purchasing workflows.",
            "Integrated payment and voucher workflows through backend APIs.",
            "Implemented QR code scanning for ticket validation.",
        ],
        technologies: ["FlutterFlow", "REST API"],
        order: 20,
    },
    {
        id: "university-student-staff-application",
        title: "University Student & Staff Application",
        category: "mobile-apps",
        description: "Mobile features for university students, staff and guests.",
        contributions: [
            "Worked on student, staff and guest modules.",
            "Worked on results, timetables, attendance and outstanding fees.",
            "Contributed to staff attendance, classroom booking, e-training and complaints features.",
        ],
        technologies: ["FlutterFlow", "REST API"],
        order: 30,
    },
    {
        id: "final-year-game-project",
        title: "Final Year Game Project",
        category: "game-development",
        projectType: "Academic project",
        description: "My final-year project for the Diploma in Game Design.",
        overview: "",
        contributions: [],
        technologies: [],
        coverImage: null,
        galleryImages: [],
        videos: [],
        order: 40,
    },
];

// 3D models use { id, title, description, images: [], wireframes: [] }.
// Both image lists accept the same paths and image objects as galleryImages.
const modellingProjects = [];
