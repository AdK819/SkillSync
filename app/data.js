
const names = [
    "Rahul Sharma", "Priya Patel", "Amit Kumar", "Sneha Gupta", "Vikas Singh",
    "Anjali Reddy", "Rohan Verma", "Kavya Iyer", "Arjun Nair", "Pooja Mehta",
    "Karan Joshi", "Divya Krishnan", "Sanjay Desai", "Neha Kapoor", "Vikram Rao",
    "Ritu Malhotra", "Aditya Bansal", "Simran Kaur", "Manish Tiwari", "Meera Joshi",
    "Varun Chopra", "Isha Malhotra", "Nikhil Arora", "Tanvi Shah", "Rajiv Saxena",
    "Aarav Patel", "Fatima Khan", "Zainab Ali", "Vihaan Das", "Myra Singh",
    "Ishaan Gupta", "Diya Sharma", "Kabir Mehta", "Ananya Singh", "Reyansh Kumar"
];

const colors = [
    "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEEAD",
    "#D4A5A5", "#9B59B6", "#3498DB", "#E67E22", "#2ECC71",
    "#F1C40F", "#1ABC9C", "#E74C3C", "#34495E", "#95A5A6"
];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getInitials = (name) => name.split(' ').map(n => n[0]).join('').substring(0, 2);

// EXACT CONFIGURATION AS REQUESTED
const categoryConfig = [
    {
        id: 'fullstack',
        title: 'Full Stack Web Developers',
        count: 6,
        roles: ['MERN Stack Developer', 'Full Stack Engineer', 'Full Stack Architect'],
        skills: ['React', 'Node.js', 'MongoDB', 'Express', 'Next.js', 'Typescript']
    },
    {
        id: 'app',
        title: 'App Developers',
        count: 5,
        roles: ['iOS Developer', 'Android Developer', 'React Native Developer', 'Flutter Developer'],
        skills: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Dart']
    },
    {
        id: 'frontend',
        title: 'Frontend',
        count: 2,
        roles: ['Frontend Developer', 'UI Engineer'],
        skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js', 'Tailwind']
    },
    {
        id: 'backend',
        title: 'Backend',
        count: 3,
        roles: ['Backend Developer', 'System Architect'],
        skills: ['Node.js', 'Python', 'Java', 'PostgreSQL', 'Redis', 'AWS']
    },
    {
        id: 'database',
        title: 'Database',
        count: 3,
        roles: ['Database Administrator', 'SQL Expert', 'MongoDB Certified'],
        skills: ['SQL', 'MongoDB', 'PostgreSQL', 'Oracle', 'Redis', 'Firebase']
    },
    {
        id: 'html',
        title: 'HTML',
        count: 3,
        roles: ['HTML5 Specialist', 'Web Accessibility Expert'],
        skills: ['HTML5', 'Semantic HTML', 'SEO', 'Accessibility', 'W3C Standards']
    },
    {
        id: 'css',
        title: 'CSS',
        count: 2,
        specificRoles: ['CSS3 Expert', 'Tailwind CSS Pro'], // 1 regular, 1 Tailwind
        skills: ['CSS3', 'SASS', 'Tailwind', 'Bootstrap', 'Animations', 'Responsive Design']
    },
    {
        id: 'js',
        title: 'JS',
        count: 3,
        specificRoles: ['React Developer', 'Node.js Developer', 'Node.js Developer'], // 1 React, 2 Node
        skills: ['JavaScript (ES6+)', 'React', 'Node.js', 'TypeScript', 'Testing', 'Webpack']
    },
    {
        id: 'python',
        title: 'Python',
        count: 3,
        roles: ['Python Developer', 'Django Developer', 'AI/ML Engineer'],
        skills: ['Python', 'Django', 'Flask', 'Pandas', 'NumPy', 'TensorFlow']
    }
];


// Deterministic helper
const getDeterministicItem = (arr, seed) => arr[Math.floor(seed % arr.length)];
const getDeterministicInitials = (name) => name.split(' ').map(n => n[0]).join('').substring(0, 2);

let globalOffset = 0; // Simple counter to ensure unique assignments across categories

const generateProfiles = (config) => {
    let profiles = [];

    // Helper to get deterministic skills based on profile index
    const getSkills = (profileIndex) => {
        const uniqueSeed = globalOffset + profileIndex;
        // Rotate skills based on seed
        const skillsPool = config.skills || [];
        const count = 3 + (uniqueSeed % 3); // 3 to 5 skills
        const start = uniqueSeed % skillsPool.length;

        // Create a rotated copy to slice from
        const rotated = [...skillsPool.slice(start), ...skillsPool.slice(0, start)];
        return rotated.slice(0, count);
    };

    if (config.specificRoles) {
        profiles = config.specificRoles.map((role, i) => {
            const seed = globalOffset + i;
            const name = names[seed % names.length];

            return {
                id: `${config.id}-${i}`,
                name,
                nameKey: name + i,
                role,
                initials: getDeterministicInitials(name),
                color: colors[seed % colors.length],
                categoryTitle: config.title,
                skills: getSkills(i),
                github: `https://github.com/${name.toLowerCase().replace(/\s/g, '')}`,
                linkedin: `https://linkedin.com/in/${name.toLowerCase().replace(/\s/g, '')}`
            };
        });
    } else {
        profiles = Array.from({ length: config.count }).map((_, i) => {
            const seed = globalOffset + i;
            const name = names[seed % names.length];

            return {
                id: `${config.id}-${i}`,
                name,
                nameKey: name + i,
                role: config.roles[seed % config.roles.length], // Cycle roles too
                initials: getDeterministicInitials(name),
                color: colors[seed % colors.length],
                categoryTitle: config.title,
                skills: getSkills(i),
                github: `https://github.com/${name.toLowerCase().replace(/\s/g, '')}`,
                linkedin: `https://linkedin.com/in/${name.toLowerCase().replace(/\s/g, '')}`
            };
        });
    }
    // Increment global offset by the number of profiles created in this category
    globalOffset += profiles.length;

    return profiles;
};

// Generate the static data once
const generatedSections = categoryConfig.map(config => ({
    id: config.id,
    title: config.title,
    profiles: generateProfiles(config)
}));

// Create "All Categories" containing EVERYONE
const allProfiles = generatedSections.flatMap(s => s.profiles);
// Ensure uniqueness of IDs if needed, but for display they are fine. 
// We might want to shuffle the "All" view so it's not just ordered by category
const allProfilesShuffled = [...allProfiles].sort(() => 0.5 - Math.random());

const allSection = {
    id: 'all',
    title: 'All Categories',
    profiles: allProfilesShuffled // Contains all 30 profiles
};

const finalSections = [allSection, ...generatedSections];

export const getSections = () => {
    return finalSections;
};

export const getCategoryData = (id) => {
    const section = finalSections.find(s => s.id === id);
    return section || null;
};

export const getProfile = (id) => {
    return allProfiles.find(p => p.id === id);
};
