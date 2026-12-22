"use strict";

/* ============================================
   STORAGE KEYS & FALLBACKS
   ============================================ */

const STORAGE = {
    THEME: "ig_godavari_theme_v1",
    CURRENT_USER: "ig_godavari_current_user_v3",
    USERS: "ig_godavari_users_v3",
    LOGGED_OUT: "ig_godavari_logged_out_v3",
    POSTS: "ig_godavari_posts_v3",
    SUGGESTIONS: "ig_godavari_suggestions_v3"
};

const FALLBACK_IMG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'>
            <defs>
                <linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'>
                    <stop offset='0%' stop-color='#ff9a3c'/>
                    <stop offset='100%' stop-color='#d32f2f'/>
                </linearGradient>
            </defs>
            <rect width='600' height='600' fill='url(#g)'/>
            <circle cx='300' cy='260' r='58' fill='none' stroke='#fff' stroke-width='6'/>
            <text x='300' y='370' text-anchor='middle' fill='#fff' font-family='sans-serif' font-size='24'>Sankranti Godavari Photo</text>
        </svg>`
    );

const FALLBACK_AVATAR =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'>
            <rect width='120' height='120' rx='60' fill='#262b33'/>
            <circle cx='60' cy='46' r='20' fill='#94a3b8'/>
            <path d='M24 102c8-20 24-28 36-28s28 8 36 28' fill='#94a3b8'/>
        </svg>`
    );

/* ============================================
   SAVED ACCOUNT (ONLY Godavari_ammai SAVED)
   ============================================ */

const DEFAULT_USER = {
    username: "Godavari_ammai",
    fullName: "Godavari Ammai 🌾✨",
    email: "godavari.ammai@example.com",
    avatar: "images/sankranti-4.jpg",
    bio: "Konaseema pilla 🌴 | Sankranti Muggulu, Bhogi Mantalu & Godavari Ruchulu 📸✨ | Rajahmundry 🌊",
    website: "godavarigram.demo/Godavari_ammai",
    followers: 4820,
    following: 318
};

const DEFAULT_SAVED_USERS = [
    {
        ...DEFAULT_USER,
        password: "password123"
    }
];

/* ============================================
   OTHER PROFILES (GIRLS ONLY)
   ============================================ */

const GIRL_PROFILES = [
    {
        username: "ramani_oduri",
        fullName: "Ramani Oduri",
        location: "Amalapuram, Konaseema",
        avatar: "https://randomuser.me/api/portraits/women/12.jpg"
    },
    {
        username: "harsha_oduri",
        fullName: "Harsha Oduri",
        location: "Rajahmundry, Godavari",
        avatar: "https://randomuser.me/api/portraits/women/21.jpg"
    },
    {
        username: "satwika_pangam",
        fullName: "Satwika Pangam",
        location: "Kakinada, East Godavari",
        avatar: "https://randomuser.me/api/portraits/women/26.jpg"
    },
    {
        username: "pavani_addala",
        fullName: "Pavani Addala",
        location: "Bhimavaram, West Godavari",
        avatar: "https://randomuser.me/api/portraits/women/33.jpg"
    },
    {
        username: "srivalli_oduri",
        fullName: "Srivalli Oduri",
        location: "Kovvur, Godavari",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        username: "ramya_anala",
        fullName: "Ramya Anala",
        location: "Tanuku, West Godavari",
        avatar: "https://randomuser.me/api/portraits/women/54.jpg"
    },
    {
        username: "sweety_mutyala",
        fullName: "Sweety Mutyala",
        location: "Palakollu, Godavari",
        avatar: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
        username: "bhargavi_kola",
        fullName: "Bhargavi Kola",
        location: "Narsapur, Godavari",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    }
];

const STORIES_DATA = [
    {
        username: "Godavari_ammai",
        avatar: "images/sankranti-4.jpg",
        location: "Godavari Ghat, Rajahmundry",
        time: "Your story · 15m",
        image: "images/sankranti-4.jpg",
        caption: "Morning steps down the Godavari ghat in pattu saree & mallepoolu 🌸🌊 #GodavariAmmai",
        isOwn: true
    },
    {
        username: "ramani_oduri",
        avatar: GIRL_PROFILES[0].avatar,
        location: GIRL_PROFILES[0].location,
        time: "30m",
        image: "images/sankranti-3.jpg",
        caption: "Bhogi Mantalu glowing bright at 5 AM! Happy Bhogi everyone 🔥🌼"
    },
    {
        username: "harsha_oduri",
        avatar: GIRL_PROFILES[1].avatar,
        location: GIRL_PROFILES[1].location,
        time: "1h",
        image: "images/sankranti-1.jpg",
        caption: "Pongali simmering over clay hearth with sugarcane & marigold garlands 🍚✨"
    },
    {
        username: "satwika_pangam",
        avatar: GIRL_PROFILES[2].avatar,
        location: GIRL_PROFILES[2].location,
        time: "2h",
        image: "images/sankranti-2.jpg",
        caption: "Sankranti morning naivedyam, fresh turmeric & new harvest rice 🙏💛"
    },
    {
        username: "pavani_addala",
        avatar: GIRL_PROFILES[3].avatar,
        location: GIRL_PROFILES[3].location,
        time: "3h",
        image: "images/sankranti-1.jpg",
        caption: "Traditional Sankranti kitchen vibes with jaggery and fresh harvest 🍯🔥"
    },
    {
        username: "srivalli_oduri",
        avatar: GIRL_PROFILES[4].avatar,
        location: GIRL_PROFILES[4].location,
        time: "4h",
        image: "images/sankranti-3.jpg",
        caption: "Colorful painted logs for Bhogi Mantalu in Godavari 🔥🌈"
    },
    {
        username: "ramya_anala",
        avatar: GIRL_PROFILES[5].avatar,
        location: GIRL_PROFILES[5].location,
        time: "5h",
        image: "images/sankranti-2.jpg",
        caption: "Decorated clay pot and jasmine flowers for Pedda Panduga 🌸🙏"
    },
    {
        username: "sweety_mutyala",
        avatar: GIRL_PROFILES[6].avatar,
        location: GIRL_PROFILES[6].location,
        time: "6h",
        image: "images/sankranti-4.jpg",
        caption: "Peaceful Sankranti morning by the Godavari steps 🌴🌊"
    },
    {
        username: "bhargavi_kola",
        avatar: GIRL_PROFILES[7].avatar,
        location: GIRL_PROFILES[7].location,
        time: "7h",
        image: "images/sankranti-1.jpg",
        caption: "Pattu saree, mallepoolu & hot Bellam Pongali 🌸✨"
    }
];

