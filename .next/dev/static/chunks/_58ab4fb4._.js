(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/storage.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getItem",
    ()=>getItem,
    "removeItem",
    ()=>removeItem,
    "setItem",
    ()=>setItem
]);
function getItem(key) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    } catch  {
        return null;
    }
}
function setItem(key, value) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.setItem(key, JSON.stringify(value));
}
function removeItem(key) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.removeItem(key);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/AuthContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function AuthProvider({ children }) {
    _s();
    const [currentUser, setCurrentUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            const session = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getItem"])('tour_session');
            if (session) setCurrentUser(session);
        }
    }["AuthProvider.useEffect"], []);
    const register = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[register]": (name, email, password)=>{
            const users = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getItem"])('tour_users') ?? [];
            if (users.find({
                "AuthProvider.useCallback[register]": (u)=>u.email === email
            }["AuthProvider.useCallback[register]"])) {
                return {
                    ok: false,
                    error: 'Email already registered.'
                };
            }
            const user = {
                id: crypto.randomUUID(),
                name,
                email,
                passwordHash: btoa(password),
                createdAt: new Date().toISOString()
            };
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_users', [
                ...users,
                user
            ]);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_session', user);
            setCurrentUser(user);
            return {
                ok: true
            };
        }
    }["AuthProvider.useCallback[register]"], []);
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[login]": (email, password)=>{
            const users = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getItem"])('tour_users') ?? [];
            const user = users.find({
                "AuthProvider.useCallback[login].user": (u)=>u.email === email && u.passwordHash === btoa(password)
            }["AuthProvider.useCallback[login].user"]);
            if (!user) return {
                ok: false,
                error: 'Invalid email or password.'
            };
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_session', user);
            setCurrentUser(user);
            return {
                ok: true
            };
        }
    }["AuthProvider.useCallback[login]"], []);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[logout]": ()=>{
            localStorage.removeItem('tour_session');
            setCurrentUser(null);
        }
    }["AuthProvider.useCallback[logout]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            currentUser,
            register,
            login,
            logout
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/AuthContext.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
_s(AuthProvider, "k5x/F0iQ74kU24LZZtwHHg6UcIs=");
_c = AuthProvider;
function useAuth() {
    _s1();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (!ctx) throw new Error('useAuth must be inside AuthProvider');
    return ctx;
}
_s1(useAuth, "/dMy7t63NXD4eYACoT93CePwGrg=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/seed.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "seedDestinations",
    ()=>seedDestinations,
    "seedIfEmpty",
    ()=>seedIfEmpty,
    "seedPackages",
    ()=>seedPackages
]);
const seedDestinations = [
    {
        id: 'd1',
        name: 'Bali',
        country: 'Indonesia',
        continent: 'Asia',
        category: 'Beach',
        description: 'A tropical paradise known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple.',
        images: [
            'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
            'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800',
            'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800',
            'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800'
        ],
        highlights: [
            'Tanah Lot Temple',
            'Ubud Monkey Forest',
            'Tegallalang Rice Terraces',
            'Seminyak Beach',
            'Mount Batur Sunrise Trek'
        ],
        bestTime: 'April – October (dry season)',
        rating: 4.8
    },
    {
        id: 'd2',
        name: 'Santorini',
        country: 'Greece',
        continent: 'Europe',
        category: 'Island',
        description: 'A stunning crescent-shaped island in the Aegean Sea, famous for its whitewashed buildings with blue-domed churches, dramatic cliffs, and spectacular sunsets over the caldera.',
        images: [
            'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
            'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800',
            'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?w=800',
            'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800'
        ],
        highlights: [
            'Oia Sunset',
            'Fira Town',
            'Red Beach',
            'Akrotiri Archaeological Site',
            'Caldera Boat Tour'
        ],
        bestTime: 'May – October',
        rating: 4.9
    },
    {
        id: 'd3',
        name: 'Machu Picchu',
        country: 'Peru',
        continent: 'South America',
        category: 'Heritage',
        description: 'An ancient Inca citadel set high in the Andes Mountains above the Sacred Valley. A 15th-century masterpiece of engineering and architecture, surrounded by clouds and lush jungle.',
        images: [
            'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800',
            'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800',
            'https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=800',
            'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=800'
        ],
        highlights: [
            'Sun Gate (Inti Punku)',
            'Huayna Picchu Peak',
            'Inca Trail Trek',
            'Sacred Valley',
            'Aguas Calientes'
        ],
        bestTime: 'May – September (dry season)',
        rating: 4.9
    },
    {
        id: 'd4',
        name: 'Safari in Serengeti',
        country: 'Tanzania',
        continent: 'Africa',
        category: 'Wildlife',
        description: 'One of Africa\'s greatest wildlife spectacles — vast open savannahs teeming with lions, elephants, giraffes and the world-famous Great Migration of wildebeest and zebra.',
        images: [
            'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
            'https://images.unsplash.com/photo-1547970810-dc1eac37d174?w=800',
            'https://images.unsplash.com/photo-1504608524841-42584120d693?w=800',
            'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800'
        ],
        highlights: [
            'Great Migration',
            'Ngorongoro Crater',
            'Hot Air Balloon Safari',
            'Big Five Game Drive',
            'Maasai Village Visit'
        ],
        bestTime: 'June – October (Great Migration)',
        rating: 4.9
    },
    {
        id: 'd5',
        name: 'Kyoto',
        country: 'Japan',
        continent: 'Asia',
        category: 'Cultural',
        description: 'Japan\'s ancient capital, home to over 1,600 Buddhist temples, hundreds of Shinto shrines, immaculate gardens, geisha districts and some of the world\'s most refined cuisine.',
        images: [
            'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
            'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800',
            'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800',
            'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?w=800'
        ],
        highlights: [
            'Fushimi Inari Shrine',
            'Arashiyama Bamboo Grove',
            'Kinkaku-ji Golden Pavilion',
            'Gion Geisha District',
            'Philosopher\'s Path'
        ],
        bestTime: 'March – May (cherry blossom) or October – November (autumn)',
        rating: 4.8
    },
    {
        id: 'd6',
        name: 'Amalfi Coast',
        country: 'Italy',
        continent: 'Europe',
        category: 'Coastal',
        description: 'A stunning stretch of coastline on the southern edge of Italy\'s Sorrentine Peninsula, featuring precipitous cliffs, picturesque villages, terraced lemon groves and crystal-clear waters.',
        images: [
            'https://images.unsplash.com/photo-1534445538923-ab38668ef9b8?w=800',
            'https://images.unsplash.com/photo-1538681105587-85640961bf8b?w=800',
            'https://images.unsplash.com/photo-1612698093158-e07ac200d44e?w=800',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'
        ],
        highlights: [
            'Positano Village',
            'Path of the Gods Hike',
            'Ravello Gardens',
            'Boat Tour of Sea Caves',
            'Limoncello Tasting'
        ],
        bestTime: 'May – June or September – October',
        rating: 4.7
    },
    {
        id: 'd7',
        name: 'New Zealand Fjords',
        country: 'New Zealand',
        continent: 'Oceania',
        category: 'Adventure',
        description: 'Fiordland National Park — a remote wilderness of towering peaks, plunging fjords, ancient rainforests and roaring waterfalls. Milford Sound is the crown jewel.',
        images: [
            'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800',
            'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
            'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'
        ],
        highlights: [
            'Milford Sound Cruise',
            'Routeburn Track',
            'Doubtful Sound',
            'Kayaking in Fjords',
            'Bioluminescent Caves'
        ],
        bestTime: 'November – April',
        rating: 4.8
    },
    {
        id: 'd8',
        name: 'Petra',
        country: 'Jordan',
        continent: 'Asia',
        category: 'Heritage',
        description: 'The Rose City — a historical and archaeological city carved into rose-red cliffs by the Nabataeans over 2,000 years ago. One of the world\'s most extraordinary ancient sites.',
        images: [
            'https://images.unsplash.com/photo-1548786811-dd6e453ccca7?w=800',
            'https://images.unsplash.com/photo-1565019011521-b965d992ab48?w=800',
            'https://images.unsplash.com/photo-1601581874030-95f0d21fde4e?w=800',
            'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800'
        ],
        highlights: [
            'The Treasury (Al-Khazneh)',
            'The Siq Gorge',
            'Monastery (Ad Deir)',
            'High Place of Sacrifice',
            'Petra by Night'
        ],
        bestTime: 'March – May or September – November',
        rating: 4.8
    }
];
const seedPackages = [
    {
        id: 'p1',
        title: 'Ultimate Bali Escape',
        destinationId: 'd1',
        price: 1299,
        duration: 8,
        difficulty: 'Easy',
        includes: [
            'Round-trip flights',
            'Hotel (7 nights)',
            'Daily breakfast',
            'Private driver',
            'Temple entrance fees',
            'Cooking class'
        ],
        excludes: [
            'Travel insurance',
            'Personal expenses',
            'Optional tours',
            'Lunches & dinners'
        ],
        images: [
            'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
            'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800'
        ],
        itinerary: [
            {
                day: 1,
                title: 'Arrival in Bali',
                description: 'Transfer to hotel, welcome dinner in Seminyak.'
            },
            {
                day: 2,
                title: 'Ubud Cultural Day',
                description: 'Visit Monkey Forest, rice terraces, and Ubud Palace.'
            },
            {
                day: 3,
                title: 'Volcano Trek',
                description: 'Pre-dawn hike up Mount Batur for sunrise views.'
            },
            {
                day: 4,
                title: 'Temple Tour',
                description: 'Tanah Lot, Uluwatu cliff temple, and Kecak fire dance.'
            },
            {
                day: 5,
                title: 'Cooking & Crafts',
                description: 'Traditional Balinese cooking class and silver workshop.'
            },
            {
                day: 6,
                title: 'Beach & Surf',
                description: 'Full day at Seminyak and Canggu beaches with surf lesson.'
            },
            {
                day: 7,
                title: 'Nusa Penida Day Trip',
                description: 'Snorkelling with manta rays and Kelingking cliff.'
            },
            {
                day: 8,
                title: 'Departure',
                description: 'Morning spa, transfer to Ngurah Rai Airport.'
            }
        ]
    },
    {
        id: 'p2',
        title: 'Santorini Luxury Getaway',
        destinationId: 'd2',
        price: 2499,
        duration: 6,
        difficulty: 'Easy',
        includes: [
            'Business-class flights',
            'Boutique cave hotel (5 nights)',
            'Daily breakfast & dinner',
            'Caldera boat tour',
            'Wine tasting'
        ],
        excludes: [
            'Travel insurance',
            'Lunches',
            'Personal shopping',
            'Optional excursions'
        ],
        images: [
            'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
            'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800'
        ],
        itinerary: [
            {
                day: 1,
                title: 'Arrive in Santorini',
                description: 'Transfer to Oia, check-in to cave suite, sunset welcome dinner.'
            },
            {
                day: 2,
                title: 'Caldera Boat Tour',
                description: 'Full-day boat tour: hot springs, volcanic beaches, and snorkelling.'
            },
            {
                day: 3,
                title: 'Fira & Imerovigli',
                description: 'Hike from Fira to Oia along the caldera rim, wine tasting.'
            },
            {
                day: 4,
                title: 'Akrotiri & Red Beach',
                description: 'Archaeological site and the famous Red Beach.'
            },
            {
                day: 5,
                title: 'Leisure & Spa',
                description: 'Morning yoga, infinity pool, afternoon at leisure.'
            },
            {
                day: 6,
                title: 'Departure',
                description: 'Breakfast with caldera views, transfer to Santorini Airport.'
            }
        ]
    },
    {
        id: 'p3',
        title: 'Inca Trail Adventure',
        destinationId: 'd3',
        price: 1899,
        duration: 9,
        difficulty: 'Hard',
        includes: [
            'Flights to Cusco',
            'Accommodation (8 nights)',
            'Inca Trail permit',
            'Expert guide',
            'All meals on trail',
            'Porter service'
        ],
        excludes: [
            'Travel insurance',
            'Tips',
            'Personal gear',
            'Optional activities in Cusco'
        ],
        images: [
            'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800',
            'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800'
        ],
        itinerary: [
            {
                day: 1,
                title: 'Arrive in Cusco',
                description: 'Altitude acclimatisation, city tour, welcome dinner.'
            },
            {
                day: 2,
                title: 'Sacred Valley',
                description: 'Pisac market, Ollantaytambo fortress, overnight lodge.'
            },
            {
                day: 3,
                title: 'Inca Trail Day 1',
                description: 'Trailhead (KM82) to Ayapata camp — 12 km.'
            },
            {
                day: 4,
                title: 'Inca Trail Day 2',
                description: 'Dead Woman\'s Pass (4,215 m) — hardest but most rewarding day.'
            },
            {
                day: 5,
                title: 'Inca Trail Day 3',
                description: 'Cloud forest descent, Inca ruins at Wiñay Wayna.'
            },
            {
                day: 6,
                title: 'Inca Trail Day 4 — Machu Picchu',
                description: 'Sun Gate sunrise, guided tour of Machu Picchu.'
            },
            {
                day: 7,
                title: 'Machu Picchu Exploration',
                description: 'Huayna Picchu peak hike (optional), free afternoon.'
            },
            {
                day: 8,
                title: 'Return to Cusco',
                description: 'Train to Aguas Calientes, bus to Cusco, farewell dinner.'
            },
            {
                day: 9,
                title: 'Departure',
                description: 'Transfer to Alejandro Velasco Astete Airport.'
            }
        ]
    },
    {
        id: 'p4',
        title: 'Serengeti Safari Experience',
        destinationId: 'd4',
        price: 3499,
        duration: 7,
        difficulty: 'Moderate',
        includes: [
            'International flights',
            'Luxury tented camps (6 nights)',
            'All meals & park fees',
            'Expert safari guide',
            'Hot air balloon (1 morning)',
            'Maasai village visit'
        ],
        excludes: [
            'Travel insurance',
            'Tips',
            'Personal items',
            'Optional activities'
        ],
        images: [
            'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
            'https://images.unsplash.com/photo-1547970810-dc1eac37d174?w=800'
        ],
        itinerary: [
            {
                day: 1,
                title: 'Arrive Kilimanjaro',
                description: 'Transfer to Arusha, overnight briefing at lodge.'
            },
            {
                day: 2,
                title: 'Tarangire National Park',
                description: 'Game drive — famous for elephant herds and baobab trees.'
            },
            {
                day: 3,
                title: 'Ngorongoro Crater',
                description: 'Descend into the world\'s largest intact caldera for a full-day drive.'
            },
            {
                day: 4,
                title: 'Enter Serengeti',
                description: 'Drive to Central Serengeti, afternoon game drive.'
            },
            {
                day: 5,
                title: 'Balloon Safari',
                description: 'Pre-dawn balloon flight over the plains, champagne breakfast.'
            },
            {
                day: 6,
                title: 'Maasai Village & Sundowner',
                description: 'Cultural visit and sunset game drive.'
            },
            {
                day: 7,
                title: 'Departure',
                description: 'Morning game drive, fly to Kilimanjaro, international departure.'
            }
        ]
    },
    {
        id: 'p5',
        title: 'Kyoto & Tokyo Cultural Tour',
        destinationId: 'd5',
        price: 2199,
        duration: 10,
        difficulty: 'Easy',
        includes: [
            'Return flights',
            'Hotels (9 nights)',
            'JR Pass (7 days)',
            'Guided temple tours',
            'Tea ceremony',
            'Sumo experience'
        ],
        excludes: [
            'Travel insurance',
            'Most meals',
            'Personal shopping',
            'Optional activities'
        ],
        images: [
            'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
            'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800'
        ],
        itinerary: [
            {
                day: 1,
                title: 'Arrive Tokyo',
                description: 'Transfer, Shinjuku orientation walk.'
            },
            {
                day: 2,
                title: 'Tokyo Highlights',
                description: 'Shibuya crossing, Harajuku, Senso-ji Temple, Akihabara.'
            },
            {
                day: 3,
                title: 'Tokyo to Kyoto',
                description: 'Bullet train, afternoon at Fushimi Inari.'
            },
            {
                day: 4,
                title: 'Arashiyama',
                description: 'Bamboo grove, Tenryu-ji garden, monkey park, river boat.'
            },
            {
                day: 5,
                title: 'Tea Ceremony & Gion',
                description: 'Traditional tea ceremony, geisha district evening walk.'
            },
            {
                day: 6,
                title: 'Nara Day Trip',
                description: 'Friendly deer, Todai-ji temple, sake tasting.'
            },
            {
                day: 7,
                title: 'Kinkaku-ji & Zen Gardens',
                description: 'Golden Pavilion, Ryoan-ji rock garden, Philosopher\'s Path.'
            },
            {
                day: 8,
                title: 'Kyoto to Osaka',
                description: 'Osaka food tour — takoyaki, ramen, dotonbori.'
            },
            {
                day: 9,
                title: 'Osaka Castle & Shopping',
                description: 'Castle grounds, Dotonbori, free shopping.'
            },
            {
                day: 10,
                title: 'Departure',
                description: 'Transfer to Kansai International Airport.'
            }
        ]
    },
    {
        id: 'p6',
        title: 'Amalfi Coast Drive & Cruise',
        destinationId: 'd6',
        price: 2799,
        duration: 8,
        difficulty: 'Easy',
        includes: [
            'Flights to Naples',
            'Boutique hotels (7 nights)',
            'Breakfast daily',
            'Private boat tour',
            'Cooking class',
            'Wine & cheese tasting'
        ],
        excludes: [
            'Travel insurance',
            'Lunches & dinners',
            'Personal expenses'
        ],
        images: [
            'https://images.unsplash.com/photo-1534445538923-ab38668ef9b8?w=800',
            'https://images.unsplash.com/photo-1538681105587-85640961bf8b?w=800'
        ],
        itinerary: [
            {
                day: 1,
                title: 'Arrive Naples',
                description: 'Transfer to Positano, dinner overlooking the coast.'
            },
            {
                day: 2,
                title: 'Positano & Praiano',
                description: 'Beach day, cliff-side stroll, sunset aperitivo.'
            },
            {
                day: 3,
                title: 'Path of the Gods',
                description: 'Scenic hike from Bomerano to Positano, 7 km.'
            },
            {
                day: 4,
                title: 'Amalfi Town & Ravello',
                description: 'Cathedral, paper museum, Villa Rufolo gardens.'
            },
            {
                day: 5,
                title: 'Private Boat Tour',
                description: 'Explore sea caves, hidden beaches, and Capri island.'
            },
            {
                day: 6,
                title: 'Cooking Class',
                description: 'Morning market, afternoon Neapolitan cooking class.'
            },
            {
                day: 7,
                title: 'Sorrento & Pompeii',
                description: 'Limoncello farm visit, ruins of Pompeii.'
            },
            {
                day: 8,
                title: 'Departure',
                description: 'Transfer to Naples International Airport.'
            }
        ]
    }
];
function seedIfEmpty() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (!localStorage.getItem('tour_destinations')) {
        localStorage.setItem('tour_destinations', JSON.stringify(seedDestinations));
    }
    if (!localStorage.getItem('tour_packages')) {
        localStorage.setItem('tour_packages', JSON.stringify(seedPackages));
    }
    if (!localStorage.getItem('tour_reviews')) {
        localStorage.setItem('tour_reviews', JSON.stringify([]));
    }
    if (!localStorage.getItem('tour_bookings')) {
        localStorage.setItem('tour_bookings', JSON.stringify([]));
    }
    if (!localStorage.getItem('tour_itineraries')) {
        localStorage.setItem('tour_itineraries', JSON.stringify([]));
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/context/DataContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataProvider",
    ()=>DataProvider,
    "useData",
    ()=>useData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seed$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/seed.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
const DataContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function DataProvider({ children }) {
    _s();
    const [destinations, setDestinations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [packages, setPackages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [reviews, setReviews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [bookings, setBookings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [itineraries, setItineraries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataProvider.useEffect": ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seed$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["seedIfEmpty"])();
            setDestinations((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getItem"])('tour_destinations') ?? []);
            setPackages((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getItem"])('tour_packages') ?? []);
            setReviews((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getItem"])('tour_reviews') ?? []);
            setBookings((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getItem"])('tour_bookings') ?? []);
            setItineraries((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getItem"])('tour_itineraries') ?? []);
        }
    }["DataProvider.useEffect"], []);
    const addReview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[addReview]": (review)=>{
            setReviews({
                "DataProvider.useCallback[addReview]": (prev)=>{
                    const next = [
                        ...prev,
                        review
                    ];
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_reviews', next);
                    return next;
                }
            }["DataProvider.useCallback[addReview]"]);
        }
    }["DataProvider.useCallback[addReview]"], []);
    const deleteReview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[deleteReview]": (id)=>{
            setReviews({
                "DataProvider.useCallback[deleteReview]": (prev)=>{
                    const next = prev.filter({
                        "DataProvider.useCallback[deleteReview].next": (r)=>r.id !== id
                    }["DataProvider.useCallback[deleteReview].next"]);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_reviews', next);
                    return next;
                }
            }["DataProvider.useCallback[deleteReview]"]);
        }
    }["DataProvider.useCallback[deleteReview]"], []);
    const addBooking = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[addBooking]": (booking)=>{
            setBookings({
                "DataProvider.useCallback[addBooking]": (prev)=>{
                    const next = [
                        ...prev,
                        booking
                    ];
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_bookings', next);
                    return next;
                }
            }["DataProvider.useCallback[addBooking]"]);
        }
    }["DataProvider.useCallback[addBooking]"], []);
    const cancelBooking = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[cancelBooking]": (id)=>{
            setBookings({
                "DataProvider.useCallback[cancelBooking]": (prev)=>{
                    const next = prev.map({
                        "DataProvider.useCallback[cancelBooking].next": (b)=>b.id === id ? {
                                ...b,
                                status: 'cancelled'
                            } : b
                    }["DataProvider.useCallback[cancelBooking].next"]);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_bookings', next);
                    return next;
                }
            }["DataProvider.useCallback[cancelBooking]"]);
        }
    }["DataProvider.useCallback[cancelBooking]"], []);
    const addItinerary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[addItinerary]": (itinerary)=>{
            setItineraries({
                "DataProvider.useCallback[addItinerary]": (prev)=>{
                    const next = [
                        ...prev,
                        itinerary
                    ];
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_itineraries', next);
                    return next;
                }
            }["DataProvider.useCallback[addItinerary]"]);
        }
    }["DataProvider.useCallback[addItinerary]"], []);
    const updateItinerary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[updateItinerary]": (itinerary)=>{
            setItineraries({
                "DataProvider.useCallback[updateItinerary]": (prev)=>{
                    const next = prev.map({
                        "DataProvider.useCallback[updateItinerary].next": (i)=>i.id === itinerary.id ? itinerary : i
                    }["DataProvider.useCallback[updateItinerary].next"]);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_itineraries', next);
                    return next;
                }
            }["DataProvider.useCallback[updateItinerary]"]);
        }
    }["DataProvider.useCallback[updateItinerary]"], []);
    const deleteItinerary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[deleteItinerary]": (id)=>{
            setItineraries({
                "DataProvider.useCallback[deleteItinerary]": (prev)=>{
                    const next = prev.filter({
                        "DataProvider.useCallback[deleteItinerary].next": (i)=>i.id !== id
                    }["DataProvider.useCallback[deleteItinerary].next"]);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setItem"])('tour_itineraries', next);
                    return next;
                }
            }["DataProvider.useCallback[deleteItinerary]"]);
        }
    }["DataProvider.useCallback[deleteItinerary]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DataContext.Provider, {
        value: {
            destinations,
            packages,
            reviews,
            bookings,
            itineraries,
            addReview,
            deleteReview,
            addBooking,
            cancelBooking,
            addItinerary,
            updateItinerary,
            deleteItinerary
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/DataContext.tsx",
        lineNumber: 97,
        columnNumber: 5
    }, this);
}
_s(DataProvider, "fPP4kBiVCQ1xNrvm5KJzf4WweD0=");
_c = DataProvider;
function useData() {
    _s1();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(DataContext);
    if (!ctx) throw new Error('useData must be inside DataProvider');
    return ctx;
}
_s1(useData, "/dMy7t63NXD4eYACoT93CePwGrg=");
var _c;
__turbopack_context__.k.register(_c, "DataProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plane$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plane.js [app-client] (ecmascript) <export default as Plane>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/AuthContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const navLinks = [
    {
        href: '/',
        label: 'Home'
    },
    {
        href: '/destinations',
        label: 'Destinations'
    },
    {
        href: '/packages',
        label: 'Packages'
    },
    {
        href: '/planner',
        label: 'Trip Planner'
    },
    {
        href: '/reviews',
        label: 'Reviews'
    }
];
function Navbar() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { currentUser, logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleLogout = ()=>{
        logout();
        router.push('/');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between h-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "flex items-center gap-2 text-primary-600 font-bold text-xl",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plane$3e$__["Plane"], {
                                    className: "w-6 h-6"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 33,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "WanderVista"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden md:flex items-center gap-6",
                            children: navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: link.href,
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-sm font-medium transition-colors hover:text-primary-600', pathname === link.href ? 'text-primary-600' : 'text-gray-600'),
                                    children: link.label
                                }, link.href, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 39,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden md:flex items-center gap-3",
                            children: currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/dashboard",
                                        className: "flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/Navbar.tsx",
                                                lineNumber: 56,
                                                columnNumber: 19
                                            }, this),
                                            currentUser.name
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Navbar.tsx",
                                        lineNumber: 55,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleLogout,
                                        className: "flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-red-500 transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/components/Navbar.tsx",
                                                lineNumber: 63,
                                                columnNumber: 19
                                            }, this),
                                            "Logout"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Navbar.tsx",
                                        lineNumber: 59,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/auth/login",
                                        className: "text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors",
                                        children: "Login"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Navbar.tsx",
                                        lineNumber: 69,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/auth/register",
                                        className: "bg-primary-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors",
                                        children: "Register"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Navbar.tsx",
                                        lineNumber: 72,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true)
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "md:hidden p-2 rounded-md text-gray-600",
                            onClick: ()=>setOpen(!open),
                            children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/components/Navbar.tsx",
                                lineNumber: 80,
                                columnNumber: 21
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/components/Navbar.tsx",
                                lineNumber: 80,
                                columnNumber: 49
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Navbar.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2",
                children: [
                    navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: link.href,
                            onClick: ()=>setOpen(false),
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('block py-2 text-sm font-medium transition-colors hover:text-primary-600', pathname === link.href ? 'text-primary-600' : 'text-gray-600'),
                            children: link.label
                        }, link.href, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 88,
                            columnNumber: 13
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-2 border-t border-gray-100",
                        children: currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/dashboard",
                                    onClick: ()=>setOpen(false),
                                    className: "block py-2 text-sm font-medium text-gray-700",
                                    children: currentUser.name
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 103,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        handleLogout();
                                        setOpen(false);
                                    },
                                    className: "block py-2 text-sm font-medium text-red-500",
                                    children: "Logout"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 104,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/auth/login",
                                    onClick: ()=>setOpen(false),
                                    className: "block py-2 text-sm font-medium text-gray-600",
                                    children: "Login"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 108,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/auth/register",
                                    onClick: ()=>setOpen(false),
                                    className: "block py-2 text-sm font-medium text-primary-600",
                                    children: "Register"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 109,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Navbar.tsx",
                lineNumber: 86,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Navbar.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(Navbar, "rW39HArUmJlUrpyZjSyUNisqzWQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_58ab4fb4._.js.map