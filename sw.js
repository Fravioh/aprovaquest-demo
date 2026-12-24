const CACHE = "aprovaquest-41093540e498";
const FILES = ["assets/AccountPage-8oWKUdbe.js","assets/AchievementsPage-VrRPGNDP.js","assets/AdminCommentsPage-MGxlS9QX.js","assets/AdminDashboardPage-dy9XNNSF.js","assets/AdminDocumentsPage-eF9HxNWJ.js","assets/AdminImportPage-D1uOqLqc.js","assets/AdminLayout-CUJ36n1Y.js","assets/AdminQuestionDetailPage-D-ig5pb-.js","assets/AdminQuestionsPage-DQAOlu26.js","assets/AdminSourcesPage-BtE_HjkR.js","assets/ExamsPage-DSPr9Q9f.js","assets/ModuleLayout-CKuaHwTQ.js","assets/NotebooksPage-DdBBjZ7T.js","assets/PerformancePage-BQCM6MmK.js","assets/PlanPage-CEBNJoS1.js","assets/PrivacyPage-C2zos4xZ.js","assets/ProfilePage-Dx8j0S7F.js","assets/QuestionMetadata-BrxdQYLM.js","assets/QuestionsPage-D36gKSMC.js","assets/RankingPage-BEHKZ76A.js","assets/ReviewPage-DG3SrH33.js","assets/charts-6cgWdwMN.js","assets/hooks-BEVyu7sJ.js","assets/index-B0uEBWK_.js","assets/index-dw5qmP__.css","assets/input-BIQKU0pA.js","assets/motion-Cs7gQIjY.js","assets/question-provider-tJenn6kT.js","assets/questoes-C1jyf5ux.js","assets/react-CesxdItA.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/use-practice-BFHuEqvE.js","assets/utils-C6BYOMa6.js","assets/vendor-iHjmlPFM.js","favicon.svg","icons/192.png","icons/512.png","icons/apple-180.png","icons/maskable-512.png","index.html","manifest.webmanifest","questoes/topologia.svg","questoes/venn.svg"];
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