const DEFAULT_POSTS = [
    {
        id: "own-1",
        username: "Godavari_ammai",
        avatar: "images/sankranti-4.jpg",
        location: "Amalapuram, Konaseema",
        time: "25m",
        image: "images/sankranti-1.jpg",
        caption: "Clay pot Bellam Pongali simmering beside marigold garlands & fresh sugarcane 🌾🔥 True Sankranti mornings in Konaseema! #Sankranti #GodavariAmmai #Pongali",
        likes: 2840,
        liked: true,
        saved: true,
        isOwn: true,
        showInFeed: true,
        comments: [
            { username: "ramani_oduri", avatar: GIRL_PROFILES[0].avatar, text: "Enta traditional ga undi andi! Happy Sankranti 🌾✨" },
            { username: "satwika_pangam", avatar: GIRL_PROFILES[2].avatar, text: "Pattu saree & mallepoolu look gorgeous 😍🌸" }
        ]
    },
    {
        id: "own-2",
        username: "Godavari_ammai",
        avatar: "images/sankranti-4.jpg",
        location: "Rajahmundry, East Godavari",
        time: "2h",
        image: "images/sankranti-2.jpg",
        caption: "New harvest rice, fresh turmeric, coconut & flower-decked clay pot for Sankranti puja 🙏💛 May Pedda Panduga bring abundance to every home!",
        likes: 2190,
        liked: false,
        saved: false,
        isOwn: true,
        showInFeed: true,
        comments: [
            { username: "harsha_oduri", avatar: GIRL_PROFILES[1].avatar, text: "So auspicious & peaceful! Happy Sankranti 🌸" },
            { username: "pavani_addala", avatar: GIRL_PROFILES[3].avatar, text: "Sankranti shubhakankshalu! 🙏" }
        ]
    },
    {
        id: "feed-1",
        username: "ramani_oduri",
        avatar: GIRL_PROFILES[0].avatar,
        location: "Konaseema, East Godavari",
        time: "4h",
        image: "images/sankranti-3.jpg",
        caption: "Bhogi Mantalu at dawn! 🔥🌈 Colorful painted logs surrounded by marigold petals — welcoming Sankranti warmth with the whole street in Konaseema!",
        likes: 3120,
        liked: true,
        saved: true,
        isOwn: false,
        showInFeed: true,
        comments: [
            { username: "Godavari_ammai", avatar: "images/sankranti-4.jpg", text: "Bhogi mantalu glow is unbeatable 🔥🌼" },
            { username: "srivalli_oduri", avatar: GIRL_PROFILES[4].avatar, text: "Happy Bhogi Ramani! 🔥💛" }
        ]
    },
    {
        id: "own-3",
        username: "Godavari_ammai",
        avatar: "images/sankranti-4.jpg",
        location: "Godavari Pushkar Ghat, Rajahmundry",
        time: "6h",
        image: "images/sankranti-4.jpg",
        caption: "Walking down the quiet stone ghat steps with jasmine flowers in my hair & lush green trees overhead 🌿🌊✨ #Godavari #Rajahmundry #SankrantiVibes",
        likes: 3645,
        liked: true,
        saved: false,
        isOwn: true,
        showInFeed: true,
        comments: [
            { username: "ramya_anala", avatar: GIRL_PROFILES[5].avatar, text: "Pure Godavari aesthetic! 💚✨" },
            { username: "bhargavi_kola", avatar: GIRL_PROFILES[7].avatar, text: "New DP adirindi! 🌊🌸" }
        ]
    }
];

const DEFAULT_SUGGESTIONS = [
    { username: "ramani_oduri", fullName: "Ramani Oduri", meta: "Followed by harsha_oduri", avatar: GIRL_PROFILES[0].avatar, following: true },
    { username: "harsha_oduri", fullName: "Harsha Oduri", meta: "Followed by srivalli_oduri", avatar: GIRL_PROFILES[1].avatar, following: false },
    { username: "satwika_pangam", fullName: "Satwika Pangam", meta: "Followed by pavani_addala", avatar: GIRL_PROFILES[2].avatar, following: false },
    { username: "pavani_addala", fullName: "Pavani Addala", meta: "Suggested for you", avatar: GIRL_PROFILES[3].avatar, following: false },
    { username: "srivalli_oduri", fullName: "Srivalli Oduri", meta: "Followed by ramya_anala", avatar: GIRL_PROFILES[4].avatar, following: false }
];

const FOLLOWERS_LIST = GIRL_PROFILES.map((g, i) => ({
    username: g.username,
    fullName: g.fullName,
    avatar: g.avatar,
    following: i < 5
}));

const FOLLOWING_LIST = GIRL_PROFILES.map((g) => ({
    username: g.username,
    fullName: g.fullName,
    avatar: g.avatar,
    following: true
}));

const MESSAGES_DATA = [
    { username: "ramani_oduri", avatar: GIRL_PROFILES[0].avatar, text: "Bhogi mantalu ki ready aa? 🔥 · 8m", unread: 2 },
    { username: "harsha_oduri", avatar: GIRL_PROFILES[1].avatar, text: "Bellam pongali super ga vachindi 🌸 · 35m", unread: 1 },
    { username: "satwika_pangam", avatar: GIRL_PROFILES[2].avatar, text: "Happy Sankranti! Muggulu chala bagunnayi · 2h", unread: 2 },
    { username: "pavani_addala", avatar: GIRL_PROFILES[3].avatar, text: "Sankranti photos pampu please 💛 · 4h", unread: 0 },
    { username: "sweety_mutyala", avatar: GIRL_PROFILES[6].avatar, text: "Godavari ghat walk ki veldama? 🌊 · 1d", unread: 0 }
];

const NOTIFICATIONS_DATA = [
    { username: "ramani_oduri", avatar: GIRL_PROFILES[0].avatar, text: "liked your Sankranti Pongali photo · 12m" },
    { username: "satwika_pangam", avatar: GIRL_PROFILES[2].avatar, text: "commented: \"Pattu saree & mallepoolu look gorgeous 😍\" · 28m" },
    { username: "srivalli_oduri", avatar: GIRL_PROFILES[4].avatar, text: "started following Godavari_ammai · 1h" },
    { username: "bhargavi_kola", avatar: GIRL_PROFILES[7].avatar, text: "liked your Godavari Ghat DP · 3h" }
];

const REELS_DATA = [
    {
        username: "Godavari_ammai",
        title: "Bellam Pongali Cooking in Clay Pot 🍚🔥",
        views: "48.2K views · Konaseema",
        image: "images/sankranti-1.jpg"
    },
    {
        username: "ramani_oduri",
        title: "Bhogi Mantalu Dawn Celebration 🔥🌈",
        views: "31.5K views · Amalapuram",
        image: "images/sankranti-3.jpg"
    },
    {
        username: "Godavari_ammai",
        title: "Godavari Pushkar Ghat Morning Walk 🌿🌊",
        views: "26.4K views · Rajahmundry",
        image: "images/sankranti-4.jpg"
    }
];

/* ============================================
   STATE LOADING & THEME MANAGEMENT
   ============================================ */

function loadJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw);
    } catch (_) {
        return fallback;
    }
}

function saveJson(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
}

