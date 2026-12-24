const CACHE = "aprovaquest-a2d94b7caa02";
const FILES = ["assets/AccountPage-DA4C44kL.js","assets/AchievementsPage-1wDCYeAA.js","assets/AdminCommentsPage-LyboOjWy.js","assets/AdminDashboardPage-_bDPcznP.js","assets/AdminDocumentsPage-DjDoZ5QT.js","assets/AdminImportPage-DuYq58oL.js","assets/AdminLayout-D2zvScoK.js","assets/AdminQuestionDetailPage-24ei6CrF.js","assets/AdminQuestionsPage-fv2D8qML.js","assets/AdminSourcesPage-DCsnQvMX.js","assets/ExamsPage-DnQ7Vyx4.js","assets/ModuleLayout-l8bk5tpj.js","assets/NotebooksPage-97tWLcd0.js","assets/PerformancePage-xUE3WNvo.js","assets/PlanPage-DzYw11A5.js","assets/PrintPage-VENhzu0S.js","assets/PrivacyPage-BKxUCPjv.js","assets/ProfilePage-B5ri8Xzm.js","assets/QuestionsPage-tjMVW0oI.js","assets/RankingPage-B5tTu-TO.js","assets/ReviewPage-r6zADxnG.js","assets/account-C0KLl_Jc.js","assets/app-store-BZGNQuJ6.js","assets/archivo-latin-ext-wdth-normal-7khWdh9v.woff2","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/archivo-vietnamese-wdth-normal-rJmnGBSt.woff2","assets/charts-6cgWdwMN.js","assets/client-_DRX6ok1.js","assets/hooks-BU8GtLPg.js","assets/index-BWMHgLpc.css","assets/index-CUzV6ELN.js","assets/motion-BbuV7Rwc.js","assets/question-provider-DzW_40R5.js","assets/questoes-qt928rvI.js","assets/react-CesxdItA.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/stix-two-text-cyrillic-wght-normal-CcrOj1MU.woff2","assets/stix-two-text-greek-wght-normal-DAdwyhkq.woff2","assets/stix-two-text-latin-ext-wght-normal-BUpo8gM0.woff2","assets/stix-two-text-latin-wght-normal-BTZaHlTl.woff2","assets/stix-two-text-vietnamese-wght-normal-CfS0RdBA.woff2","assets/utils-C16o4oXt.js","assets/vendor-BSFpl28u.js","favicon.svg","icons/192.png","icons/512.png","icons/apple-180.png","icons/maskable-512.png","index.html","manifest.webmanifest","og.png","questoes/topologia.svg","questoes/venn.svg"];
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
