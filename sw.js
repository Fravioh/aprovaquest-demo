const CACHE = "aprovaquest-962590dd82cf";
const FILES = ["assets/AccountPage-CmTTeGj7.js","assets/AchievementsPage-iLdS_VY9.js","assets/AdminCommentsPage-BR1tJ1lu.js","assets/AdminDashboardPage-B3OfBI4N.js","assets/AdminDocumentsPage-Bh77ylnV.js","assets/AdminImportPage-CARPvugH.js","assets/AdminLayout-BbY4syXJ.js","assets/AdminQuestionDetailPage-xd-OxmT6.js","assets/AdminQuestionsPage-S5o6ixfN.js","assets/AdminSourcesPage-D9Xk4IOw.js","assets/ExamsPage-D61954mc.js","assets/ModuleLayout-CDR6P7DP.js","assets/NotebooksPage-CpQFu5gX.js","assets/PerformancePage-BqOEaS69.js","assets/PlanPage-Cckk-WYP.js","assets/PrivacyPage-BvWpsA3v.js","assets/ProfilePage-BUKzc2ie.js","assets/QuestionsPage-B3Sx47Lk.js","assets/RankingPage-lfNC4k5e.js","assets/ReviewPage-DXuXIxBW.js","assets/archivo-latin-ext-wdth-normal-7khWdh9v.woff2","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/archivo-vietnamese-wdth-normal-rJmnGBSt.woff2","assets/charts-6cgWdwMN.js","assets/hooks-DZqCPJkZ.js","assets/index-Cit2fLVR.css","assets/index-wBGxFea_.js","assets/motion-BbuV7Rwc.js","assets/question-provider-KfucmDM_.js","assets/questoes-qt928rvI.js","assets/react-CesxdItA.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/stix-two-text-cyrillic-wght-normal-CcrOj1MU.woff2","assets/stix-two-text-greek-wght-normal-DAdwyhkq.woff2","assets/stix-two-text-latin-ext-wght-normal-BUpo8gM0.woff2","assets/stix-two-text-latin-wght-normal-BTZaHlTl.woff2","assets/stix-two-text-vietnamese-wght-normal-CfS0RdBA.woff2","assets/utils-2Ry0Pm2r.js","assets/vendor-DtZZVf2D.js","favicon.svg","icons/192.png","icons/512.png","icons/apple-180.png","icons/maskable-512.png","index.html","manifest.webmanifest","questoes/topologia.svg","questoes/venn.svg"];
const base = new URL("./", self.location).pathname;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => base + file))));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("aprovaquest-") && key !== CACHE).map((key) => caches.delete(key)))),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // A API nunca é guardada: progresso, conta e comentários vêm sempre do servidor.
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(base) || url.pathname.startsWith("/api/")) return;
  if (request.mode === "navigate") {
    // Com internet, a página é sempre a mais nova; sem ela, vale a cópia guardada.
    event.respondWith(fetch(request).catch(() => caches.match(base + "index.html", { ignoreVary: true })));
    return;
  }
  // Os arquivos não mudam conforme a origem, embora o servidor envie "Vary: Origin" por causa do CORS.
  event.respondWith(caches.match(request, { ignoreVary: true }).then((cached) => cached ?? fetch(request)));
});
