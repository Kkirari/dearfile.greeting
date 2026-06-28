export type Lang = "th" | "en";

export const LINE_OA_ID = "@297ybspj";
export const LINE_OA_URL = "https://line.me/R/ti/p/%40297ybspj";
export const CONTACT_EMAIL = "hello@dearfile.app";

interface DictShape {
  nav: { product: string; story: string; guide: string; contact: string; addLine: string; langLabel: string };
  hero: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    titleC: string;
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1Label: string; stat1Value: string;
    stat2Label: string; stat2Value: string;
    stat3Label: string; stat3Value: string;
    postmark: string;
  };
  guide: {
    backHome: string;
    readTime: string;
    hero: { eyebrow: string; title: string; lede: string };
    stepsEyebrow: string;
    stepsTitle: string;
    steps: { n: string; tag: string; title: string; body: string; tips: string[] }[];
    faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
    cta: { eyebrow: string; title: string; body: string; button: string };
  };
  about: { eyebrow: string; title: string; body: string; tag1: string; tag2: string; tag3: string };
  features: {
    eyebrow: string;
    title: string;
    items: { tag: string; title: string; body: string; chip: string }[];
  };
  how: {
    eyebrow: string;
    title: string;
    steps: { n: string; title: string; body: string }[];
  };
  cta: { eyebrow: string; title: string; body: string; button: string; idLabel: string };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    lineLabel: string;
    lineSub: string;
    emailLabel: string;
    emailSub: string;
  };
  footer: { tagline: string; rights: string };
  phone: {
    greeting: string;
    filesLabel: string;
    folders: { name: string; count: string }[];
    recent: string;
    files: { name: string; meta: string }[];
    aiHint: string;
  };
}

