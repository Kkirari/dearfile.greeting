export type Lang = "th" | "en";

export const LINE_OA_ID = "@297ybspj";
export const LINE_OA_URL = "https://line.me/R/ti/p/%40297ybspj";
export const CONTACT_EMAIL = "hello@dearfile.app";

interface DictShape {
  nav: { product: string; story: string; contact: string; addLine: string; langLabel: string };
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
      ctaPrimary:"เพิ่ม DearFile ใน LINE",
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
  },
  en: {
    nav: {
      product:  "Features",
      story:    "Story",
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
      ctaPrimary:"Add DearFile on LINE",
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
  },
};

export type Dict = DictShape;
