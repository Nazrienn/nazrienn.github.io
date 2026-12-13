const projectCategories = {
    "mobile-apps": "Mobile Apps",
    "game-development": "Game Development",
    "level-design": "Level Design",
    "3d-modelling": "3D Modelling",
    "web-development": "Web Development",
    "ui-ux-design": "UI/UX Design",
    "video-media": "Video & Media",
    others: "Others",
};

const showSampleProjects = false;

// Store exports use the same height. Each preview file has a matching -thumb.webp file.
function playStoreScreenshots(folder, width, images) {
    const directory = `images/projects/${folder}`;
    return images.map(({ file, title, alt }) => ({
        src: `${directory}/${file}.webp`,
        thumbnail: `${directory}/${file}-thumb.webp`,
        title,
        alt,
        orientation: "portrait",
        width,
        height: 1440,
    }));
}

// Keep IDs stable. Use generic project titles until public names are approved.
// Add approved project media to images/projects/ and videos/projects/.
// Optional case study fields and media formats are documented in README.md.
const projects = [
    {
        id: "university-student-application",
        title: "UniSIRAJ iStudent",
        category: "mobile-apps",
        description: "UniSIRAJ’s student app for lecture schedules, academic records, exam results, and campus updates.",
        overview: "Students can check lecture times and venues, review their personal and academic information, and follow campus activities. The app includes notifications for schedule changes, assignments, events, and announcements.",
        platform: ["Android", "iOS"],
        contributions: [
            "Built mobile app interfaces and app-side workflows.",
            "Worked on examination results, student records and timetable views.",
            "Implemented a QR attendance workflow.",
            "Integrated REST APIs and mapped JSON responses to app data.",
        ],
        technologies: ["FlutterFlow", "Laravel REST API"],
        appIcon: {
            src: "images/projects/unisiraj-istudent/logo.webp",
            width: 512,
            height: 512,
        },
        galleryImages: playStoreScreenshots("unisiraj-istudent", 663, [
            {
                file: "dashboard",
                title: "Campus dashboard",
                alt: "Student overview and campus notices on a phone and tablet",
            },
            {
                file: "login",
                title: "Student login",
                alt: "Sign-in form with matric number, password, and language options",
            },
            {
                file: "sidebar",
                title: "Quick-access menu",
                alt: "Sidebar menu with student, academic, and activity shortcuts",
            },
            {
                file: "timetable",
                title: "Lecture timetable",
                alt: "Weekday tabs and lecture listings with venues and times",
            },
            {
                file: "exam-results",
                title: "Exam results",
                alt: "Semester selector, GPA summary, and a list of course grades",
            },
        ]),
        appStoreUrl: "https://apps.apple.com/my/app/unisiraj-istudent/id6745005758",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=my.edu.kuips.istudent&hl=en",
        order: 10,
    },
    {
        id: "travel-resort-application",
        title: "Experience Jerai Hill",
        category: "mobile-apps",
        description: "A travel app for exploring the Jerai region, booking hotel stays, and finding local attractions.",
        overview: "Travellers can browse rooms at The Jerai Hill Resort and other Jerai hotels, reserve feeder van transport, and explore activities, dining options, and promotions in the area.",
        platform: ["Android", "iOS"],
        contributions: [
            "Worked on resort reservations and customer service features.",
            "Built app-side booking and product purchasing workflows.",
            "Integrated payment and voucher workflows through backend APIs.",
            "Implemented QR code scanning for ticket validation.",
        ],
        technologies: ["FlutterFlow", "Laravel REST API"],
        appIcon: {
            src: "images/projects/experience-jerai-hill/logo.webp",
            width: 512,
            height: 512,
        },
        galleryImages: playStoreScreenshots("experience-jerai-hill", 649, [
            {
                file: "attractions",
                title: "Local attractions",
                alt: "Attractions including Jerai Hill Strawberry Farm and Jerai Sky View",
            },
            {
                file: "hotels",
                title: "Hotel listings",
                alt: "Hotel photos, locations, and starting rates",
            },
            {
                file: "login",
                title: "App login",
                alt: "Login form with email, password, and social sign-in options",
            },
            {
                file: "home",
                title: "Travel dashboard",
                alt: "Home screen with travel shortcuts, promotions, and attractions",
            },
            {
                file: "packages",
                title: "Tour packages",
                alt: "Tour listings grouped into nature trips and seasonal packages",
            },
            {
                file: "promotions",
                title: "Promotions",
                alt: "Hotel, dining, and activity promotions",
            },
            {
                file: "room-detail",
                title: "Room details",
                alt: "Family Grand Suite photo, rates, amenities, and booking controls",
            },
            {
                file: "rooms",
                title: "Room options",
                alt: "Hotel room photos and rates for the available room types",
            },
        ]),
        appStoreUrl: "https://apps.apple.com/my/app/experience-jerai-hill/id6742806817",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.pknk.experiencejeraihill&hl=en",
        order: 20,
    },
    {
        id: "university-student-staff-application",
        title: "ASWARA Mobile App",
        category: "mobile-apps",
        description: "A campus app for ASWARA students, staff, and guests to access academic information and campus services.",
        overview: "Students can view timetables and results, check outstanding fees, and record attendance by scanning a QR code. Staff can manage attendance, reserve rooms, and submit training requests or complaints. Guests can browse programmes and campus updates.",
        platform: ["Android", "iOS"],
        contributions: [
            "Worked on student, staff and guest modules.",
            "Worked on results, timetables, attendance and outstanding fees.",
            "Contributed to staff attendance, classroom booking, e-training and complaints features.",
        ],
        technologies: ["FlutterFlow", "Laravel REST API"],
        appIcon: {
            src: "images/projects/aswara-mobile-app/logo.webp",
            width: 512,
            height: 512,
        },
        galleryImages: playStoreScreenshots("aswara-mobile-app", 664, [
            {
                file: "login",
                title: "App login",
                alt: "Login screen with email, Google sign-in, and guest access options",
            },
            {
                file: "dashboard",
                title: "Campus dashboard",
                alt: "Student and staff dashboards with campus shortcuts and announcements",
            },
            {
                file: "timetable",
                title: "Lecture timetable",
                alt: "Weekday tabs and class cards with course names and times",
            },
            {
                file: "exam-results",
                title: "Exam results",
                alt: "Semester selector, GPA summary, and course grades",
            },
            {
                file: "exam-schedule",
                title: "Exam schedule",
                alt: "Exam calendar and cards with exam times and rooms",
            },
        ]),
        appStoreUrl: "https://apps.apple.com/my/app/aswara-mobile-app/id6758643807",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.amtis.aswaramobileapp",
        order: 30,
    },
    {
        id: "final-year-game-project",
        title: "Final Year Game Project",
        category: "game-development",
        group: "diploma",
        projectType: "Academic project",
        description: "My final-year project for the Diploma in Game Design.",
        overview: "",
        contributions: [],
        technologies: [],
        coverImage: null,
        poster: {
            src: "images/projects/final-year-game-project/poster/Poster FYP.jpg",
            preview: "images/projects/final-year-game-project/poster/poster-preview.webp",
            alt: "Final Year Game Project poster",
        },
        screenshotPlaceholders: 3,
        galleryImages: [
            {
                src: "images/projects/final-year-game-project/screenshots/web/gameplay-01.webp",
                thumbnail: "images/projects/final-year-game-project/screenshots/web/gameplay-01-thumb.webp",
                title: "Main menu",
                alt: "Harquez main menu with Play, Options and Quit over a village scene",
                orientation: "landscape",
                width: 1920,
                height: 1051,
            },
            {
                src: "images/projects/final-year-game-project/screenshots/web/gameplay-02.webp",
                thumbnail: "images/projects/final-year-game-project/screenshots/web/gameplay-02-thumb.webp",
                title: "Title screen",
                alt: "Harquez title card over a torchlit path through the village",
                orientation: "landscape",
                width: 1920,
                height: 1051,
            },
            {
                src: "images/projects/final-year-game-project/screenshots/web/gameplay-03.webp",
                thumbnail: "images/projects/final-year-game-project/screenshots/web/gameplay-03-thumb.webp",
                title: "Village path",
                alt: "Third-person view of the player on a path between village houses",
                orientation: "landscape",
                width: 1920,
                height: 1083,
            },
            {
                src: "images/projects/final-year-game-project/screenshots/web/gameplay-04.webp",
                thumbnail: "images/projects/final-year-game-project/screenshots/web/gameplay-04-thumb.webp",
                title: "Stone walkway encounter",
                alt: "The player and enemies on a stone walkway lined with hanging banners",
                orientation: "landscape",
                width: 1920,
                height: 1079,
            },
            {
                src: "images/projects/final-year-game-project/screenshots/web/gameplay-05.webp",
                thumbnail: "images/projects/final-year-game-project/screenshots/web/gameplay-05-thumb.webp",
                title: "Forest encounter",
                alt: "The player faces an enemy on a path between trees",
                orientation: "landscape",
                width: 1920,
                height: 1078,
            },
            {
                src: "images/projects/final-year-game-project/screenshots/web/gameplay-06.webp",
                thumbnail: "images/projects/final-year-game-project/screenshots/web/gameplay-06-thumb.webp",
                title: "Castle entrance sign",
                alt: "The player stands beside a wooden sign pointing to the castle entrance",
                orientation: "landscape",
                width: 1920,
                height: 1081,
            },
            {
                src: "images/projects/final-year-game-project/screenshots/web/gameplay-07.webp",
                thumbnail: "images/projects/final-year-game-project/screenshots/web/gameplay-07-thumb.webp",
                title: "Castle courtyard",
                alt: "The player approaches a lit statue in a stone courtyard",
                orientation: "landscape",
                width: 1920,
                height: 1079,
            },
        ],
        videos: [
            {
                type: "drive",
                src: "https://drive.google.com/file/d/1E33cEXMlQRgOIRK9HUJA7T1GK1plWUlv/view?usp=drive_link",
            },
        ],
        order: 40,
    },
    {
        id: "3d-modelling-collection",
        title: "3D Modelling Collection",
        category: "3d-modelling",
        group: "diploma",
        projectType: "Academic project",
        description: "A collection of 3D renders and wireframes from my Diploma in Game Design.",
        videoTitle: "Video",
        videoLayout: "expandable",
        videos: [
            {
                type: "mp4",
                src: "videos/projects/3d-modelling-collection/House in the middle of sea.mp4",
                title: "House in the Middle of the Sea",
                poster: "images/projects/3d-modelling-collection/house-at-sea.webp",
                duration: "0:23",
            },
        ],
        order: 50,
    },
    {
        id: "unreal-engine",
        title: "Unreal Engine",
        category: "level-design",
        group: "diploma",
        projectType: "Academic project",
        description: "An Unreal Engine level design project from my Diploma in Game Design.",
        appIcon: { src: "images/tech/unreal-engine.svg", width: 24, height: 24 },
        videoTitle: "Video",
        videoPlaceholder: "Level design video coming soon.",
        videoLayout: "expandable",
        videos: [
            {
                type: "mp4",
                src: "videos/projects/unreal-engine/Nazrin(Project).mp4",
                title: "Level Design Project",
                poster: "images/projects/unreal-engine/level-design-project.webp",
                duration: "0:50",
            },
            {
                type: "mp4",
                src: "videos/projects/unreal-engine/Assignment 2(Nazrin).mp4",
                title: "Assignment 2",
                poster: "images/projects/unreal-engine/assignment-2.webp",
                duration: "0:05",
            },
        ],
        order: 60,
    },
];

// 3D models use { id, title, description, images: [], wireframes: [] }.
// Both image lists accept the same paths and image objects as galleryImages.
const modellingProjects = [];