let currentTheme = localStorage.getItem(STORAGE.THEME) || "dark";
let savedUsers = loadJson(STORAGE.USERS, DEFAULT_SAVED_USERS);
if (!Array.isArray(savedUsers) || savedUsers.length === 0) {
    savedUsers = [...DEFAULT_SAVED_USERS];
    saveJson(STORAGE.USERS, savedUsers);
}
let currentUser = loadJson(STORAGE.CURRENT_USER, DEFAULT_USER);
let posts = loadJson(STORAGE.POSTS, DEFAULT_POSTS);
let suggestions = loadJson(STORAGE.SUGGESTIONS, DEFAULT_SUGGESTIONS);
let activeProfileTab = "posts";
let activeViewerPostId = null;

function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    try {
        localStorage.setItem(STORAGE.THEME, currentTheme);
    } catch (_) {}

    const icon = document.getElementById("themeToggleIcon");
    const text = document.getElementById("themeToggleText");
    const menuLabel = document.getElementById("menuThemeLabel");
    const menuIcon = document.querySelector("#menuThemeBtn i");
    const authIcon = document.getElementById("authThemeIcon");
    const authText = document.getElementById("authThemeText");

    if (currentTheme === "light") {
        if (icon) icon.className = "fa-solid fa-moon";
        if (text) text.textContent = "Dark Mode";
        if (menuIcon) menuIcon.className = "fa-solid fa-moon";
        if (menuLabel) menuLabel.textContent = "Switch to Dark Mode";
        if (authIcon) authIcon.className = "fa-solid fa-moon";
        if (authText) authText.textContent = "Dark Mode";
    } else {
        if (icon) icon.className = "fa-solid fa-sun";
        if (text) text.textContent = "Light Mode";
        if (menuIcon) menuIcon.className = "fa-solid fa-sun";
        if (menuLabel) menuLabel.textContent = "Switch to Light Mode";
        if (authIcon) authIcon.className = "fa-solid fa-sun";
        if (authText) authText.textContent = "Light Mode";
    }
}

function toggleTheme() {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
    showToast(currentTheme === "light" ? "Switched to Light Mode ☀️" : "Switched to Dark Mode 🌙");
}

/* ============================================
   HELPERS
   ============================================ */

function escapeHtml(text) {
    return String(text ?? "").replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

function sanitizeUrl(url, fallback) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return fallback;
    if (
        trimmed.startsWith("https://") ||
        trimmed.startsWith("http://") ||
        trimmed.startsWith("data:image/") ||
        trimmed.startsWith("images/")
    ) {
        return trimmed.replace(/"/g, "%22");
    }
    return fallback;
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("hidden");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("hidden");
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById("igToast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 2400);
}

function getUserPosts() {
    return posts.filter(
        (p) => p.username.toLowerCase() === currentUser.username.toLowerCase()
    );
}

/* ============================================
   AUTH: LOGIN / SIGNUP / SWITCH / SIGNOUT
   ============================================ */

function showAuthAlert(elId, message, type) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = message;
    el.className = "auth-alert " + type;
}

function clearAuthAlert(elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = "";
    el.className = "auth-alert";
}

function setLoggedInUser(userObj) {
    currentUser = {
        username: userObj.username,
        fullName: userObj.fullName,
        email: userObj.email || "",
        avatar: userObj.avatar || "images/sankranti-4.jpg",
        bio: userObj.bio || `Hey there! I'm ${userObj.fullName} ✨`,
        website: userObj.website || `godavarigram.demo/${userObj.username}`,
        followers: typeof userObj.followers === "number" ? userObj.followers : 240,
        following: typeof userObj.following === "number" ? userObj.following : 120
    };
    saveJson(STORAGE.CURRENT_USER, currentUser);
    try {
        localStorage.removeItem(STORAGE.LOGGED_OUT);
    } catch (_) {}

    document.getElementById("authScreen").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");
    closeModal("switchAccountModal");

    syncUserUI();
    renderStories();
    renderFeed();
    renderSuggestions();
    renderProfileGrid();
    renderStaticModals();
}

function signOutUser() {
    try {
        localStorage.setItem(STORAGE.LOGGED_OUT, "true");
    } catch (_) {}
    document.getElementById("moreMenu").classList.add("hidden");
    document.getElementById("searchPanel").classList.add("hidden");
    document.querySelectorAll(".ig-modal-backdrop").forEach((m) => m.classList.add("hidden"));
    document.getElementById("appShell").classList.add("hidden");
    document.getElementById("authScreen").classList.remove("hidden");
    clearAuthAlert("screenAuthAlert");
    document.getElementById("screenSigninUser").value = "";
    document.getElementById("screenSigninPass").value = "";
}

function authenticateCredentials(identifier, password) {
    const idLower = identifier.trim().toLowerCase();
    return savedUsers.find(
        (u) =>
            (u.username.toLowerCase() === idLower ||
                (u.email && u.email.toLowerCase() === idLower)) &&
            u.password === password
    );
}

function registerNewAccount(email, fullName, usernameRaw, password) {
    const cleanUsername = usernameRaw.trim().replace(/^@/, "");
    if (!email || !fullName || !cleanUsername || !password) {
        return { error: "Please fill in all fields." };
    }
    if (!/^[a-zA-Z0-9._]{3,24}$/.test(cleanUsername)) {
        return { error: "Username must be 3-24 characters (letters, numbers, dots, underscores)." };
    }
    if (password.length < 6) {
        return { error: "Password must be at least 6 characters long." };
    }
    const exists = savedUsers.some(
        (u) =>
            u.username.toLowerCase() === cleanUsername.toLowerCase() ||
            (u.email && u.email.toLowerCase() === email.trim().toLowerCase())
    );
    if (exists) {
        return { error: "That username or email is already registered. Please log in." };
    }

    const randomGirl = GIRL_PROFILES[Math.floor(Math.random() * GIRL_PROFILES.length)];
    const newUser = {
        username: cleanUsername,
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        avatar: randomGirl.avatar,
        bio: `Godavari vibes 🌴✨ | ${fullName.trim()}`,
        website: `godavarigram.demo/${cleanUsername}`,
        followers: 145,
        following: 88
    };
    savedUsers.push(newUser);
    saveJson(STORAGE.USERS, savedUsers);
    return { user: newUser };
}

function openSwitchAccountModal() {
    clearAuthAlert("modalAuthAlert");
    document.getElementById("modalSigninUser").value = "";
    document.getElementById("modalSigninPass").value = "";
    document.getElementById("modalSigninForm").classList.remove("hidden");
    document.getElementById("modalSignupForm").classList.add("hidden");
    document.getElementById("switchModalTitle").textContent = "Switch account";
    document.getElementById("modalAuthToggleText").textContent = "Need a new account?";
    document.getElementById("modalAuthToggleBtn").textContent = "Sign up";
    openModal("switchAccountModal");
}

/* ============================================
   SYNC USER INFO ACROSS UI
   ============================================ */

function syncUserUI() {
    const avatarUrl = sanitizeUrl(currentUser.avatar, FALLBACK_AVATAR);

    ["navAvatar", "rightUserAvatar", "profileAvatar"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.src = avatarUrl;
            el.onerror = () => { el.src = FALLBACK_AVATAR; };
        }
    });

    document.getElementById("rightUsername").textContent = currentUser.username;
    document.getElementById("rightFullName").textContent = currentUser.fullName;

    document.getElementById("profileUsername").textContent = currentUser.username;
    document.getElementById("profileFullName").textContent = currentUser.fullName;
    document.getElementById("profileBioText").textContent = currentUser.bio || "";
    document.getElementById("profileWebsite").textContent = currentUser.website || `godavarigram.demo/${currentUser.username}`;

    document.getElementById("statPostsCount").textContent = getUserPosts().length.toLocaleString();
    document.getElementById("statFollowersCount").textContent = Number(currentUser.followers || 0).toLocaleString();
    document.getElementById("statFollowingCount").textContent = Number(currentUser.following || 0).toLocaleString();
}

