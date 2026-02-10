/* eslint-disable no-console */

// --------- Resume data (edit these to your real info) ---------
const resumeData = {
  name: "guacamole",
  role: "你的标语 / 角色",
  tagline: "用更少的框架，做更干净的体验。欢迎来看看我的作品与经历。",
  aboutSubtitle: "简洁、可靠、注重细节；喜欢把复杂问题做成好用的产品体验。",
  about:
    "这里放你的自我介绍：擅长方向、做过什么、正在寻找什么机会等。建议 3-6 句，清晰又有温度。",
  assistantName: "小助手",
  assistantSubtitle: "问我关于此页面或我的经历",
  tags: ["前端", "交互体验", "工程化", "性能优化", "TypeScript", "Node.js"],
  contact: [
    {
      label: "邮箱",
      value: "yourname@example.com",
      href: "mailto:yourname@example.com",
      icon: "fa-regular fa-envelope",
      hint: "点击发邮件",
    },
    {
      label: "微信",
      value: "your_wechat_id",
      href: "#",
      icon: "fa-brands fa-weixin",
      hint: "可改成二维码/弹窗",
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/", icon: "fa-brands fa-github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "fa-brands fa-linkedin" },
  ],
  projects: [
    {
      name: "作品 A",
      desc: "一句话描述你做了什么、解决了什么问题。",
      tech: ["React", "TypeScript", "Vite"],
    },
    {
      name: "作品 B",
      desc: "一句话描述亮点（性能、体验、业务结果等）。",
      tech: ["Node", "API", "DevOps"],
    },
  ],
};

// --------- Helpers ---------
function $(sel, root = document) {
  return root.querySelector(sel);
}
function $all(sel, root = document) {
  return [...root.querySelectorAll(sel)];
}
function pad2(n) {
  return String(n).padStart(2, "0");
}
function formatTime(ts = Date.now()) {
  const d = new Date(ts);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// --------- Swiper (carousel) ---------
function initSwiper() {
  if (!window.Swiper) return;
  // eslint-disable-next-line no-new
  new Swiper("#photoSwiper", {
    loop: true,
    spaceBetween: 14,
    centeredSlides: true,
    speed: 650,
    autoplay: { delay: 3200, disableOnInteraction: false },
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  });
}

// --------- Render resume content ---------
function renderResume() {
  const nameEl = document.querySelector("[data-resume-name]");
  const roleEl = document.querySelector("[data-resume-role]");
  const taglineEl = document.querySelector("[data-resume-tagline]");
  const aboutSubtitleEl = document.querySelector("[data-resume-about-subtitle]");
  const aboutEl = document.querySelector("[data-resume-about]");

  if (nameEl) nameEl.textContent = resumeData.name;
  if (roleEl) roleEl.textContent = resumeData.role;
  if (taglineEl) taglineEl.textContent = resumeData.tagline;
  if (aboutSubtitleEl) aboutSubtitleEl.textContent = resumeData.aboutSubtitle;
  if (aboutEl) aboutEl.textContent = resumeData.about;

  $("#chatAssistantName").textContent = resumeData.assistantName;
  $("#chatSubtitle").textContent = resumeData.assistantSubtitle;
  $("#year").textContent = String(new Date().getFullYear());

  const tagsRoot = $("#tags");
  tagsRoot.innerHTML = resumeData.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

  const contactRoot = $("#contactLinks");
  contactRoot.innerHTML = resumeData.contact
    .map((c) => {
      const safeHref = c.href || "#";
      return `
      <li>
        <a class="link" href="${escapeHtml(safeHref)}" ${safeHref === "#" ? 'data-copy="' + escapeHtml(c.value) + '"' : ""}>
          <span class="link__left">
            <i class="${escapeHtml(c.icon)} link__icon" aria-hidden="true"></i>
            <span>${escapeHtml(c.label)}：${escapeHtml(c.value)}</span>
          </span>
          <span class="link__hint">${escapeHtml(c.hint || "")}</span>
        </a>
      </li>`;
    })
    .join("");

  const socialsRoot = $("#socialLinks");
  socialsRoot.innerHTML = resumeData.socials
    .map(
      (s) => `
    <a class="btn btn--ghost" href="${escapeHtml(s.href)}" target="_blank" rel="noreferrer">
      <i class="${escapeHtml(s.icon)}" aria-hidden="true"></i>
      <span>${escapeHtml(s.label)}</span>
    </a>`
    )
    .join("");
}

function initCopyOnClick() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[data-copy]");
    if (!a) return;
    e.preventDefault();
    const val = a.getAttribute("data-copy") || "";
    if (!val) return;
    navigator.clipboard
      ?.writeText(val)
      .then(() => toast(`已复制：${val}`))
      .catch(() => toast("复制失败（浏览器权限限制）"));
  });
}

