const skillCategories = {
    software: "Software & Platforms",
    "mobile-development": "Mobile development",
    "backend": "APIs & authentication",
    "tools": "Publishing",
};

const showSampleSkills = false;

// Optional fields include description, icon, documentationUrl and relatedProjectIds.
const skills = [
    { id: "flutterflow", name: "FlutterFlow", category: "software", icon: "images/tech/flutterflow.png" },
    { id: "firebase", name: "Firebase", category: "software", icon: "images/tech/firebase.png" },
    { id: "git", name: "Git", category: "software", icon: "images/tech/git.png" },
    { id: "google-cloud-oauth", name: "Google Cloud OAuth configuration", category: "software", icon: "images/tech/google-cloud.png" },
    { id: "laravel-api", name: "Laravel API integration", category: "software", icon: "images/tech/laravel.png" },
    { id: "google-play-console", name: "Google Play Console", category: "software", icon: "images/tech/google-play-console.png" },
    { id: "cross-platform", name: "Cross-platform mobile development", category: "mobile-development" },
    { id: "app-state", name: "App State Management", category: "mobile-development" },
    { id: "debugging", name: "Debugging and application maintenance", category: "mobile-development" },
    { id: "rest-api", name: "REST API integration", category: "backend" },
    { id: "json-mapping", name: "JSON mapping", category: "backend" },
    { id: "api-authentication", name: "API authentication", category: "backend" },
    { id: "google-sign-in", name: "Google Sign-In", category: "backend" },
    { id: "bearer-token", name: "Bearer Token authentication", category: "backend" },
    { id: "role-based-access", name: "Role-based access flows", category: "backend" },
    { id: "app-store-publishing", name: "Apple App Store publishing workflows", category: "tools" },
];

// Optional capabilities with longer descriptions can still be added here.
const developmentCapabilities = [];
