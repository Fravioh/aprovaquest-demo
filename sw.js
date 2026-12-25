const CACHE = "aprovaquest-31e6c891b162";
const FILES = ["assets/AccountPage-XSM-8r02.js","assets/AchievementsPage-BN0OI4-y.js","assets/AdminCommentsPage-DwqBhy9m.js","assets/AdminDashboardPage-BmyksrRH.js","assets/AdminDocumentsPage-BPKDF8zw.js","assets/AdminImportPage-BKw-y2Wu.js","assets/AdminLayout-CFIt_YKa.js","assets/AdminQuestionDetailPage-DRG1ekbD.js","assets/AdminQuestionsPage-DnG7wEXM.js","assets/AdminSourcesPage-kZ12cHUq.js","assets/ExamsPage-DvG7Vndd.js","assets/ModuleLayout-DEpma0mU.js","assets/NotebooksPage-ml8Ha4ts.js","assets/PerformancePage-Bc6WMiwk.js","assets/PlanPage-DLlzM7Bp.js","assets/PrintPage-DmtwNpxe.js","assets/PrivacyPage-3eyNsZ4K.js","assets/ProfilePage-_NWpgATW.js","assets/QuestionsPage-Bw8QpUcN.js","assets/RankingPage-K0N843M0.js","assets/ReviewPage-CQTMkn4F.js","assets/TextSizeButton-CUNGsxho.js","assets/account-D2zoPH0Q.js","assets/app-store-BQBiACCk.js","assets/archivo-latin-ext-wdth-normal-7khWdh9v.woff2","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/archivo-vietnamese-wdth-normal-rJmnGBSt.woff2","assets/charts-6cgWdwMN.js","assets/client-_DRX6ok1.js","assets/hooks-Dcv_wQxD.js","assets/index-DV0meKeX.css","assets/index-DoosaFx6.js","assets/motion-BbuV7Rwc.js","assets/question-provider-U2KAUBM7.js","assets/questoes-BOUVlgmD.js","assets/react-CesxdItA.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/stix-two-text-cyrillic-wght-normal-CcrOj1MU.woff2","assets/stix-two-text-greek-wght-normal-DAdwyhkq.woff2","assets/stix-two-text-latin-ext-wght-normal-BUpo8gM0.woff2","assets/stix-two-text-latin-wght-normal-BTZaHlTl.woff2","assets/stix-two-text-vietnamese-wght-normal-CfS0RdBA.woff2","assets/utils-DjcHoHIP.js","assets/vendor-BdAZ6aiy.js","favicon.svg","icons/192.png","icons/512.png","icons/apple-180.png","icons/maskable-512.png","index.html","manifest.webmanifest","og.png","questoes/topologia.svg","questoes/venn.svg"];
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