// --------- Toast (tiny, no dependency) ---------
let toastTimer = null;
function toast(text) {
  let el = $("#__toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "__toast";
    el.style.cssText =
      "position:fixed;left:50%;bottom:86px;transform:translateX(-50%);padding:10px 12px;border-radius:14px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.16);color:rgba(255,255,255,.92);backdrop-filter:blur(10px);z-index:80;font-size:13px;box-shadow:0 18px 50px rgba(0,0,0,.35);opacity:0;transition:opacity .15s ease";
    document.body.appendChild(el);
  }
  el.textContent = text;
  requestAnimationFrame(() => {
    el.style.opacity = "1";
  });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.style.opacity = "0";
  }, 1600);
}

// --------- Chat logic (local demo bot) ---------
const STORAGE_KEY = "web_resume_chat_history_v1";
const STORAGE_SEEN_HINT = "web_resume_chat_seen_hint_v1";

const chatState = {
  open: false,
  minimized: false,
  messages: [],
};

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((m) => m && typeof m.text === "string" && (m.role === "user" || m.role === "ai"));
  } catch {
    return [];
  }
}
function saveHistory() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chatState.messages.slice(-80)));
  } catch {
    // ignore
  }
}

function setTyping(on) {
  $("#typing").hidden = !on;
  if (on) scrollToBottom();
}

function scrollToBottom() {
  const body = $("#chatBody");
  body.scrollTo({ top: body.scrollHeight, behavior: "smooth" });
}

function renderMessages() {
  const root = $("#chatMessages");
  root.innerHTML = chatState.messages
    .map((m) => {
      const time = formatTime(m.ts);
      if (m.role === "user") {
        return `
          <div class="msg msg--user">
            <div class="msg__bubble">
              <div class="msg__text">${escapeHtml(m.text)}</div>
              <div class="msg__time">${time}</div>
            </div>
          </div>`;
      }
      return `
        <div class="msg msg--ai">
          <div class="msg__avatar" aria-hidden="true"><i class="fa-solid fa-robot"></i></div>
          <div class="msg__bubble">
            <div class="msg__text">${escapeHtml(m.text)}</div>
            <div class="msg__time">${time}</div>
          </div>
        </div>`;
    })
    .join("");
  scrollToBottom();
}

function createMsgElement({ role, text, ts }) {
  const time = formatTime(ts);
  const wrap = document.createElement("div");
  wrap.innerHTML =
    role === "user"
      ? `
        <div class="msg msg--user">
          <div class="msg__bubble">
            <div class="msg__text"></div>
            <div class="msg__time"></div>
          </div>
        </div>`
      : `
        <div class="msg msg--ai">
          <div class="msg__avatar" aria-hidden="true"><i class="fa-solid fa-robot"></i></div>
          <div class="msg__bubble">
            <div class="msg__text"></div>
            <div class="msg__time"></div>
          </div>
        </div>`;
  const el = wrap.firstElementChild;
  el.querySelector(".msg__text").textContent = text;
  el.querySelector(".msg__time").textContent = time;
  return el;
}

async function typeInto(el, fullText) {
  const target = el.querySelector(".msg__text");
  target.textContent = "";

  const chars = [...fullText];
  const max = 1200;
  const slice = chars.length > max ? chars.slice(0, max) : chars;
  const suffix = chars.length > max ? "\n\n（内容较长，已节选展示）" : "";

  const n = slice.length;
  const baseDelay = n > 220 ? 6 : 14;
  const jitter = n > 220 ? 8 : 16;

  for (let i = 0; i < slice.length; i++) {
    target.textContent += slice[i];
    if (i % 12 === 0) scrollToBottom();
    // small random jitter
    // eslint-disable-next-line no-await-in-loop
    await sleep(baseDelay + Math.random() * jitter);
  }

  if (suffix) target.textContent += suffix;
  scrollToBottom();
}

async function addMessage(role, text, { typewriter = false } = {}) {
  const msg = { role, text, ts: Date.now() };
  chatState.messages.push(msg);
  saveHistory();

  const root = $("#chatMessages");
  const el = createMsgElement({ role, text: typewriter ? "" : text, ts: msg.ts });
  root.appendChild(el);
  scrollToBottom();

  if (typewriter) {
    await typeInto(el, text);
  }
}

function openChat() {
  const overlay = $("#chatOverlay");
  overlay.hidden = false;
  chatState.open = true;
  document.body.style.overflow = "hidden";

  // hide "1" badge after first open
  localStorage.setItem(STORAGE_SEEN_HINT, "1");
  $("#chatFabBadge").hidden = true;

  // focus
  setTimeout(() => $("#chatInput").focus(), 80);
}

function closeChat() {
  $("#chatOverlay").hidden = true;
  chatState.open = false;
  chatState.minimized = false;
  $("#chatOverlay .chat")?.classList.remove("is-min");
  document.body.style.overflow = "";
}

function toggleMin() {
  const chat = $("#chatOverlay .chat");
  chatState.minimized = !chatState.minimized;
  chat.classList.toggle("is-min", chatState.minimized);
}

function autosizeTextarea(el) {
  el.style.height = "auto";
  const next = Math.min(el.scrollHeight, 110);
  el.style.height = `${next}px`;
}

