const CACHE = "aprovaquest-539677446478";
const FILES = ["assets/AccountPage-CB8h4Afx.js","assets/AchievementsPage-GWSP1LUS.js","assets/AdminCommentsPage-CFzOEd1Z.js","assets/AdminDashboardPage-CWxSZBJs.js","assets/AdminDocumentsPage-Cuc-97ON.js","assets/AdminImportPage-CLbBstYc.js","assets/AdminLayout-CUhto7KF.js","assets/AdminQuestionDetailPage-CEg8UMCv.js","assets/AdminQuestionsPage-CBgVwaYy.js","assets/AdminSourcesPage-B4Op-LxZ.js","assets/ExamsPage-DswizLCO.js","assets/ModuleLayout-CFZctBLc.js","assets/NotebooksPage-BZASsJs_.js","assets/PerformancePage-lYJFxVMP.js","assets/PlanPage-KuKrBuC1.js","assets/PrivacyPage-C1F6oPlO.js","assets/ProfilePage-iCPLHEEB.js","assets/QuestionMetadata-CTyTuon_.js","assets/QuestionsPage-BUG8exwW.js","assets/RankingPage-B0UyLepA.js","assets/ReviewPage-Bj8IwDTq.js","assets/charts-6cgWdwMN.js","assets/hooks-CIVKizjY.js","assets/index-BmG9-2Dd.js","assets/index-C4yeJkZt.css","assets/input-BIQKU0pA.js","assets/motion-Cs7gQIjY.js","assets/question-provider-C1eXSunL.js","assets/questoes-C1jyf5ux.js","assets/react-CesxdItA.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/use-practice-BkqxYvg5.js","assets/utils-C6BYOMa6.js","assets/vendor-iHjmlPFM.js","favicon.svg","icons/192.png","icons/512.png","icons/apple-180.png","icons/maskable-512.png","index.html","manifest.webmanifest","questoes/topologia.svg","questoes/venn.svg"];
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