/* ============================================
   RENDER STORIES
   ============================================ */

function renderStories() {
    const container = document.getElementById("storiesList");
    container.innerHTML = STORIES_DATA.map((story, idx) => {
        const avatar = story.isOwn ? sanitizeUrl(currentUser.avatar, FALLBACK_AVATAR) : sanitizeUrl(story.avatar, FALLBACK_AVATAR);
        const label = story.isOwn ? currentUser.username : story.username;
        return `
            <div class="story" data-story-index="${idx}">
                <div class="story-ring ${story.isOwn ? "own-story" : ""}">
                    <img src="${avatar}" alt="${escapeHtml(label)}" onerror="this.src='${FALLBACK_AVATAR}'">
                </div>
                <p>${escapeHtml(label)}</p>
            </div>
        `;
    }).join("");
}

function openStoryViewer(idx) {
    const story = STORIES_DATA[idx];
    if (!story) return;
    const isCurrent = story.isOwn;
    document.getElementById("storyModalAvatar").src = isCurrent
        ? sanitizeUrl(currentUser.avatar, FALLBACK_AVATAR)
        : sanitizeUrl(story.avatar, FALLBACK_AVATAR);
    document.getElementById("storyModalUsername").textContent = isCurrent ? currentUser.username : story.username;
    document.getElementById("storyModalMeta").textContent = `${story.location} · ${story.time}`;
    const storyImg = document.getElementById("storyModalImage");
    storyImg.src = sanitizeUrl(story.image, FALLBACK_IMG);
    storyImg.onerror = () => { storyImg.src = FALLBACK_IMG; };
    document.getElementById("storyModalCaption").textContent = story.caption;
    openModal("storyModal");
}

/* ============================================
   RENDER HOME FEED
   ============================================ */