function setSendEnabled() {
  const v = $("#chatInput").value.trim();
  $("#chatSendBtn").disabled = v.length === 0;
}

function normalize(s) {
  return s.toLowerCase().replace(/\s+/g, " ").trim();
}

function buildKnowledge() {
  const proj = resumeData.projects
    .map((p) => `- ${p.name}：${p.desc}（${(p.tech || []).join(" / ")}）`)
    .join("\n");
  return {
    profile: `Ta 叫 ${resumeData.name}，定位是「${resumeData.role}」。`,
    about: resumeData.about,
    contact: `联系方式：\n${resumeData.contact.map((c) => `- ${c.label}：${c.value}`).join("\n")}`,
    projects: proj ? `作品/项目：\n${proj}` : "暂时还没有填写作品信息。",
    tags: `关键词：${resumeData.tags.join("、")}`,
  };
}

function botReply(userText) {
  const t = normalize(userText);
  const kb = buildKnowledge();

  // Small talk / greetings
  if (/(你好|嗨|哈喽|hello|hi|hey)\b/.test(t)) {
    return `你好！我可以介绍 ${resumeData.name} 的经历、技能、作品与联系方式。你想先了解哪一块？`;
  }
  if (/(你是谁|你是做什么的|助手|ai)/.test(t)) {
    return `我是 ${resumeData.name} 的网页小助手（纯前端演示版）。你可以问我：项目、技能栈、经历、联系方式等。`;
  }

  // About
  if (/(简介|关于|自我介绍|介绍一下|about)/.test(t)) return `${kb.profile}\n\n${kb.about}`;

  // Skills / tags
  if (/(技能|擅长|技术栈|stack|tech|前端|后端|全栈|强项)/.test(t)) return `${kb.tags}\n\n如果你告诉我你想招哪类岗位，我也可以用更贴岗位的方式总结。`;

  // Projects
  if (/(项目|作品|portfolio|case|demo|做过什么)/.test(t)) return kb.projects;

  // Contact
  if (/(联系|联系方式|邮箱|微信|电话|mail|email)/.test(t)) return kb.contact;

  // Page features
  if (/(这个页面|网站|怎么做的|实现|cdn|框架|单页面|spa)/.test(t)) {
    return `这个页面是单页（SPA 风格）结构，主要用原生 HTML/CSS/JS 实现；轮播使用 Swiper 的 CDN。\n\n聊天窗口是弹出式浮窗（桌面端右下角、移动端全屏），消息历史会保存在浏览器本地。`;
  }

  // Easter / polite fallback
  if (/(谢谢|thx|thanks)/.test(t)) return "不客气！还想了解 Ta 的哪一部分？";
  if (/(再见|拜拜|bye)/.test(t)) return "好的，随时欢迎再来聊！";

  return `我可以更具体一点：你想了解「简介 / 技能 / 项目 / 联系方式」中的哪一项？也可以直接问一个问题，例如“你做过哪些项目？”`;
}

async function simulateAssistantResponse(userText) {
  setTyping(true);
  const delay = 900 + Math.random() * 700;
  await sleep(delay);
  const reply = botReply(userText);
  setTyping(false);
  await addMessage("ai", reply, { typewriter: true });
}

function initChat() {
  // Welcome time
  $("#chatWelcomeTime").textContent = formatTime(Date.now());
  $("#chatWelcomeText").textContent = `你好！我是 ${resumeData.name} 的 AI 助手，很高兴与你交流。你可以问我关于 ${resumeData.name} 的任何问题，或者随便聊聊天。`;

  // Badge
  const seen = localStorage.getItem(STORAGE_SEEN_HINT) === "1";
  $("#chatFabBadge").hidden = seen;

  // Load history
  chatState.messages = loadHistory();
  renderMessages();

  // Open triggers
  $("#chatTopBtn").addEventListener("click", openChat);
  $("#chatFab").addEventListener("click", openChat);

  // Close triggers
  $all("[data-chat-close]").forEach((el) => el.addEventListener("click", closeChat));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && chatState.open) closeChat();
  });

  // Minimize
  $("#chatMinBtn").addEventListener("click", toggleMin);

  // Clear
  $("#chatClearBtn").addEventListener("click", () => {
    chatState.messages = [];
    saveHistory();
    renderMessages();
    toast("已清空对话");
  });

  // Input behavior
  const input = $("#chatInput");
  input.addEventListener("input", () => {
    autosizeTextarea(input);
    setSendEnabled();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!$("#chatSendBtn").disabled) $("#chatForm").requestSubmit();
    }
  });

  // Submit
  $("#chatForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    autosizeTextarea(input);
    setSendEnabled();

    await addMessage("user", text);
    await simulateAssistantResponse(text);
  });

  // Start state
  setSendEnabled();
  autosizeTextarea(input);
}

// --------- Boot ---------
function main() {
  renderResume();
  initCopyOnClick();
  initSwiper();
  initChat();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", main);
} else {
  main();
}

