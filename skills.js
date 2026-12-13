const skillCategories = {
    "mobile-development": "Mobile development",
    "backend": "APIs & authentication",
    "tools": "Publishing",
};

const exploredSkillCategories = {
    "game-development-3d": "Game Development & 3D",
    "creative-productivity": "Creative & Productivity",
};

const showSampleSkills = false;

// Optional fields include description, icon, documentationUrl and relatedProjectIds.
const skills = [
    { id: "flutterflow", name: "FlutterFlow", category: "mobile-development", icon: "images/tech/flutterflow.png" },
    { id: "flutter", name: "Flutter", category: "mobile-development", icon: "images/tech/flutter.svg" },
    { id: "git", name: "Git", category: "mobile-development", icon: "images/tech/git.png" },
    { id: "cross-platform", name: "Cross-platform mobile development", category: "mobile-development", icon: "images/tech/icons/cross-platform.svg" },
    { id: "app-state", name: "App State Management", category: "mobile-development", icon: "images/tech/icons/app-state.svg" },
    { id: "debugging", name: "Debugging and application maintenance", category: "mobile-development", icon: "images/tech/icons/debugging.svg" },

    { id: "firebase", name: "Firebase", category: "backend", icon: "images/tech/firebase.png" },
    { id: "laravel-api", name: "Laravel API integration", category: "backend", icon: "images/tech/laravel.png" },
    { id: "google-cloud-oauth", name: "Google Cloud OAuth configuration", category: "backend", icon: "images/tech/google-cloud.png" },
    { id: "google-sign-in", name: "Google Sign-In", category: "backend", icon: "images/tech/google-sign-in.webp" },
    { id: "rest-api", name: "REST API integration", category: "backend", icon: "images/tech/icons/rest-api.svg" },
    { id: "json-mapping", name: "JSON mapping", category: "backend", icon: "images/tech/icons/json.svg" },
    { id: "api-authentication", name: "API authentication", category: "backend", icon: "images/tech/icons/authentication.svg" },
    { id: "bearer-token", name: "Bearer Token authentication", category: "backend", icon: "images/tech/icons/bearer-token.svg" },
    { id: "role-based-access", name: "Role-based access flows", category: "backend", icon: "images/tech/icons/role-access.svg" },

    { id: "google-play-console", name: "Google Play Console", category: "tools", icon: "images/tech/google-play-console.png" },
    { id: "app-store-publishing", name: "App Store Connect", category: "tools", icon: "images/tech/apple.svg" },

    { id: "unreal-engine-4", name: "Unreal Engine 4", category: "game-development-3d", icon: "images/tech/unreal-engine.svg" },
    { id: "unreal-engine-5", name: "Unreal Engine 5", category: "game-development-3d", icon: "images/tech/unreal-engine.svg" },
    { id: "unity", name: "Unity", category: "game-development-3d", icon: "images/tech/unity.svg" },
    { id: "cinema-4d", name: "Cinema 4D", category: "game-development-3d", icon: "images/tech/cinema-4d.svg" },
    { id: "premiere-pro", name: "Adobe Premiere Pro", category: "creative-productivity", icon: "images/tech/premiere-pro.svg" },
];

// Optional capabilities with longer descriptions can still be added here.
const developmentCapabilities = [];