function renderFeed() {
    const feedEl = document.getElementById("feed");
    const feedItems = posts.filter((p) => p.showInFeed);

    if (feedItems.length === 0) {
        feedEl.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon"><i class="fa-regular fa-images"></i></div>
                <h4>No Sankranti posts yet</h4>
                <p>Share your first Sankranti photo using the Create button.</p>
            </div>
        `;
        return;
    }

    feedEl.innerHTML = feedItems.map((post) => {
        const safeImg = sanitizeUrl(post.image, FALLBACK_IMG);
        const safeAvatar = sanitizeUrl(post.avatar, FALLBACK_AVATAR);
        const latestComments = (post.comments || []).slice(-2);

        return `
            <article class="post" data-id="${escapeHtml(post.id)}">
                <div class="post-header">
                    <div class="user-info">
                        <div class="user-info-ring">
                            <img src="${safeAvatar}" alt="${escapeHtml(post.username)}" onerror="this.src='${FALLBACK_AVATAR}'">
                        </div>
                        <div>
                            <strong>${escapeHtml(post.username)} <span class="post-time">• ${escapeHtml(post.time || "now")}</span></strong>
                            <small>${escapeHtml(post.location || "")}</small>
                        </div>
                    </div>
                    <button type="button" class="post-more-btn" data-action="view" aria-label="Post options">
                        <i class="fa-solid fa-ellipsis"></i>
                    </button>
                </div>

                <div class="post-media">
                    <img class="post-image" data-action="view" src="${safeImg}" alt="${escapeHtml(post.caption)}" onerror="this.src='${FALLBACK_IMG}'">
                </div>

                <div class="post-actions">
                    <div class="post-actions-left">
                        <button type="button" class="like-btn ${post.liked ? "liked" : ""}" data-action="like" aria-label="Like">
                            <i class="${post.liked ? "fa-solid" : "fa-regular"} fa-heart"></i>
                        </button>
                        <button type="button" data-action="view" aria-label="Comment">
                            <i class="fa-regular fa-comment"></i>
                        </button>
                        <button type="button" data-action="share" aria-label="Share">
                            <i class="fa-regular fa-paper-plane"></i>
                        </button>
                    </div>
                    <button type="button" class="save-btn ${post.saved ? "saved" : ""}" data-action="save" aria-label="Save">
                        <i class="${post.saved ? "fa-solid" : "fa-regular"} fa-bookmark"></i>
                    </button>
                </div>

                <div class="post-details">
                    <p class="likes-count">${post.likes.toLocaleString()} likes</p>
                    <p class="post-caption">
                        <strong>${escapeHtml(post.username)}</strong>
                        ${escapeHtml(post.caption)}
                    </p>
                    ${(post.comments || []).length > 0
                        ? `<p class="view-comments" data-action="view">View all ${post.comments.length} comment${post.comments.length === 1 ? "" : "s"}</p>`
                        : ""}
                    ${latestComments.map((c) => `
                        <p class="comment-line"><strong>${escapeHtml(c.username)}</strong>${escapeHtml(c.text)}</p>
                    `).join("")}
                    <form class="comment-area" data-action="comment-form">
                        <input type="text" placeholder="Add a comment...">
                        <button type="submit" class="post-comment">Post</button>
                    </form>
                </div>
            </article>
        `;
    }).join("");
}

/* ============================================
   RENDER RIGHT SIDEBAR SUGGESTIONS
   ============================================ */

function renderSuggestions() {
    const container = document.getElementById("suggestionsList");
    container.innerHTML = suggestions.map((user, idx) => `
        <div class="suggestion-user">
            <img src="${sanitizeUrl(user.avatar, FALLBACK_AVATAR)}" alt="${escapeHtml(user.username)}" onerror="this.src='${FALLBACK_AVATAR}'">
            <div class="suggestion-meta">
                <strong>${escapeHtml(user.username)}</strong>
                <small>${escapeHtml(user.fullName)}</small>
            </div>
            <button type="button" class="suggestion-action ${user.following ? "following" : ""}" data-suggest-index="${idx}">
                ${user.following ? "Following" : "Follow"}
            </button>
        </div>
    `).join("");
}

/* ============================================
   RENDER PROFILE GRID
   ============================================ */

function renderProfileGrid() {
    const grid = document.getElementById("profileGrid");
    let items = [];

    if (activeProfileTab === "posts") {
        items = getUserPosts();
    } else if (activeProfileTab === "saved") {
        items = posts.filter((p) => p.saved);
    } else {
        items = posts.filter((p) => p.username.toLowerCase() !== currentUser.username.toLowerCase()).slice(0, 3);
    }

    if (items.length === 0) {
        if (activeProfileTab === "posts") {
            grid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon"><i class="fa-solid fa-camera"></i></div>
                    <h4>No posts yet</h4>
                    <p>Tap Create in the sidebar to share your first Sankranti moment.</p>
                </div>
            `;
        } else {
            grid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon"><i class="fa-regular fa-bookmark"></i></div>
                    <h4>No saved posts yet</h4>
                    <p>Tap the bookmark icon on any Sankranti post in the feed to save it here.</p>
                </div>
            `;
        }
        return;
    }

    grid.innerHTML = items.map((post) => `
        <div class="profile-grid-item" data-post-id="${escapeHtml(post.id)}">
            <img src="${sanitizeUrl(post.image, FALLBACK_IMG)}" alt="${escapeHtml(post.caption)}" onerror="this.src='${FALLBACK_IMG}'">
            <div class="grid-overlay">
                <span><i class="fa-solid fa-heart"></i> ${post.likes.toLocaleString()}</span>
                <span><i class="fa-solid fa-comment"></i> ${(post.comments || []).length}</span>
            </div>
        </div>
    `).join("");
}

/* ============================================
   POST INTERACTIONS (LIKE / SAVE / COMMENT)
   ============================================ */

function toggleLike(postId) {
    const post = posts.find((p) => p.id === postId);
    if (!post) return;
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    if (post.likes < 0) post.likes = 0;
    saveJson(STORAGE.POSTS, posts);
    renderFeed();
    renderProfileGrid();
    if (activeViewerPostId === postId) updateViewerModal(post);
}

function toggleSave(postId) {
    const post = posts.find((p) => p.id === postId);
    if (!post) return;
    post.saved = !post.saved;
    saveJson(STORAGE.POSTS, posts);
    renderFeed();
    renderProfileGrid();
    if (activeViewerPostId === postId) updateViewerModal(post);
    showToast(post.saved ? "Saved to your Sankranti collection" : "Removed from saved");
}

function addComment(postId, text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const post = posts.find((p) => p.id === postId);
    if (!post) return;
    if (!Array.isArray(post.comments)) post.comments = [];
    post.comments.push({
        username: currentUser.username,
        avatar: currentUser.avatar || FALLBACK_AVATAR,
        text: trimmed
    });
    saveJson(STORAGE.POSTS, posts);
    renderFeed();
    renderProfileGrid();
    if (activeViewerPostId === postId) updateViewerModal(post);
}

/* ============================================
   POST DETAIL VIEWER MODAL
   ============================================ */

function openPostViewer(postId) {
    const post = posts.find((p) => p.id === postId);
    if (!post) return;
    activeViewerPostId = postId;
    updateViewerModal(post);
    openModal("postModal");
}

function updateViewerModal(post) {
    const viewerImg = document.getElementById("viewerImage");
    viewerImg.src = sanitizeUrl(post.image, FALLBACK_IMG);
    viewerImg.onerror = () => { viewerImg.src = FALLBACK_IMG; };

    const viewerAvatar = document.getElementById("viewerAvatar");
    viewerAvatar.src = sanitizeUrl(post.avatar, FALLBACK_AVATAR);
    viewerAvatar.onerror = () => { viewerAvatar.src = FALLBACK_AVATAR; };

    document.getElementById("viewerUsername").textContent = post.username;
    document.getElementById("viewerLocation").textContent = post.location || post.time || "";
    document.getElementById("viewerLikesCount").textContent = `${post.likes.toLocaleString()} likes`;

    const likeBtn = document.getElementById("viewerLikeBtn");
    likeBtn.classList.toggle("liked", !!post.liked);
    likeBtn.querySelector("i").className = post.liked ? "fa-solid fa-heart" : "fa-regular fa-heart";

    const saveBtn = document.getElementById("viewerSaveBtn");
    saveBtn.classList.toggle("saved", !!post.saved);
    saveBtn.querySelector("i").className = post.saved ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";

    const commentsContainer = document.getElementById("viewerComments");
    const captionHtml = `
        <div class="viewer-comment">
            <img src="${sanitizeUrl(post.avatar, FALLBACK_AVATAR)}" alt="${escapeHtml(post.username)}" onerror="this.src='${FALLBACK_AVATAR}'">
            <div>
                <strong>${escapeHtml(post.username)}</strong>${escapeHtml(post.caption)}
                <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">${escapeHtml(post.time || "Just now")}</div>
            </div>
        </div>
    `;
    const listHtml = (post.comments || []).map((c) => `
        <div class="viewer-comment">
            <img src="${sanitizeUrl(c.avatar, FALLBACK_AVATAR)}" alt="${escapeHtml(c.username)}" onerror="this.src='${FALLBACK_AVATAR}'">
            <div>
                <strong>${escapeHtml(c.username)}</strong>${escapeHtml(c.text)}
            </div>
        </div>
    `).join("");

    commentsContainer.innerHTML = captionHtml + listHtml;
}

/* ============================================
   FOLLOWERS / FOLLOWING / STATIC MODALS
   ============================================ */

function openUserListModal(type) {
    const isFollowers = type === "followers";
    document.getElementById("listModalTitle").textContent = isFollowers ? "Followers · Godavari" : "Following · Godavari";
    const list = isFollowers ? FOLLOWERS_LIST : FOLLOWING_LIST;
    const content = document.getElementById("listModalContent");

    content.innerHTML = list.map((person, index) => `
        <div class="user-list-row">
            <img src="${sanitizeUrl(person.avatar, FALLBACK_AVATAR)}" alt="${escapeHtml(person.username)}" onerror="this.src='${FALLBACK_AVATAR}'">
            <div class="user-list-meta">
                <strong>${escapeHtml(person.username)}</strong>
                <small>${escapeHtml(person.fullName)}</small>
            </div>
            <button type="button"
                class="${person.following ? "btn-dark-secondary" : "btn-primary-ig"}"
                data-list-type="${type}"
                data-list-index="${index}">
                ${person.following ? "Following" : "Follow"}
            </button>
        </div>
    `).join("");

    openModal("listModal");
}

function renderStaticModals() {
    document.getElementById("messagesList").innerHTML = MESSAGES_DATA.map((m) => `
        <div class="user-list-row">
            <img src="${sanitizeUrl(m.avatar, FALLBACK_AVATAR)}" alt="${escapeHtml(m.username)}" onerror="this.src='${FALLBACK_AVATAR}'">
            <div class="user-list-meta">
                <strong>${escapeHtml(m.username)}</strong>
                <small>${escapeHtml(m.text)}</small>
            </div>
            ${m.unread ? `<span class="nav-badge" style="position: static; border: none;">${m.unread}</span>` : ""}
        </div>
    `).join("");

    document.getElementById("notificationsList").innerHTML = NOTIFICATIONS_DATA.map((n) => `
        <div class="user-list-row">
            <img src="${sanitizeUrl(n.avatar, FALLBACK_AVATAR)}" alt="${escapeHtml(n.username)}" onerror="this.src='${FALLBACK_AVATAR}'">
            <div class="user-list-meta">
                <strong>${escapeHtml(n.username)}</strong>
                <small>${escapeHtml(n.text)}</small>
            </div>
        </div>
    `).join("");

    document.getElementById("reelsContent").innerHTML = REELS_DATA.map((r) => `
        <div class="reel-card">
            <img src="${sanitizeUrl(r.image, FALLBACK_IMG)}" alt="${escapeHtml(r.title)}" onerror="this.src='${FALLBACK_IMG}'">
            <div class="reel-card-body">
                <strong>${escapeHtml(r.title)}</strong>
                <small>@${escapeHtml(r.username)} · ${escapeHtml(r.views)}</small>
            </div>
        </div>
    `).join("");
}

/* ============================================
   VIEW SWITCHING (HOME vs PROFILE)
   ============================================ */

function setActiveNav(id) {
    document.querySelectorAll(".sidebar .nav-item").forEach((btn) => btn.classList.remove("active"));
    const target = document.getElementById(id);
    if (target) target.classList.add("active");
}

function showHomeView() {
    document.getElementById("homeView").classList.remove("hidden");
    document.getElementById("rightSidebar").classList.remove("hidden");
    document.getElementById("profileView").classList.add("hidden");
    document.getElementById("searchPanel").classList.add("hidden");
    document.getElementById("moreMenu").classList.add("hidden");
    setActiveNav("homeLink");
    if (window.location.hash === "#profile") {
        history.replaceState(null, "", window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showProfileView() {
    document.getElementById("homeView").classList.add("hidden");
    document.getElementById("rightSidebar").classList.add("hidden");
    document.getElementById("profileView").classList.remove("hidden");
    document.getElementById("searchPanel").classList.add("hidden");
    document.getElementById("moreMenu").classList.add("hidden");
    setActiveNav("profileLink");
    syncUserUI();
    renderProfileGrid();
    window.location.hash = "profile";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ============================================
   SEARCH PANEL
   ============================================ */

function renderSearchResults(query) {
    const directory = [
        { username: currentUser.username, fullName: currentUser.fullName, avatar: currentUser.avatar },
        ...GIRL_PROFILES.map((g) => ({ username: g.username, fullName: g.fullName, avatar: g.avatar }))
    ];

    const seen = new Set();
    const unique = directory.filter((u) => {
        const key = u.username.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });

    const q = query.trim().toLowerCase().replace(/\s+/g, "");
    const filtered = q
        ? unique.filter((u) => {
              const uname = u.username.toLowerCase().replace(/_/g, "");
              const fname = u.fullName.toLowerCase().replace(/\s+/g, "");
              return uname.includes(q) || fname.includes(q) || u.username.toLowerCase().includes(query.trim().toLowerCase());
          })
        : unique;

    const container = document.getElementById("searchResults");
    if (filtered.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted); font-size: 13px; padding: 12px;">No profiles found.</p>`;
        return;
    }

    container.innerHTML = filtered.map((u) => `
        <div class="search-result-item" data-search-user="${escapeHtml(u.username)}">
            <img src="${sanitizeUrl(u.avatar, FALLBACK_AVATAR)}" alt="${escapeHtml(u.username)}" onerror="this.src='${FALLBACK_AVATAR}'">
            <div>
                <strong>${escapeHtml(u.username)}</strong>
                <small>${escapeHtml(u.fullName)}</small>
            </div>
        </div>
    `).join("");
}

