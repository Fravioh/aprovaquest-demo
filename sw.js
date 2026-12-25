const CACHE = "aprovaquest-c7de4b113c27";
const FILES = ["assets/AccountPage-ENCm-Qsv.js","assets/AchievementsPage-Cfa8ESht.js","assets/AdminCommentsPage-BXWQuB5F.js","assets/AdminDashboardPage-B9SDPG6n.js","assets/AdminDocumentsPage-DXGR-BTk.js","assets/AdminImportPage-idIH1qvq.js","assets/AdminLayout-YIMllyD7.js","assets/AdminQuestionDetailPage-0QIeTe_Z.js","assets/AdminQuestionsPage-B3Wnb4mR.js","assets/AdminSourcesPage-BejMJ1S1.js","assets/CardForm--gfv0QMm.js","assets/ExamsPage-B18L-hj5.js","assets/ModuleLayout-DjoOWdZE.js","assets/NotebooksPage-CUVaxO_E.js","assets/PerformancePage-mCkva2jl.js","assets/PlanPage-B-g0nwXs.js","assets/PrintPage-COWHDhYO.js","assets/PrivacyPage-Dyf8Jbnr.js","assets/ProfilePage-eoIyNgBJ.js","assets/ProfileTabs-CUo_79QT.js","assets/ProgressBar-DNJrWbsN.js","assets/QuestionMetadata-DOUih6s5.js","assets/QuestionsPage-D4lgc9SJ.js","assets/RankingPage-DmScoatW.js","assets/ReviewPage-z8JkkEPa.js","assets/SectionCard-BqVvet-4.js","assets/TextSizeButton-bOQS1vOY.js","assets/app-store-BLAdyXqS.js","assets/archivo-latin-ext-wdth-normal-7khWdh9v.woff2","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/archivo-vietnamese-wdth-normal-rJmnGBSt.woff2","assets/button-xzV4n98v.js","assets/hooks-DLoctggG.js","assets/index-B54N9Oea.css","assets/index-DHwhthDA.js","assets/input-BjsymRqW.js","assets/motion-CcCklTJG.js","assets/question-provider-DV3fP8Tb.js","assets/questoes-DLOxeAfY.js","assets/react-XYCeiYk5.js","assets/rolldown-runtime-Dl_DZoUm.js","assets/stix-two-text-cyrillic-wght-normal-CcrOj1MU.woff2","assets/stix-two-text-greek-wght-normal-DAdwyhkq.woff2","assets/stix-two-text-latin-ext-wght-normal-BUpo8gM0.woff2","assets/stix-two-text-latin-wght-normal-BTZaHlTl.woff2","assets/stix-two-text-vietnamese-wght-normal-CfS0RdBA.woff2","assets/tooltip-D3C3f410.js","assets/utils-M9HZtiaQ.js","assets/vendor-yYyN2prU.js","favicon.svg","icons/192.png","icons/512.png","icons/apple-180.png","icons/maskable-512.png","index.html","manifest.webmanifest","og.png","questoes/topologia.svg","questoes/venn.svg"];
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
