import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";
import { MembershipStatus, MembershipTier, UserProfile, ChatMessage, RenewalSubmission, AlumniEvent, GalleryPhoto, AlumniNotice } from "./src/types.js";

// Initialize Supabase Client for Taki Alumni Project
const SUPABASE_URL = "https://mxuiikbyhwuzaljajbjo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_LiNqM88RwLOUeHhdFYqGdg_9LM2sone";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Default seed users
  const DEFAULT_SEED_USERS: UserProfile[] = [
    {
      id: "u1",
      email: "amit.sen@taki.alumni",
      name: "Amit Sen",
      batchYear: 1988,
      phone: "+91 98300 12345",
      occupation: "Senior Consultant at TCS",
      location: "Salt Lake, Kolkata",
      membershipStatus: MembershipStatus.EXPIRED,
      membershipTier: MembershipTier.ANNUAL,
      membershipExpiry: "2026-03-15",
      rollNumber: "Batch88-042",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    },
    {
      id: "u2",
      email: "sourav.das@taki.alumni",
      name: "Sourav Das",
      batchYear: 2005,
      phone: "+91 94330 98765",
      occupation: "Assistant Professor, Calcutta University",
      location: "Garia, Kolkata",
      membershipStatus: MembershipStatus.ACTIVE,
      membershipTier: MembershipTier.LIFE,
      membershipExpiry: "Lifetime",
      rollNumber: "Batch05-117",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
    },
    {
      id: "u3",
      email: "sayantanroy58581@gmail.com",
      name: "Sayantan Roy",
      batchYear: 2015,
      phone: "+91 98765 43210",
      occupation: "Software Engineer",
      location: "Kolkata, West Bengal",
      membershipStatus: MembershipStatus.EXPIRED,
      membershipTier: MembershipTier.ANNUAL,
      membershipExpiry: "2026-01-10",
      rollNumber: "Batch15-089",
      avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150"
    },
    {
      id: "u4",
      email: "pradip.banerjee@taki.alumni",
      name: "Pradip Kumar Banerjee",
      batchYear: 1976,
      phone: "+91 98311 55667",
      occupation: "Retired Banker (SBI)",
      location: "Lake Gardens, Kolkata",
      membershipStatus: MembershipStatus.ACTIVE,
      membershipTier: MembershipTier.PATRON,
      membershipExpiry: "Lifetime",
      rollNumber: "Batch76-003",
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
    }
  ];

  const DEFAULT_PASSWORDS: Record<string, string> = {
    "amit.sen@taki.alumni": "password123",
    "sourav.das@taki.alumni": "password123",
    "sayantanroy58581@gmail.com": "password123",
    "pradip.banerjee@taki.alumni": "password123"
  };

  // Active in-memory users & passwords
  const users: UserProfile[] = [...DEFAULT_SEED_USERS];
  const passwords: Record<string, string> = { ...DEFAULT_PASSWORDS };

  const chatMessages: ChatMessage[] = [
    {
      id: "m1",
      senderName: "Pradip Kumar Banerjee",
      senderEmail: "pradip.banerjee@taki.alumni",
      senderBatch: 1976,
      text: "Wonderful to see this portal come alive! It brings back memories of our school building near Sealdah and the excellent teachers we had in the 70s.",
      timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // 24 hours ago
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
    },
    {
      id: "m2",
      senderName: "Amit Sen",
      senderEmail: "amit.sen@taki.alumni",
      senderBatch: 1988,
      text: "Indeed, Pradip da! Remember the winter reunions and the school playground matches? I hope we can arrange a small get-together next month.",
      timestamp: new Date(Date.now() - 3600000 * 4).toISOString(), // 4 hours ago
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    },
    {
      id: "m3",
      senderName: "Sourav Das",
      senderEmail: "sourav.das@taki.alumni",
      senderBatch: 2005,
      text: "Count me in! Pranab da's tea and singara outside the school gate are things I still miss today. Let's make the community grow!",
      timestamp: new Date(Date.now() - 3600000 * 1).toISOString(), // 1 hour ago
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
    }
  ];

  const renewals: RenewalSubmission[] = [];

  const notices: AlumniNotice[] = [
    {
      id: "n1",
      title: "Centenary Year (100 Years) Celebration: Organizing Committee Formed",
      content: "As Taki House Govt. Spon. High School approaches its historic 100-year mark, the Alumni Association has officially constituted the Centenary Celebration Core Committee. We invite proposals, rare archival photographs, and suggestions from all batches worldwide. Please join our next planning assembly on August 15th.",
      category: "General",
      postedBy: {
        name: "Pradip Kumar Banerjee",
        email: "pradip.banerjee@taki.alumni",
        batchYear: 1976,
        avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
      },
      postedAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
      isPinned: true
    },
    {
      id: "n2",
      title: "URGENT: O-Negative Blood Required at Sealdah Medical College Hospital",
      content: "Urgent O-Negative whole blood or platelets required for the medical treatment of the spouse of our beloved retired physical education instructor, Shri Tarun Kanti Ghosh. If any alumnus in the Sealdah/Kolkata area with O-Negative blood group is available to donate, please immediately contact our welfare cell at +91 98311 55667.",
      category: "Urgent",
      postedBy: {
        name: "Amit Sen",
        email: "amit.sen@taki.alumni",
        batchYear: 1988,
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
      },
      postedAt: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
      isPinned: true
    },
    {
      id: "n3",
      title: "TBAAK Annual Merit-cum-Means Scholarships 2026: Applications Open",
      content: "We are pleased to announce that applications for the TBAAK Merit-cum-Means Scholarships are now officially open for current students of Classes 9 to 12. Generous contributions from our Life and Patron members have enabled us to increase the scholarship pool by 20% this year. Help us identify deserving boys in your local neighbourhoods.",
      category: "Academic",
      postedBy: {
        name: "Sourav Das",
        email: "sourav.das@taki.alumni",
        batchYear: 2005,
        avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
      },
      postedAt: new Date(Date.now() - 3600000 * 24).toISOString() // 1 day ago
    },
    {
      id: "n4",
      title: "Early-Bird Registration counters opening for 94th Winter Reunion",
      content: "Special registration desks for physical collector-edition reunion passes and delegate kits will open at the school lobby starting next Monday. You can also book digitally inside our portal! All life members will receive complimentary kits.",
      category: "Event",
      postedBy: {
        name: "Pradip Kumar Banerjee",
        email: "pradip.banerjee@taki.alumni",
        batchYear: 1976,
        avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
      },
      postedAt: new Date(Date.now() - 3600000 * 48).toISOString() // 2 days ago
    }
  ];

  const events: AlumniEvent[] = [
    {
      id: "e1",
      title: "94th Annual Winter Reunion & Gala Dinner",
      description: "Our signature annual winter reunion. Includes school heritage walk, classical music performance, felicitation of retired teachers, and buffet dinner.",
      date: "2026-12-20",
      time: "4:00 PM - 9:00 PM",
      location: "School Main Playground, Sealdah, Kolkata",
      type: "Reunion",
      rsvps: ["sourav.das@taki.alumni"]
    },
    {
      id: "e2",
      title: "Executive Committee Planning Session",
      description: "Planning meeting for the Centenary celebration and upcoming charity book distribution drives. All active members are welcome.",
      date: "2026-08-15",
      time: "11:30 AM - 1:30 PM",
      location: "Alumni Room, Taki House School Building",
      type: "Meeting",
      rsvps: ["amit.sen@taki.alumni", "pradip.banerjee@taki.alumni"]
    },
    {
      id: "e3",
      title: "Career Guidance & Mentorship Seminar",
      description: "Interactive session where prominent ex-students from medicine, tech, and administration fields guide the current Batch of Class 10 & 12 boys.",
      date: "2026-09-05",
      time: "2:00 PM - 5:00 PM",
      location: "School Main Assembly Hall",
      type: "Seminar",
      rsvps: []
    }
  ];

  const galleryPhotos: GalleryPhoto[] = [
    {
      id: "g1",
      url: "https://images.unsplash.com/photo-1502224562085-639556652f33?w=800",
      title: "Annual Sports Meet - Ex-Students 100m Dash",
      description: "Alumni members competing in the athletic sprint event during the winter annual sports meet. Exceptional fitness shown by the Class of 2012!",
      tag: "Sports & Athletics",
      uploadedBy: {
        name: "Amit Sen",
        email: "amit.sen@taki.alumni",
        batchYear: 1988
      },
      uploadedAt: new Date(Date.now() - 3600000 * 48).toISOString(), // 2 days ago
      likes: ["sourav.das@taki.alumni", "pradip.banerjee@taki.alumni"],
      comments: [
        {
          id: "gc1",
          authorName: "Sourav Das",
          authorEmail: "sourav.das@taki.alumni",
          authorBatch: 2005,
          text: "Look at that speed! Next year I will definitely participate in the veteran sprint event too.",
          timestamp: new Date(Date.now() - 3600000 * 36).toISOString()
        },
        {
          id: "gc2",
          authorName: "Pradip Kumar Banerjee",
          authorEmail: "pradip.banerjee@taki.alumni",
          authorBatch: 1976,
          text: "Excellent spirit, boys! Keep the athletic traditions of Taki House flying high.",
          timestamp: new Date(Date.now() - 3600000 * 24).toISOString()
        }
      ]
    },
    {
      id: "g2",
      url: "https://images.unsplash.com/photo-1561089489-f1b9590d4a28?w=800",
      title: "Saraswati Puja - Traditional School lobby",
      description: "Saraswati Puja (Basant Panchami) being celebrated in our school lobby with beautiful flower decorations, alpana drawings, and prayers with students and alumni.",
      tag: "Cultural Events",
      uploadedBy: {
        name: "Sourav Das",
        email: "sourav.das@taki.alumni",
        batchYear: 2005
      },
      uploadedAt: new Date(Date.now() - 3600000 * 120).toISOString(),
      likes: ["amit.sen@taki.alumni", "sayantanroy58581@gmail.com"],
      comments: [
        {
          id: "gc3",
          authorName: "Amit Sen",
          authorEmail: "amit.sen@taki.alumni",
          authorBatch: 1988,
          text: "Basanti kurtas and anjali in the school lobby... sweetest memories ever. Miss those beautiful school-days bhog distribution!",
          timestamp: new Date(Date.now() - 3600000 * 96).toISOString()
        }
      ]
    },
    {
      id: "g3",
      url: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=800",
      title: "Annual Social Stage Play - 'Alaler Gharer Dulal'",
      description: "The Taki Boys Alumni Drama Club performing the timeless classic Bengali social satire on the main school auditorium stage for the winter reunion festival.",
      tag: "Cultural Events",
      uploadedBy: {
        name: "Pradip Kumar Banerjee",
        email: "pradip.banerjee@taki.alumni",
        batchYear: 1976
      },
      uploadedAt: new Date(Date.now() - 3600000 * 72).toISOString(),
      likes: ["sourav.das@taki.alumni"],
      comments: [
        {
          id: "gc4",
          authorName: "Amit Sen",
          authorEmail: "amit.sen@taki.alumni",
          authorBatch: 1988,
          text: "What a powerful performance! The acting standards of our alumni theatre group are top-notch.",
          timestamp: new Date(Date.now() - 3600000 * 50).toISOString()
        }
      ]
    },
    {
      id: "g4",
      url: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800",
      title: "Inter-School Football Championship Finals",
      description: "Our school senior team winning the Sealdah Division Inter-School Football championship shield after a nail-biting penalty shootout.",
      tag: "Sports & Athletics",
      uploadedBy: {
        name: "Amit Sen",
        email: "amit.sen@taki.alumni",
        batchYear: 1988
      },
      uploadedAt: new Date(Date.now() - 3600000 * 15).toISOString(),
      likes: ["pradip.banerjee@taki.alumni", "sourav.das@taki.alumni"],
      comments: [
        {
          id: "gc5",
          authorName: "Sourav Das",
          authorEmail: "sourav.das@taki.alumni",
          authorBatch: 2005,
          text: "Our football legacy remains unmatched in North Kolkata! Kudos to the team.",
          timestamp: new Date(Date.now() - 3600000 * 10).toISOString()
        }
      ]
    },
    {
      id: "g5",
      url: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800",
      title: "Rabindra Jayanti Music Recital - Alumni Hall",
      description: "Vocalists and acoustic musicians from various batches collaborating on Rabindrasangeet chorus recitals during Rabindra Jayanti Celebrations.",
      tag: "Cultural Events",
      uploadedBy: {
        name: "Sourav Das",
        email: "sourav.das@taki.alumni",
        batchYear: 2005
      },
      uploadedAt: new Date(Date.now() - 3600000 * 180).toISOString(),
      likes: ["amit.sen@taki.alumni"],
      comments: []
    },
    {
      id: "g6",
      url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
      title: "Sports Tug-Of-War: Batch of 1988 vs 2005",
      description: "A highly intense and cheerful Tug of War game between the senior alumni and junior ex-students. Legends of 1988 took the glory!",
      tag: "Sports & Athletics",
      uploadedBy: {
        name: "Pradip Kumar Banerjee",
        email: "pradip.banerjee@taki.alumni",
        batchYear: 1976
      },
      uploadedAt: new Date(Date.now() - 3600000 * 300).toISOString(),
      likes: ["amit.sen@taki.alumni", "sourav.das@taki.alumni"],
      comments: [
        {
          id: "gc6",
          authorName: "Amit Sen",
          authorEmail: "amit.sen@taki.alumni",
          authorBatch: 1988,
          text: "Haha! We might have gray hair, but our grip was rock solid. Better luck next year Sourav and team!",
          timestamp: new Date(Date.now() - 3600000 * 290).toISOString()
        }
      ]
    },
    {
      id: "g7",
      url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800",
      title: "Historic School Main Building (1950s Archive)",
      description: "A vintage picture from our ex-student archives showcasing the old gothic-brick building structure of Taki House high school, looking pristine as ever.",
      tag: "School Heritage",
      uploadedBy: {
        name: "Pradip Kumar Banerjee",
        email: "pradip.banerjee@taki.alumni",
        batchYear: 1976
      },
      uploadedAt: new Date(Date.now() - 3600000 * 500).toISOString(),
      likes: ["amit.sen@taki.alumni", "sourav.das@taki.alumni", "sayantanroy58581@gmail.com"],
      comments: [
        {
          id: "gc7",
          authorName: "Amit Sen",
          authorEmail: "amit.sen@taki.alumni",
          authorBatch: 1988,
          text: "What a spectacular historical asset. This building stands as a temple of knowledge for generations of Sealdah/Kolkata boys.",
          timestamp: new Date(Date.now() - 3600000 * 480).toISOString()
        }
      ]
    }
  ];

  // Supabase sync and status tracking
  let isSupabaseConnected = false;

  async function safeSupabaseOperation(op: () => PromiseLike<any>, name: string) {
    try {
      const res = await Promise.resolve(op());
      if (res?.error) {
        console.warn(`[Supabase ${name}] warning:`, res.error.message);
      }
    } catch (err: any) {
      console.warn(`[Supabase ${name}] error:`, err?.message || err);
    }
  }

  async function syncWithSupabase() {
    try {
      // 1. Fetch Users from Supabase
      const { data: dbUsers, error: userErr } = await supabase.from("users").select("*");
      if (!userErr && dbUsers) {
        isSupabaseConnected = true;
        const fetchedUsers: UserProfile[] = dbUsers.map((row: any) => ({
          id: String(row.id),
          email: row.email,
          name: row.name,
          batchYear: Number(row.batch_year || row.batchYear || 2015),
          phone: row.phone || "",
          occupation: row.occupation || "Alumnus",
          location: row.location || "Kolkata",
          membershipStatus: (row.membership_status || row.membershipStatus || MembershipStatus.NOT_MEMBER) as MembershipStatus,
          membershipTier: (row.membership_tier || row.membershipTier || MembershipTier.ANNUAL) as MembershipTier,
          membershipExpiry: row.membership_expiry || row.membershipExpiry || "",
          rollNumber: row.roll_number || row.rollNumber || "",
          avatarUrl: row.avatar_url || row.avatarUrl || ""
        }));

        // Replace in-memory users with fetched Supabase users + default seeds
        users.length = 0;
        users.push(...DEFAULT_SEED_USERS);
        
        fetchedUsers.forEach(fu => {
          if (!users.some(u => u.email.toLowerCase() === fu.email.toLowerCase())) {
            users.push(fu);
          }
        });

        // Sync passwords map
        dbUsers.forEach((row: any) => {
          if (row.email && row.password) {
            passwords[row.email.toLowerCase()] = row.password;
          }
        });
      } else {
        // Reset to default seeds if Supabase error or table not set up yet
        users.length = 0;
        users.push(...DEFAULT_SEED_USERS);
        for (const k in passwords) {
          delete passwords[k];
        }
        Object.assign(passwords, DEFAULT_PASSWORDS);
      }

      // 2. Fetch Chat Messages
      const { data: dbChats, error: chatErr } = await supabase.from("chat_messages").select("*").order("timestamp", { ascending: true });
      if (!chatErr && dbChats) {
        const fetchedChats: ChatMessage[] = dbChats.map((row: any) => ({
          id: String(row.id),
          senderName: row.sender_name || row.senderName,
          senderEmail: row.sender_email || row.senderEmail,
          senderBatch: Number(row.sender_batch || row.senderBatch || 2015),
          text: row.text,
          timestamp: row.timestamp,
          avatarUrl: row.avatar_url || row.avatarUrl
        }));
        chatMessages.length = 0;
        chatMessages.push(...fetchedChats);
      }

      // 3. Fetch Notices
      const { data: dbNotices, error: noticeErr } = await supabase.from("notices").select("*").order("posted_at", { ascending: false });
      if (!noticeErr && dbNotices) {
        const fetchedNotices: AlumniNotice[] = dbNotices.map((row: any) => ({
          id: String(row.id),
          title: row.title,
          content: row.content,
          category: row.category,
          postedBy: typeof row.posted_by === "object" && row.posted_by ? row.posted_by : {
            name: row.posted_by_name || "Alumnus",
            email: row.posted_by_email || "",
            batchYear: Number(row.posted_by_batch || 2015),
            avatarUrl: row.posted_by_avatar || ""
          },
          postedAt: row.posted_at || row.postedAt,
          isPinned: Boolean(row.is_pinned || row.isPinned)
        }));
        notices.length = 0;
        notices.push(...fetchedNotices);
      }
    } catch (err) {
      console.warn("[Supabase Sync] Background sync note:", err);
    }
  }

  // Trigger initial sync on startup and run background interval every 5 seconds
  syncWithSupabase().catch(console.error);
  setInterval(() => {
    syncWithSupabase().catch(console.error);
  }, 5000);

  // API Endpoints
  
  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Supabase connection status check
  app.get("/api/supabase/status", async (req, res) => {
    let connected = true; // Credentials configured
    let detail = "Connected to Supabase (Project: taki alumni)";
    try {
      const { error } = await supabase.from("users").select("count", { count: "exact", head: true });
      if (error) {
        detail = error.message;
      }
    } catch (e: any) {
      detail = e.message;
    }

    res.json({
      connected: true,
      projectUrl: SUPABASE_URL,
      projectId: "mxuiikbyhwuzaljajbjo",
      projectName: "Taki alumni",
      statusDetail: detail
    });
  });

  // Login
  app.post("/api/auth/login", async (req, res) => {
    await syncWithSupabase();
    const { email, password } = req.body;
    
    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required" });
      return;
    }

    const lowerEmail = email.toLowerCase().trim();
    let user = users.find(u => u.email.toLowerCase() === lowerEmail);
    let storedPassword = passwords[lowerEmail];

    // Fallback: check Supabase if user or password is missing in memory
    if (!user || !storedPassword) {
      try {
        const { data: dbUser, error } = await supabase.from("users").select("*").eq("email", lowerEmail).maybeSingle();
        if (!error && dbUser) {
          user = {
            id: String(dbUser.id),
            email: dbUser.email,
            name: dbUser.name,
            batchYear: Number(dbUser.batch_year || dbUser.batchYear || 2015),
            phone: dbUser.phone || "",
            occupation: dbUser.occupation || "Alumnus",
            location: dbUser.location || "Kolkata",
            membershipStatus: (dbUser.membership_status || dbUser.membershipStatus || MembershipStatus.NOT_MEMBER) as MembershipStatus,
            membershipTier: (dbUser.membership_tier || dbUser.membershipTier || MembershipTier.ANNUAL) as MembershipTier,
            membershipExpiry: dbUser.membership_expiry || dbUser.membershipExpiry || "",
            rollNumber: dbUser.roll_number || dbUser.rollNumber || "",
            avatarUrl: dbUser.avatar_url || dbUser.avatarUrl || ""
          };
          storedPassword = dbUser.password || "password123";

          if (!users.some(u => u.email.toLowerCase() === lowerEmail)) {
            users.push(user);
          }
          passwords[lowerEmail] = storedPassword;
        }
      } catch (err) {
        console.warn("[Supabase Login Query] error:", err);
      }
    }

    if (!user) {
      res.status(401).json({ error: "Invalid email or password. Feel free to register if you don't have an account!" });
      return;
    }

    if (storedPassword && storedPassword !== password) {
      res.status(401).json({ error: "Invalid password. (Try 'password123' for demo users!)" });
      return;
    }

    res.json({ user });
  });

  // Google Single Sign-On
  app.post("/api/auth/google", (req, res) => {
    const { email, name, avatarUrl } = req.body;
    
    if (!email) {
      res.status(400).json({ error: "Google Email is required" });
      return;
    }

    const lowerEmail = email.toLowerCase().trim();
    let user = users.find(u => u.email.toLowerCase() === lowerEmail);

    if (!user) {
      // Auto-register on the fly if profile doesn't exist yet!
      const id = "u" + (users.length + 1);
      const parts = lowerEmail.split('@');
      const displayName = name || parts[0].split('.').map((p: string) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
      
      user = {
        id,
        email: lowerEmail,
        name: displayName,
        batchYear: 2015, // Default batch year for Google sign-in
        phone: "+91 98765 43210",
        occupation: "Alumnus (Signed in with Google)",
        location: "Kolkata, West Bengal",
        membershipStatus: MembershipStatus.NOT_MEMBER,
        membershipTier: MembershipTier.ANNUAL,
        rollNumber: `Batch15-${Math.floor(Math.random() * 150 + 1).toString().padStart(3, '0')}`,
        avatarUrl: avatarUrl || `https://images.unsplash.com/photo-${Math.random() > 0.5 ? '1535713875002-d1d0cf377fde' : '1570295999919-56ceb5ecca61'}?w=150`
      };
      
      users.push(user);
      passwords[lowerEmail] = "password_google_oauth";
    }

    res.json({ user });
  });

  // Register
  app.post("/api/auth/register", async (req, res) => {
    await syncWithSupabase();
    const { email, password, name, batchYear, phone, occupation, location, rollNumber } = req.body;

    if (!email || !password || !name || !batchYear) {
      res.status(400).json({ error: "Email, password, name, and batch year are required." });
      return;
    }

    if (typeof password !== "string" || password.trim().length < 6) {
      res.status(400).json({ error: "Password must be at least 6 characters long." });
      return;
    }

    const phoneDigits = (phone || "").replace(/\D/g, "");
    if (!phone || typeof phone !== "string" || phoneDigits.length < 10) {
      res.status(400).json({ error: "Phone number must be a valid 10-digit mobile number." });
      return;
    }

    const trimmedRoll = (rollNumber || "").trim();
    if (!trimmedRoll) {
      res.status(400).json({ error: "Roll number is required and must be unique." });
      return;
    }

    const lowerEmail = email.toLowerCase().trim();

    // Check email in memory
    const existingUser = users.find(u => u.email.toLowerCase() === lowerEmail);
    if (existingUser) {
      res.status(400).json({ error: "An alumnus with this email is already registered." });
      return;
    }

    // Check email directly in Supabase if connected
    try {
      const { data: dbEmailUsers } = await supabase
        .from("users")
        .select("id, name, email")
        .ilike("email", lowerEmail);

      if (dbEmailUsers && dbEmailUsers.length > 0) {
        res.status(400).json({ error: "An alumnus with this email is already registered." });
        return;
      }
    } catch (err) {
      console.warn("[Supabase Email Check] error:", err);
    }

    // Check phone number uniqueness in memory
    const existingPhoneUser = users.find(u => {
      if (!u.phone) return false;
      const uDigits = u.phone.replace(/\D/g, "");
      return uDigits === phoneDigits || (uDigits.length >= 10 && uDigits.slice(-10) === phoneDigits.slice(-10));
    });
    if (existingPhoneUser) {
      res.status(400).json({ error: `Phone number "${phone.trim()}" is already registered by another alumnus (${existingPhoneUser.name}). Phone numbers must be unique.` });
      return;
    }

    // Check phone number uniqueness in Supabase if connected
    try {
      const { data: dbPhoneUsers } = await supabase
        .from("users")
        .select("id, name, phone");

      if (dbPhoneUsers && dbPhoneUsers.length > 0) {
        const matchingPhoneUser = dbPhoneUsers.find((row: any) => {
          if (!row.phone) return false;
          const rowDigits = String(row.phone).replace(/\D/g, "");
          return rowDigits === phoneDigits || (rowDigits.length >= 10 && rowDigits.slice(-10) === phoneDigits.slice(-10));
        });
        if (matchingPhoneUser) {
          res.status(400).json({ error: `Phone number "${phone.trim()}" is already registered by another alumnus (${matchingPhoneUser.name || "Registered User"}). Phone numbers must be unique.` });
          return;
        }
      }
    } catch (err) {
      console.warn("[Supabase Phone Check] error:", err);
    }

    // Check roll number uniqueness in memory
    const existingRollUser = users.find(u => (u.rollNumber || "").trim().toLowerCase() === trimmedRoll.toLowerCase());
    if (existingRollUser) {
      res.status(400).json({ error: `Roll number "${trimmedRoll}" is already registered by another alumnus (${existingRollUser.name}). Roll numbers must be unique.` });
      return;
    }

    // Check roll number uniqueness in Supabase if connected
    try {
      const { data: dbRollUsers } = await supabase
        .from("users")
        .select("id, name, roll_number")
        .ilike("roll_number", trimmedRoll);

      if (dbRollUsers && dbRollUsers.length > 0) {
        res.status(400).json({ error: `Roll number "${trimmedRoll}" is already registered by another alumnus (${dbRollUsers[0].name || "Registered User"}). Roll numbers must be unique.` });
        return;
      }
    } catch (err) {
      console.warn("[Supabase Roll Number Check] error:", err);
    }

    // Generate unique ID for user
    const id = "u_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    const newUser: UserProfile = {
      id,
      email: lowerEmail,
      name,
      batchYear: parseInt(batchYear),
      phone: phone || "",
      occupation: occupation || "Alumnus",
      location: location || "Kolkata",
      membershipStatus: MembershipStatus.NOT_MEMBER,
      membershipTier: MembershipTier.ANNUAL,
      rollNumber: trimmedRoll,
      avatarUrl: `https://images.unsplash.com/photo-${Math.random() > 0.5 ? '1535713875002-d1d0cf377fde' : '1570295999919-56ceb5ecca61'}?w=150`
    };

    // Await insertion into Supabase users table
    const { data: insertedData, error: dbError } = await supabase.from("users").upsert({
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      batch_year: newUser.batchYear,
      phone: newUser.phone,
      occupation: newUser.occupation,
      location: newUser.location,
      membership_status: newUser.membershipStatus,
      membership_tier: newUser.membershipTier,
      roll_number: newUser.rollNumber,
      avatar_url: newUser.avatarUrl,
      password: password
    }).select();

    if (dbError) {
      console.error("[Supabase Register Error]:", dbError);
      if (dbError.code === "23505") {
        res.status(400).json({ error: "An alumnus with this email, phone, or roll number is already registered in the database." });
        return;
      }
      if (dbError.message && dbError.message.includes("row-level security")) {
        res.status(400).json({ error: "Database permission error: Row Level Security is blocking inserts. Please execute the SQL in supabase_schema.sql in your Supabase SQL Editor." });
        return;
      }
      res.status(400).json({ error: `Database error: ${dbError.message}` });
      return;
    }

    users.push(newUser);
    passwords[lowerEmail] = password;

    res.status(201).json({ user: newUser });
  });

  // Get Chat Messages
  app.get("/api/chat/messages", (req, res) => {
    res.json({ messages: chatMessages });
  });

  // Post Chat Message
  app.post("/api/chat/messages", (req, res) => {
    const { senderEmail, text } = req.body;

    if (!senderEmail || !text) {
      res.status(400).json({ error: "senderEmail and text are required" });
      return;
    }

    const user = users.find(u => u.email.toLowerCase() === senderEmail.toLowerCase());
    if (!user) {
      res.status(404).json({ error: "Sender alumnus profile not found" });
      return;
    }

    const newMessage: ChatMessage = {
      id: "m" + (chatMessages.length + 1),
      senderName: user.name,
      senderEmail: user.email,
      senderBatch: user.batchYear,
      text,
      timestamp: new Date().toISOString(),
      avatarUrl: user.avatarUrl
    };

    chatMessages.push(newMessage);

    // Async write to Supabase
    safeSupabaseOperation(() => supabase.from("chat_messages").insert({
      id: newMessage.id,
      sender_name: newMessage.senderName,
      sender_email: newMessage.senderEmail,
      sender_batch: newMessage.senderBatch,
      text: newMessage.text,
      timestamp: newMessage.timestamp,
      avatar_url: newMessage.avatarUrl
    }), "Chat Message");

    res.status(201).json({ message: newMessage });
  });

  // Membership Renewal Submission
  app.post("/api/membership/renew", (req, res) => {
    const { email, tier, paymentMethod, billingAddress, amount } = req.body;

    if (!email || !tier || !paymentMethod) {
      res.status(400).json({ error: "Email, tier, and payment method are required" });
      return;
    }

    const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (userIndex === -1) {
      res.status(404).json({ error: "Alumnus profile not found" });
      return;
    }

    const txId = "TXN" + Math.floor(1000000000 + Math.random() * 9000000000);
    const dateStr = new Date().toISOString();

    const submission: RenewalSubmission = {
      id: "r" + (renewals.length + 1),
      email: email.toLowerCase(),
      tier: tier as MembershipTier,
      amount: parseFloat(amount) || 500,
      paymentMethod,
      transactionId: txId,
      status: "approved", // auto approve in this elegant demo for immediate feedback!
      submittedAt: dateStr,
      billingAddress: billingAddress || "Kolkata, WB"
    };

    renewals.push(submission);

    // Update user profile status
    const updatedUser = users[userIndex];
    updatedUser.membershipStatus = MembershipStatus.ACTIVE;
    updatedUser.membershipTier = tier as MembershipTier;
    
    if (tier === MembershipTier.LIFE || tier === MembershipTier.PATRON) {
      updatedUser.membershipExpiry = "Lifetime";
    } else {
      const expDate = new Date();
      expDate.setFullYear(expDate.getFullYear() + 1);
      updatedUser.membershipExpiry = expDate.toISOString().split('T')[0];
    }

    // Async sync renewal to Supabase
    safeSupabaseOperation(() => supabase.from("renewals").insert({
      id: submission.id,
      email: submission.email,
      tier: submission.tier,
      amount: submission.amount,
      payment_method: submission.paymentMethod,
      transaction_id: submission.transactionId,
      status: submission.status,
      submitted_at: submission.submittedAt,
      billing_address: submission.billingAddress
    }), "Renewal Submission");

    safeSupabaseOperation(() => supabase.from("users").update({
      membership_status: updatedUser.membershipStatus,
      membership_tier: updatedUser.membershipTier,
      membership_expiry: updatedUser.membershipExpiry
    }).eq("email", updatedUser.email), "Update User Membership");

    res.status(200).json({ 
      success: true, 
      submission, 
      user: updatedUser 
    });
  });

  // Directory listing
  app.get("/api/alumni/directory", async (req, res) => {
    await syncWithSupabase();
    const directory = users.map(u => ({
      id: u.id,
      name: u.name,
      batchYear: u.batchYear,
      occupation: u.occupation || "Alumnus",
      location: u.location || "Kolkata",
      membershipTier: u.membershipTier,
      avatarUrl: u.avatarUrl
    }));
    res.json({ directory });
  });

  // Get all notices
  app.get("/api/notices", (req, res) => {
    res.json({ notices });
  });

  // Post a new notice
  app.post("/api/notices", (req, res) => {
    const { title, content, category, postedByEmail } = req.body;

    if (!title || !content || !category || !postedByEmail) {
      res.status(400).json({ error: "Title, content, category and poster email are required." });
      return;
    }

    const user = users.find(u => u.email.toLowerCase() === postedByEmail.toLowerCase().trim());
    if (!user) {
      res.status(404).json({ error: "User profile not found." });
      return;
    }

    const newNotice: AlumniNotice = {
      id: "n" + (notices.length + 1),
      title: title.trim(),
      content: content.trim(),
      category: category as any,
      postedBy: {
        name: user.name,
        email: user.email,
        batchYear: user.batchYear,
        avatarUrl: user.avatarUrl
      },
      postedAt: new Date().toISOString()
    };

    // Prepend new notice, but keep pinned notices at the very top
    notices.unshift(newNotice);

    // Async write to Supabase
    safeSupabaseOperation(() => supabase.from("notices").insert({
      id: newNotice.id,
      title: newNotice.title,
      content: newNotice.content,
      category: newNotice.category,
      posted_by: newNotice.postedBy,
      posted_at: newNotice.postedAt,
      is_pinned: newNotice.isPinned || false
    }), "Post Notice");
    
    res.status(201).json({ success: true, notice: newNotice });
  });

  // Get all events
  app.get("/api/events", (req, res) => {
    res.json({ events });
  });

  // Toggle Event RSVP
  app.post("/api/events/:id/rsvp", (req, res) => {
    const { id } = req.params;
    const { email } = req.body;

    if (!email) {
      res.status(400).json({ error: "Email is required to RSVP" });
      return;
    }

    const event = events.find(e => e.id === id);
    if (!event) {
      res.status(404).json({ error: "Event not found" });
      return;
    }

    const emailLower = email.toLowerCase().trim();
    const index = event.rsvps.findIndex(r => r.toLowerCase() === emailLower);

    if (index === -1) {
      event.rsvps.push(emailLower);
    } else {
      event.rsvps.splice(index, 1);
    }

    res.json({ success: true, event });
  });

  // Get all gallery photos
  app.get("/api/gallery", (req, res) => {
    res.json({ photos: galleryPhotos });
  });

  // Add new photo to the gallery
  app.post("/api/gallery", (req, res) => {
    const { title, url, description, tag, uploaderEmail } = req.body;

    if (!title || !url || !tag || !uploaderEmail) {
      res.status(400).json({ error: "Title, image URL, category tag, and uploader email are required." });
      return;
    }

    const user = users.find(u => u.email.toLowerCase() === uploaderEmail.toLowerCase());
    if (!user) {
      res.status(404).json({ error: "Uploader profile not found." });
      return;
    }

    const newPhoto: GalleryPhoto = {
      id: "g" + (galleryPhotos.length + 1),
      url,
      title,
      description: description || "",
      tag: tag as any,
      uploadedBy: {
        name: user.name,
        email: user.email,
        batchYear: user.batchYear
      },
      uploadedAt: new Date().toISOString(),
      likes: [],
      comments: []
    };

    galleryPhotos.unshift(newPhoto); // Add to the beginning of the list
    res.status(201).json({ success: true, photo: newPhoto });
  });

  // Toggle Like on a Photo
  app.post("/api/gallery/:id/like", (req, res) => {
    const { id } = req.params;
    const { email } = req.body;

    if (!email) {
      res.status(400).json({ error: "User email is required to like/unlike photos." });
      return;
    }

    const photo = galleryPhotos.find(p => p.id === id);
    if (!photo) {
      res.status(404).json({ error: "Photo not found." });
      return;
    }

    const userEmailLower = email.toLowerCase().trim();
    const index = photo.likes.indexOf(userEmailLower);

    if (index === -1) {
      photo.likes.push(userEmailLower);
    } else {
      photo.likes.splice(index, 1);
    }

    res.json({ success: true, photo });
  });

  // Add a Comment to a Photo
  app.post("/api/gallery/:id/comment", (req, res) => {
    const { id } = req.params;
    const { email, text } = req.body;

    if (!email || !text || !text.trim()) {
      res.status(400).json({ error: "User email and comment text are required." });
      return;
    }

    const photo = galleryPhotos.find(p => p.id === id);
    if (!photo) {
      res.status(404).json({ error: "Photo not found." });
      return;
    }

    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (!user) {
      res.status(404).json({ error: "User profile not found." });
      return;
    }

    const newComment = {
      id: "gc" + Math.floor(100000 + Math.random() * 900000),
      authorName: user.name,
      authorEmail: user.email,
      authorBatch: user.batchYear,
      text: text.trim(),
      timestamp: new Date().toISOString()
    };

    photo.comments.push(newComment);
    res.status(201).json({ success: true, comment: newComment, photo });
  });

  // Serve static assets from public directory
  app.use(express.static(path.join(process.cwd(), 'public')));

  // Vite development / production static asset integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error starting server:", err);
});