/* ============================================
   EVENT LISTENERS
   ============================================ */

// Theme Toggle
document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
document.getElementById("authThemeToggleBtn").addEventListener("click", toggleTheme);
document.getElementById("menuThemeBtn").addEventListener("click", () => {
    toggleTheme();
    document.getElementById("moreMenu").classList.add("hidden");
});

// Passcode visibility toggles
document.querySelectorAll("[data-toggle-pw]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePw);
        if (!input) return;
        const isMasked = input.classList.contains("masked-passcode");
        input.classList.toggle("masked-passcode", !isMasked);
        btn.textContent = isMasked ? "Hide" : "Show";
    });
});

// Navigation
document.getElementById("homeLink").addEventListener("click", showHomeView);
document.getElementById("logoLink").addEventListener("click", (e) => { e.preventDefault(); showHomeView(); });
document.getElementById("mobileLogo").addEventListener("click", (e) => { e.preventDefault(); showHomeView(); });

document.getElementById("profileLink").addEventListener("click", showProfileView);
document.getElementById("rightUserCard").addEventListener("click", showProfileView);
document.getElementById("rightUserAvatar").addEventListener("click", showProfileView);
document.getElementById("menuProfileBtn").addEventListener("click", showProfileView);

// Stories click
document.getElementById("storiesList").addEventListener("click", (e) => {
    const storyEl = e.target.closest(".story");
    if (!storyEl) return;
    openStoryViewer(Number(storyEl.dataset.storyIndex));
});

// Search panel
document.getElementById("searchLink").addEventListener("click", () => {
    const panel = document.getElementById("searchPanel");
    const isHidden = panel.classList.toggle("hidden");
    if (!isHidden) {
        renderSearchResults("");
        document.getElementById("searchInput").focus();
    }
});
document.getElementById("closeSearchBtn").addEventListener("click", () => {
    document.getElementById("searchPanel").classList.add("hidden");
});
document.getElementById("searchInput").addEventListener("input", (e) => {
    renderSearchResults(e.target.value);
});
document.getElementById("searchResults").addEventListener("click", (e) => {
    const item = e.target.closest(".search-result-item");
    if (!item) return;
    const uname = item.dataset.searchUser;
    document.getElementById("searchPanel").classList.add("hidden");
    if (uname.toLowerCase() === currentUser.username.toLowerCase()) {
        showProfileView();
    } else {
        const storyIdx = STORIES_DATA.findIndex((s) => s.username.toLowerCase() === uname.toLowerCase());
        if (storyIdx >= 0) openStoryViewer(storyIdx);
        else showToast(`Viewing @${uname}`);
    }
});

// Sidebar modals
document.getElementById("messagesLink").addEventListener("click", () => openModal("messagesModal"));
document.getElementById("notificationsLink").addEventListener("click", () => openModal("notificationsModal"));
document.getElementById("reelsLink").addEventListener("click", () => openModal("reelsModal"));
document.getElementById("createLink").addEventListener("click", () => openModal("createPostModal"));