export const dict: Record<Lang, DictShape> = {
  th: {
    nav: {
      product:  "ฟีเจอร์",
      story:    "เรื่องราว",
      guide:    "คู่มือ",
      contact:  "ติดต่อ",
      addLine:  "เพิ่มเพื่อนใน LINE",
      langLabel:"EN",
    },
    hero: {
      eyebrow:   "เรียน, ผู้ที่รักไฟล์ของตัวเอง",
      titleA:    "ที่เก็บไฟล์",
      titleB:    "ของคุณ",
      titleC:    "อยู่ใน LINE",
      lede:      "DearFile เป็นพื้นที่จัดเก็บไฟล์ส่วนตัวที่อยู่ใน LINE OA ของคุณ — อัปโหลดรูป เอกสาร ใบเสร็จ แล้วให้ AI ตั้งชื่อให้อัตโนมัติ ไม่ต้องมาคิดเอง",
      ctaPrimary:"สอนใช้ DearFile",
      ctaSecondary:"ดูว่าใช้งานยังไง",
      stat1Label:"ตั้งชื่อไฟล์ให้คุณ",
      stat1Value:"อัตโนมัติ",
      stat2Label:"พื้นที่จัดเก็บ",
      stat2Value:"ผ่านคลาวด์",
      stat3Label:"เข้าใช้งานผ่าน",
      stat3Value:"LINE OA",
      postmark:  "ส่งตรงจาก LINE",
    },
    about: {
      eyebrow: "DearFile คืออะไร",
      title:   "เหมือนตู้จดหมายส่วนตัว — แต่สำหรับไฟล์ของคุณ",
      body:    "เปิดแชต LINE ของ DearFile เหมือนคุยกับเพื่อน แล้วฝากรูปถ่าย ใบเสร็จ หรือเอกสารไว้ในตู้จัดเก็บที่ปลอดภัย ระบบจะอ่านข้อมูลในไฟล์ (EXIF, เนื้อหา) แล้วเสนอชื่อให้อัตโนมัติด้วย Claude AI ทุกอย่างจัดเก็บเป็นโฟลเดอร์เรียบร้อย หาง่ายในวันที่คุณต้องการ",
      tag1:    "เก็บถาวร",
      tag2:    "ค้นหาง่าย",
      tag3:    "ไม่ต้องลงแอป",
    },
    features: {
      eyebrow: "ฟีเจอร์",
      title:   "เก็บไฟล์ที่สำคัญ ด้วยวิธีที่ใส่ใจ",
      items: [
        { tag: "AI", title: "ตั้งชื่อไฟล์ให้อัตโนมัติ", body: "อ่าน EXIF + เนื้อหาเอกสาร ก่อนเสนอชื่อตามหมวด — receipt, document, photo และอื่นๆ", chip:"Claude Haiku · EXIF" },
        { tag: "โฟลเดอร์", title: "จัดเรียงเหมือนตู้เอกสารส่วนตัว", body: "สร้างโฟลเดอร์ ตั้งสีและไอคอน ลากไฟล์เข้าที่เก็บได้เหมือนเอกสารบนโต๊ะ", chip:"จัดสีและไอคอน" },
        { tag: "แชร์", title: "แชร์ไฟล์ตรงในแชท LINE", body: "ส่งไฟล์ให้เพื่อน ทีม หรือกลุ่มได้ในคลิกเดียว ไม่ต้องอัปโหลดซ้ำ", chip:"LINE share" },
        { tag: "ล็อกอิน", title: "เข้าใช้ผ่านบัญชี LINE ไม่ต้องสมัครใหม่", body: "เปิด LIFF ในแอป LINE แล้วใช้งานได้ทันที — ปลอดภัยและไม่ต้องจำรหัสผ่านอีกชุด", chip:"LIFF · LINE Login" },
      ],
    },
    how: {
      eyebrow: "วิธีใช้งาน",
      title:   "สามขั้นตอน เก็บไฟล์เริ่มต้น",
      steps: [
        { n: "01", title: "เพิ่มเพื่อน LINE",      body: "เพิ่ม DearFile OA เป็นเพื่อนใน LINE ของคุณ" },
        { n: "02", title: "เปิดตู้เก็บไฟล์",        body: "แตะลิงก์ในแชท แอปจะเปิดผ่าน LIFF ทันที" },
        { n: "03", title: "อัปโหลด แล้วให้ AI จัดให้",body: "เลือกไฟล์ — AI จะตั้งชื่อและจัดโฟลเดอร์ให้อัตโนมัติ" },
      ],
    },
    cta: {
      eyebrow: "พร้อมเริ่มต้นแล้วใช่ไหม",
      title:   "ฝากไฟล์ของคุณไว้กับ DearFile",
      body:    "ใช้งานฟรี เข้าผ่าน LINE ของคุณตอนนี้",
      button:  "เพิ่มเพื่อนใน LINE",
      idLabel: "LINE OA ID",
    },
    contact: {
      eyebrow: "ติดต่อเรา",
      title:   "คุยกันได้เสมอ",
      body:    "มีคำถาม ฟีดแบ็ก หรือลองใช้งานในองค์กร? ทักหาเราได้เลย",
      lineLabel:"แชทผ่าน LINE",
      lineSub:  "ตอบเร็วที่สุด",
      emailLabel:"อีเมล",
      emailSub: "สำหรับเรื่องที่เป็นทางการ",
    },
    footer: {
      tagline: "พื้นที่จัดเก็บไฟล์ที่อยู่ใน LINE",
      rights:  "สงวนลิขสิทธิ์",
    },
    phone: {
      greeting: "สวัสดี, คุณภัทร",
      filesLabel: "ไฟล์",
      folders: [
        { name: "ใบเสร็จ",       count: "32 ไฟล์" },
        { name: "เอกสาร",         count: "18 ไฟล์" },
        { name: "ภาพถ่ายงาน",     count: "146 ไฟล์" },
      ],
      recent: "ไฟล์ล่าสุด",
      files: [
        { name: "receipt_coffee-shop_06-5-26.jpg", meta: "JPG · 1.8 MB · วันนี้" },
        { name: "document_invoice-q1_22-4-26.pdf", meta: "PDF · 412 KB · เมื่อวาน" },
      ],
      aiHint: "AI เสนอชื่อ — receipt_lunch_11-5-26.jpg",
    },
    guide: {
      backHome: "← กลับหน้าแรก",
      readTime: "อ่าน 5 นาที",
      hero: {
        eyebrow: "คู่มือ DearFile",
        title:   "เริ่มใช้ DearFile ใน 5 นาที",
        lede:    "คู่มือฉบับย่อ — เพิ่มเพื่อน LINE, ส่งไฟล์เข้าตู้เก็บ, แล้วปล่อยให้ AI ตั้งชื่อและจัดเรียงให้ทุกอย่างอยู่ในที่ของมัน",
      },
      stepsEyebrow: "ห้าขั้นตอน",
      stepsTitle:   "เริ่มต้นใช้งานเป็นขั้นเป็นตอน",
      steps: [
        {
          n: "01",
          tag: "เริ่มต้น",
          title: "เพิ่ม DearFile เป็นเพื่อนใน LINE",
          body:  "แตะปุ่มเพิ่มเพื่อน หรือสแกน QR เพื่อเพิ่ม DearFile OA เข้าในรายชื่อเพื่อน LINE ของคุณ",
          tips: [
            "ค้นหา @297ybspj ในแถบค้นหาเพื่อน LINE ก็ได้",
            "ไม่มีค่าใช้จ่ายในการเพิ่มเพื่อน",
          ],
        },
        {
          n: "02",
          tag: "เปิดตู้เก็บ",
          title: "แตะลิงก์ในแชทเพื่อเปิด LIFF",
          body:  "หลังเพิ่มเพื่อน DearFile จะส่งข้อความต้อนรับพร้อมลิงก์เปิดตู้เก็บไฟล์ — แตะลิงก์เพื่อเปิดแอปภายใน LINE ทันที",
          tips: [
            "ไม่ต้องดาวน์โหลดแอปใหม่",
            "เปิด LIFF ครั้งแรกจะขออนุญาตเข้าถึงข้อมูล LINE ของคุณ",
          ],
        },
        {
          n: "03",
          tag: "อัปโหลด",
          title: "ส่งรูป เอกสาร หรือใบเสร็จเข้าตู้",
          body:  "ในตู้เก็บไฟล์ แตะปุ่มอัปโหลด เลือกไฟล์จากเครื่องของคุณ — รองรับทั้งรูปภาพ, PDF, สกรีนช็อต และเอกสาร",
          tips: [
            "สามารถอัปโหลดทีละหลายไฟล์ได้",
            "ขนาดสูงสุดต่อไฟล์: 25 MB",
          ],
        },
        {
          n: "04",
          tag: "AI จัดให้",
          title: "ให้ Claude อ่านและตั้งชื่อให้",
          body:  "ทันทีที่อัปโหลด AI จะอ่าน EXIF และเนื้อหาไฟล์ แล้วเสนอชื่อใหม่ในรูปแบบ category_topic_date — ชัดเจน ค้นหาง่าย",
          tips: [
            "ยอมรับชื่อที่ AI เสนอ หรือพิมพ์แก้เองได้",
            "AI ใช้ Claude Haiku — เร็วและประหยัด",
          ],
        },
        {
          n: "05",
          tag: "จัดเก็บ + แชร์",
          title: "จัดโฟลเดอร์และแชร์กลับใน LINE",
          body:  "สร้างโฟลเดอร์ตามใจ เลือกสีและไอคอน ลากไฟล์เข้าได้เลย — เมื่อต้องการแชร์ แค่แตะเดียวก็ส่งกลับเข้าแชท LINE ได้",
          tips: [
            "ค้นหาไฟล์ด้วยชื่อหรือแท็ก",
            "แชร์ได้ทั้งแบบเดี่ยวและแบบหลายไฟล์พร้อมกัน",
          ],
        },
      ],
      faq: {
        eyebrow: "คำถามที่พบบ่อย",
        title:   "เรื่องที่คนถามกันบ่อย",
        items: [
          {
            q: "ไฟล์ของฉันปลอดภัยแค่ไหน?",
            a: "ไฟล์เข้ารหัสตอนเก็บ (encryption at rest) และโอนผ่าน HTTPS เท่านั้น — มีแต่บัญชี LINE ของคุณที่เข้าถึงได้",
          },
          {
            q: "รองรับไฟล์ประเภทไหนบ้าง?",
            a: "รูปภาพ (JPG, PNG, HEIC), เอกสาร (PDF, DOCX), สกรีนช็อต, สเปรดชีต (XLSX, CSV) — เพิ่มประเภทอื่นเรื่อย ๆ",
          },
          {
            q: "มีพื้นที่จัดเก็บเท่าไหร่? ใช้ฟรีได้มั้ย?",
            a: "ใช้งานฟรี 2 GB — เพียงพอสำหรับใบเสร็จ เอกสารส่วนตัว และรูปสำคัญหลายร้อยไฟล์ ถ้าต้องการมากกว่านี้มีแพ็คเกจเสริมรายเดือน",
          },
          {
            q: "ถ้าฉันออกจาก LINE จะเกิดอะไรขึ้นกับไฟล์?",
            a: "ไฟล์ยังอยู่ — ตราบใดที่บัญชี LINE ของคุณยังใช้งานได้ คุณก็เข้าถึง DearFile ได้เสมอ",
          },
          {
            q: "AI เก็บข้อมูลไฟล์ฉันไว้มั้ย?",
            a: "AI อ่านไฟล์เพื่อตั้งชื่อในตอนนั้น แล้วลบทิ้ง — เราใช้ Claude API แบบไม่เก็บข้อมูล (zero retention)",
          },
        ],
      },
      cta: {
        eyebrow: "พร้อมเริ่มแล้ว",
        title:   "เพิ่ม DearFile แล้วลองด้วยตัวเอง",
        body:    "ใช้เวลาไม่ถึงหนึ่งนาที — เพิ่มเป็นเพื่อน LINE แล้วส่งไฟล์แรกได้เลย",
        button:  "เพิ่มเพื่อนใน LINE",
      },
    },
  },
  en: {
    nav: {
      product:  "Features",
      story:    "Story",
      guide:    "Guide",
      contact:  "Contact",
      addLine:  "Add on LINE",
      langLabel:"ไทย",
    },
    hero: {
      eyebrow:   "Dear, file-keeper —",
      titleA:    "A quiet place",
      titleB:    "for your files,",
      titleC:    "kept inside LINE.",
      lede:      "DearFile is a personal cloud locker living inside your LINE OA. Drop in photos, receipts, and documents — Claude reads each file and gives it a clear name, so future-you can actually find it again.",
      ctaPrimary:"Read the guide",
      ctaSecondary:"See how it works",
      stat1Label:"Filenames written by",
      stat1Value:"Claude AI",
      stat2Label:"Storage that lives",
      stat2Value:"In the cloud",
      stat3Label:"Opens straight from",
      stat3Value:"LINE OA",
      postmark:  "Posted from LINE",
    },
    about: {
      eyebrow: "What is DearFile",
      title:   "Like a personal mailbox — but for the files you actually care about.",
      body:    "Open the DearFile chat in LINE like writing to an old friend. Send a photo, a receipt, an invoice. The app reads the file's EXIF and content, then asks Claude to suggest a clear, dated filename. Everything lands in tidy folders you can revisit on the day you finally need it.",
      tag1:    "Archive",
      tag2:    "Findable",
      tag3:    "No app install",
    },
    features: {
      eyebrow: "Features",
      title:   "Keep what matters, with care.",
      items: [
        { tag: "AI",       title: "Filenames written for you",       body: "EXIF + document content first, Claude Haiku second — every file gets a clear, dated, category-prefixed name.", chip:"Claude Haiku · EXIF" },
        { tag: "Folders",  title: "Sorted like a paper drawer",      body: "Create folders, pick a color and an icon, drag files where they belong. Quiet, deliberate, yours.",       chip:"Color & icon" },
        { tag: "Share",    title: "Share back into LINE in one tap", body: "Send any file straight into a chat or group — no re-upload, no detour.",                                   chip:"LINE share" },
        { tag: "Sign-in",  title: "Sign in with LINE — that's it",   body: "Opens as a LIFF app inside LINE. No new account, no password to forget.",                                 chip:"LIFF · LINE Login" },
      ],
    },
    how: {
      eyebrow: "How it works",
      title:   "Three steps. Then it's just yours.",
      steps: [
        { n: "01", title: "Add the LINE OA",          body: "Tap the button below to add DearFile as a LINE friend." },
        { n: "02", title: "Open your locker",         body: "Tap the link in chat — the app opens via LIFF, instantly." },
        { n: "03", title: "Upload, let AI sort",      body: "Drop in any file — Claude names it and tucks it into the right folder." },
      ],
    },
    cta: {
      eyebrow: "Ready to start",
      title:   "Send your files somewhere they'll be cared for.",
      body:    "Free to use. Lives inside LINE you already have.",
      button:  "Add DearFile on LINE",
      idLabel: "LINE OA ID",
    },
    contact: {
      eyebrow: "Contact",
      title:   "We'd love to hear from you.",
      body:    "Questions, feedback, team trials — drop us a line in the channel you prefer.",
      lineLabel:"Chat on LINE",
      lineSub:  "Fastest reply",
      emailLabel:"Email",
      emailSub: "For formal enquiries",
    },
    footer: {
      tagline: "A quiet locker living inside LINE.",
      rights:  "All rights reserved",
    },
    phone: {
      greeting: "Hi, Pat",
      filesLabel: "files",
      folders: [
        { name: "Receipts",   count: "32 files" },
        { name: "Documents",  count: "18 files" },
        { name: "Event photos", count: "146 files" },
      ],
      recent: "Recent files",
      files: [
        { name: "receipt_coffee-shop_06-5-26.jpg", meta: "JPG · 1.8 MB · Today" },
        { name: "document_invoice-q1_22-4-26.pdf", meta: "PDF · 412 KB · Yesterday" },
      ],
      aiHint: "AI suggests — receipt_lunch_11-5-26.jpg",
    },
    guide: {
      backHome: "← Back home",
      readTime: "5-minute read",
      hero: {
        eyebrow: "DearFile guide",
        title:   "Get going with DearFile in 5 minutes",
        lede:    "A short guide — add the LINE friend, drop in your first file, then let Claude name it and tuck it into the right folder. That's the whole thing.",
      },
      stepsEyebrow: "Five steps",
      stepsTitle:   "From zero to organised",
      steps: [
        {
          n: "01",
          tag: "Start",
          title: "Add DearFile as a LINE friend",
          body:  "Tap the add-friend button or scan the QR code to add the DearFile OA into your LINE friends list.",
          tips: [
            "Or search @297ybspj in LINE's friend-search bar",
            "Adding a friend is free",
          ],
        },
        {
          n: "02",
          tag: "Open locker",
          title: "Tap the chat link to open the LIFF app",
          body:  "Right after adding, DearFile sends a welcome message with a link to your locker — tap it and the app opens inside LINE instantly.",
          tips: [
            "No separate app to download",
            "First-time LIFF will ask for permission to access your LINE profile",
          ],
        },
        {
          n: "03",
          tag: "Upload",
          title: "Send a photo, receipt, or document",
          body:  "Inside the locker, tap the upload button and pick a file — DearFile supports images, PDFs, screenshots, and most document types.",
          tips: [
            "Multi-file upload is supported",
            "Maximum size: 25 MB per file",
          ],
        },
        {
          n: "04",
          tag: "AI sorts",
          title: "Let Claude read and rename it",
          body:  "The moment you upload, AI reads the file's EXIF and content, then suggests a clear category_topic_date filename so future-you can actually find it.",
          tips: [
            "Accept the suggested name or type your own",
            "AI runs on Claude Haiku — fast and inexpensive",
          ],
        },
        {
          n: "05",
          tag: "Organise + share",
          title: "Drop into folders, share back in chat",
          body:  "Create folders, pick a color and icon, drag files in. When you need to share, one tap sends a file straight into a LINE chat.",
          tips: [
            "Search by name or by tag",
            "Multi-select to share several files at once",
          ],
        },
      ],
      faq: {
        eyebrow: "FAQ",
        title:   "Things people usually ask",
        items: [
          {
            q: "How safe are my files?",
            a: "Files are encrypted at rest and only transit over HTTPS. Only your LINE account can access them.",
          },
          {
            q: "Which file types are supported?",
            a: "Images (JPG, PNG, HEIC), documents (PDF, DOCX), screenshots, and spreadsheets (XLSX, CSV) — with more being added.",
          },
          {
            q: "How much storage? Is it free?",
            a: "Free up to 2 GB — enough for hundreds of receipts, personal documents, and important photos. Larger plans are available monthly.",
          },
          {
            q: "What happens to my files if I sign out of LINE?",
            a: "They stay put — as long as your LINE account is active, DearFile is accessible to you.",
          },
          {
            q: "Does the AI keep my file data?",
            a: "AI reads your file once to name it, then discards it. We use Claude with zero-retention configuration.",
          },
        ],
      },
      cta: {
        eyebrow: "Ready to start",
        title:   "Add DearFile and try it yourself",
        body:    "Takes under a minute — add the LINE friend, send your first file, and you're set.",
        button:  "Add on LINE",
      },
    },
  },
};

export type Dict = DictShape;