// Switch account buttons -> always prompt username & password
document.getElementById("topSwitchBtn").addEventListener("click", openSwitchAccountModal);
document.getElementById("rightSwitchBtn").addEventListener("click", openSwitchAccountModal);
document.getElementById("profileSwitchBtn").addEventListener("click", openSwitchAccountModal);
document.getElementById("menuSwitchBtn").addEventListener("click", () => {
    document.getElementById("moreMenu").classList.add("hidden");
    openSwitchAccountModal();
});

// Sign out buttons (Profile header + More menu)
document.getElementById("profileSignOutBtn").addEventListener("click", signOutUser);
document.getElementById("logoutBtn").addEventListener("click", signOutUser);

// Switch Account Modal: Login / Signup toggle & submit
document.getElementById("modalAuthToggleBtn").addEventListener("click", () => {
    clearAuthAlert("modalAuthAlert");
    const isSigninVisible = !document.getElementById("modalSigninForm").classList.contains("hidden");
    document.getElementById("modalSigninForm").classList.toggle("hidden", isSigninVisible);
    document.getElementById("modalSignupForm").classList.toggle("hidden", !isSigninVisible);
    document.getElementById("switchModalTitle").textContent = isSigninVisible ? "Create account" : "Switch account";
    document.getElementById("modalAuthToggleText").textContent = isSigninVisible ? "Already have an account?" : "Need a new account?";
    document.getElementById("modalAuthToggleBtn").textContent = isSigninVisible ? "Log in" : "Sign up";
});

document.getElementById("modalSigninForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("modalSigninUser").value;
    const pw = document.getElementById("modalSigninPass").value;
    if (!id.trim() || !pw) {
        showAuthAlert("modalAuthAlert", "Please enter your username/email and password.", "error");
        return;
    }
    const match = authenticateCredentials(id, pw);
    if (!match) {
        showAuthAlert("modalAuthAlert", "Invalid credentials. Only Godavari_ammai is saved (password123), or sign up.", "error");
        return;
    }
    setLoggedInUser(match);
    showToast(`Signed in as @${match.username}`);
});

document.getElementById("modalSignupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = registerNewAccount(
        document.getElementById("modalSignupEmail").value,
        document.getElementById("modalSignupFullName").value,
        document.getElementById("modalSignupUser").value,
        document.getElementById("modalSignupPass").value
    );
    if (res.error) {
        showAuthAlert("modalAuthAlert", res.error, "error");
        return;
    }
    setLoggedInUser(res.user);
    showToast(`Welcome @${res.user.username}!`);
});

document.getElementById("modalSavedLoginBtn").addEventListener("click", () => {
    const saved = savedUsers.find((u) => u.username === "Godavari_ammai") || DEFAULT_SAVED_USERS[0];
    setLoggedInUser(saved);
    showToast("Signed in as @Godavari_ammai");
});

// Full-page Auth Screen: Login / Signup toggle & submit
document.getElementById("screenAuthToggleBtn").addEventListener("click", () => {
    clearAuthAlert("screenAuthAlert");
    const isSigninVisible = !document.getElementById("screenSigninForm").classList.contains("hidden");
    document.getElementById("screenSigninForm").classList.toggle("hidden", isSigninVisible);
    document.getElementById("screenSignupForm").classList.toggle("hidden", !isSigninVisible);
    document.getElementById("authScreenSubtitle").textContent = isSigninVisible
        ? "Create a local demo profile for Sankranti gallery."
        : "Local demo gallery · Sankranti photos from Godavari.";
    document.getElementById("screenAuthToggleText").textContent = isSigninVisible ? "Have a demo profile?" : "Don't have a demo profile?";
    document.getElementById("screenAuthToggleBtn").textContent = isSigninVisible ? "Enter Demo" : "Create one";
});

document.getElementById("screenSigninForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("screenSigninUser").value;
    const pw = document.getElementById("screenSigninPass").value;
    if (!id.trim() || !pw) {
        showAuthAlert("screenAuthAlert", "Please enter your username/email and password.", "error");
        return;
    }
    const match = authenticateCredentials(id, pw);
    if (!match) {
        showAuthAlert("screenAuthAlert", "Invalid credentials. Try Godavari_ammai / password123 or sign up.", "error");
        return;
    }
    setLoggedInUser(match);
    showToast(`Welcome back @${match.username}!`);
});

document.getElementById("screenSignupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const res = registerNewAccount(
        document.getElementById("screenSignupEmail").value,
        document.getElementById("screenSignupFullName").value,
        document.getElementById("screenSignupUser").value,
        document.getElementById("screenSignupPass").value
    );
    if (res.error) {
        showAuthAlert("screenAuthAlert", res.error, "error");
        return;
    }
    setLoggedInUser(res.user);
    showToast(`Account created for @${res.user.username}!`);
});

document.getElementById("screenSavedLoginBtn").addEventListener("click", () => {
    const saved = savedUsers.find((u) => u.username === "Godavari_ammai") || DEFAULT_SAVED_USERS[0];
    setLoggedInUser(saved);
    showToast("Signed in as @Godavari_ammai");
});

// See all profiles
document.getElementById("seeAllSuggestions").addEventListener("click", () => openUserListModal("followers"));

// More menu & Reset
document.getElementById("moreLink").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("moreMenu").classList.toggle("hidden");
});
document.addEventListener("click", (e) => {
    if (!e.target.closest(".sidebar-bottom")) {
        document.getElementById("moreMenu").classList.add("hidden");
    }
});
document.getElementById("resetDemoBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE.CURRENT_USER);
    localStorage.removeItem(STORAGE.USERS);
    localStorage.removeItem(STORAGE.POSTS);
    localStorage.removeItem(STORAGE.SUGGESTIONS);
    savedUsers = [...DEFAULT_SAVED_USERS];
    currentUser = { ...DEFAULT_USER };
    posts = JSON.parse(JSON.stringify(DEFAULT_POSTS));
    suggestions = JSON.parse(JSON.stringify(DEFAULT_SUGGESTIONS));
    syncUserUI();
    renderStories();
    renderFeed();
    renderSuggestions();
    renderProfileGrid();
    document.getElementById("moreMenu").classList.add("hidden");
    showToast("Sankranti feed reset to Godavari_ammai!");
});

// Feed delegation (like, save, view, share, comment)
document.getElementById("feed").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const postEl = e.target.closest(".post");
    if (!postEl) return;
    const postId = postEl.dataset.id;
    const action = btn.dataset.action;

    if (action === "like") toggleLike(postId);
    else if (action === "save") toggleSave(postId);
    else if (action === "view") openPostViewer(postId);
    else if (action === "share") showToast("Sankranti post link copied!");
});

document.getElementById("feed").addEventListener("submit", (e) => {
    const form = e.target.closest(".comment-area");
    if (!form) return;
    e.preventDefault();
    const postEl = form.closest(".post");
    const input = form.querySelector("input");
    if (!postEl || !input.value.trim()) return;
    addComment(postEl.dataset.id, input.value);
});

// Suggestions Follow toggle
document.getElementById("suggestionsList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-suggest-index]");
    if (!btn) return;
    const idx = Number(btn.dataset.suggestIndex);
    const user = suggestions[idx];
    if (!user) return;
    user.following = !user.following;
    currentUser.following = Math.max(0, Number(currentUser.following || 0) + (user.following ? 1 : -1));
    saveJson(STORAGE.SUGGESTIONS, suggestions);
    saveJson(STORAGE.CURRENT_USER, currentUser);
    renderSuggestions();
    syncUserUI();
});

// Profile tabs
document.querySelectorAll(".profile-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".profile-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        activeProfileTab = tab.dataset.tab;
        renderProfileGrid();
    });
});

// Profile grid click -> open post viewer
document.getElementById("profileGrid").addEventListener("click", (e) => {
    const item = e.target.closest(".profile-grid-item");
    if (!item) return;
    openPostViewer(item.dataset.postId);
});

// Profile highlights click -> open story
document.getElementById("profileHighlights").addEventListener("click", (e) => {
    const item = e.target.closest(".highlight-item");
    if (!item) return;
    if (item.id === "newHighlightBtn") {
        openModal("createPostModal");
        return;
    }
    const map = { pongal: 2, puja: 3, bhogi: 1, ghat: 0 };
    openStoryViewer(map[item.dataset.highlight] ?? 0);
});

// Profile stats click
document.getElementById("statFollowersBtn").addEventListener("click", () => openUserListModal("followers"));
document.getElementById("statFollowingBtn").addEventListener("click", () => openUserListModal("following"));

// Followers / Following modal toggle
document.getElementById("listModalContent").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-list-index]");
    if (!btn) return;
    const type = btn.dataset.listType;
    const idx = Number(btn.dataset.listIndex);
    const list = type === "followers" ? FOLLOWERS_LIST : FOLLOWING_LIST;
    const person = list[idx];
    if (!person) return;
    person.following = !person.following;
    currentUser.following = Math.max(0, Number(currentUser.following || 0) + (person.following ? 1 : -1));
    saveJson(STORAGE.CURRENT_USER, currentUser);
    syncUserUI();
    openUserListModal(type);
});

// Edit Profile
document.getElementById("editProfileBtn").addEventListener("click", () => {
    document.getElementById("editFullName").value = currentUser.fullName || "";
    document.getElementById("editUsername").value = currentUser.username || "";
    document.getElementById("editBio").value = currentUser.bio || "";
    document.getElementById("editAvatar").value = currentUser.avatar || "";
    openModal("editProfileModal");
});

document.getElementById("editProfileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const oldUsername = currentUser.username;
    const newFullName = document.getElementById("editFullName").value.trim();
    const newUsername = document.getElementById("editUsername").value.trim().replace(/^@/, "");
    const newBio = document.getElementById("editBio").value.trim();
    const newAvatar = document.getElementById("editAvatar").value.trim() || currentUser.avatar;

    if (!newFullName || !newUsername) return;

    currentUser.fullName = newFullName;
    currentUser.username = newUsername;
    currentUser.bio = newBio;
    currentUser.avatar = newAvatar;
    currentUser.website = `godavarigram.demo/${newUsername}`;

    posts.forEach((p) => {
        if (p.username.toLowerCase() === oldUsername.toLowerCase()) {
            p.username = newUsername;
            p.avatar = newAvatar;
        }
    });

    const savedMatch = savedUsers.find((u) => u.username.toLowerCase() === oldUsername.toLowerCase());
    if (savedMatch) {
        savedMatch.username = newUsername;
        savedMatch.fullName = newFullName;
        savedMatch.bio = newBio;
        savedMatch.avatar = newAvatar;
        savedMatch.website = currentUser.website;
        saveJson(STORAGE.USERS, savedUsers);
    }

    saveJson(STORAGE.CURRENT_USER, currentUser);
    saveJson(STORAGE.POSTS, posts);
    closeModal("editProfileModal");
    syncUserUI();
    renderStories();
    renderFeed();
    renderSuggestions();
    renderProfileGrid();
    renderStaticModals();
    showToast("Profile updated!");
});

// Create Sankranti Post
document.getElementById("presetChips").addEventListener("click", (e) => {
    const chip = e.target.closest(".preset-chip");
    if (!chip) return;
    document.getElementById("newPostImage").value = chip.dataset.img;
});

document.getElementById("createPostForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const location = document.getElementById("newPostLocation").value.trim();
    const image = document.getElementById("newPostImage").value.trim();
    const caption = document.getElementById("newPostCaption").value.trim();
    if (!image || !caption) return;

    const newPost = {
        id: "user-post-" + Date.now(),
        username: currentUser.username,
        avatar: currentUser.avatar || FALLBACK_AVATAR,
        location: location || "Godavari, Andhra Pradesh",
        time: "Just now",
        image: image,
        caption: caption,
        likes: 1,
        liked: true,
        saved: false,
        isOwn: true,
        showInFeed: true,
        comments: []
    };

    posts.unshift(newPost);
    saveJson(STORAGE.POSTS, posts);
    closeModal("createPostModal");
    document.getElementById("newPostCaption").value = "";
    syncUserUI();
    renderFeed();
    renderProfileGrid();
    showToast("Sankranti post shared!");
});

// Post viewer modal actions
document.getElementById("viewerLikeBtn").addEventListener("click", () => {
    if (activeViewerPostId) toggleLike(activeViewerPostId);
});
document.getElementById("viewerSaveBtn").addEventListener("click", () => {
    if (activeViewerPostId) toggleSave(activeViewerPostId);
});
document.getElementById("viewerShareBtn").addEventListener("click", () => {
    showToast("Sankranti post link copied!");
});
document.getElementById("viewerCommentFocusBtn").addEventListener("click", () => {
    document.getElementById("viewerCommentInput").focus();
});
document.getElementById("viewerCommentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("viewerCommentInput");
    if (!activeViewerPostId || !input.value.trim()) return;
    addComment(activeViewerPostId, input.value);
    input.value = "";
});

// Close modals via close button, backdrop, or Escape
document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
        closeModal(btn.dataset.close);
        if (btn.dataset.close === "postModal") activeViewerPostId = null;
    });
});
document.querySelectorAll(".ig-modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
            backdrop.classList.add("hidden");
            if (backdrop.id === "postModal") activeViewerPostId = null;
        }
    });
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        document.querySelectorAll(".ig-modal-backdrop").forEach((m) => m.classList.add("hidden"));
        document.getElementById("searchPanel").classList.add("hidden");
        activeViewerPostId = null;
    }
});

/* ============================================
   INITIALIZE
   ============================================ */

applyTheme(currentTheme);

if (localStorage.getItem(STORAGE.LOGGED_OUT) === "true") {
    document.getElementById("appShell").classList.add("hidden");
    document.getElementById("authScreen").classList.remove("hidden");
} else {
    syncUserUI();
    renderStories();
    renderFeed();
    renderSuggestions();
    renderProfileGrid();
    renderStaticModals();

    if (window.location.hash === "#profile") {
        showProfileView();
    }
}
