const fs = require("fs"),
  cp = require("child_process");
function test() {
  try {
    let issue = "";
    window.onerror = (msg, url, line, col, err) => (issue = err?.stack || msg);
    window.confirm = () => true;
    localStorage.removeItem("test-only");
    function check(ok, t) {
      if (!ok) throw Error(t);
    }
    function layout() {
      check(document.body.scrollWidth <= innerWidth + 1, "overflow " + P);
      for (let el of document.querySelectorAll("[onclick]"))
        check(el.onclick, "invalid " + el.outerHTML);
    }
    layout();
    document.querySelector(".opening .row button:last-child").click();
    check(!D.guided && !$("coach"), "independent mode");
    document.querySelector(".role").click();
    check(!$("coach"), "independent login");
    enter(-1);
    document.querySelector(".opening .primary").click();
    function nextCoach(action = "runStep") {
      const control = document.querySelector(
        '#coach button[onclick^="' + action + '"]',
      );
      check(
        control,
        "No " + action + " on " + P + " " + $("coach")?.textContent,
      );
      layout();
      control.click();
    }
    check(
      $("coach") && document.querySelector(".spotlight"),
      "guided mode " + issue + " " + D.guided + " " + tourOpen,
    );
    nextCoach("dismissCoach");
    check(!$("coach"), "hide");
    $("resumeGuide").click();
    nextCoach();
    check(R === 0 && P === "login", "tour login");
    nextCoach();
    nextCoach("showCoach");
    nextCoach();
    nextCoach();
    nextCoach();
    check(R === 1 && P === "login", "teacher code");
    nextCoach();
    nextCoach();
    nextCoach();
    nextCoach();
    check(R === 2 && P === "login", "join link");
    nextCoach();
    nextCoach();
    check(
      R === 1 && P === "members" && cls().s.length === 1,
      "teacher handoff",
    );
    nextCoach();
    check(P === "build", "draft");
    const realTimeout = window.setTimeout;
    window.setTimeout = (f, ms) => (ms === 1550 ? f() : realTimeout(f, ms));
    fullscreen = () => {};
    for (const topics of [
      [0, 1, 2, 3, 6],
      [5, 4],
      [6, 1, 2],
      ...[0, 1, 2, 3, 4, 5, 6].map((i) => [i]),
    ]) {
      const qs = paper(topics, true);
      check(
        new Set(qs.map((q) => q.q)).size === 25 &&
          qs.every((q) => Number.isFinite(+q.key)),
        "unique question set " + topics,
      );
    }
    nextCoach();
    check(
      P === "edit" && draft.qs.length === 25 && marks(draft) === 100,
      "draft size",
    );
    layout();
    publish();
    nextCoach();
    nextCoach();
    check(P === "intro" && as().qs.length === 25, "student delivery");
    nextCoach();
    check(P === "exam", "start");
    layout();
    violation("exit");
    document.querySelector("main .primary").click();
    check($("coach") || $("resumeGuide"), "recover tour");
    for (let j = 0; j < 25; j++) {
      if (j === 11) {
        leave();
        enter(-1);
        resumeJourney();
        start();
        check(Q === 11, "resume question");
      }
      check(Q === j, "navigator");
      recordAnswer(as().qs[j].i === 2 ? "0" : as().qs[j].key);
      if (j < 24) document.querySelector('button[onclick^="Q++"]').click();
    }
    leave(true);
    check(
      P === "analysis" && accuracy(as().results[D.student]) === 80,
      "scoring",
    );
    showCoach(1);
    nextCoach();
    check(chat.length === 1, "analysis chat");
    showCoach(2);
    nextCoach();
    check(P === "study", "study");
    nextCoach();
    check(P === "intro" && as().private, "private");
    nextCoach();
    leave(true);
    showCoach(3);
    nextCoach();
    check(P === "progress", "practice history");
    showCoach(1);
    nextCoach();
    check(
      R === 1 && P === "analytics" && A === 5 && !list().includes(6),
      "return to teacher",
    );
    nextCoach();
    check(Object.keys(as().results).length > 1, "class comparison");
    showCoach(coachList.findIndex((s) => s.label === "Draft follow-up"));
    nextCoach();
    check(P === "edit" && draft.qs.length === 25 && draft.follow, "reteach");
    publish();
    nextCoach();
    nextCoach();
    nextCoach();
    leave(true);
    showCoach(3);
    nextCoach();
    check(P === "analytics" && A === 7, "followup analytics");
    nextCoach();
    showCoach(coachList.length - 1);
    nextCoach();
    check(P === "progress", "teacher history");
    showCoach(coachList.length - 1);
    nextCoach();
    check(!D.guided && !$("coach"), "end tour");
    window.setTimeout = realTimeout;
    reset();
    enter(0);
    $("email").value = "unregistered";
    join();
    check(P === "login", "email");
    $("email").value = mail;
    join();
    nav("teachers");
    D.codes.push({ code: "WB2001" });
    draw();
    layout();
    enter(1);
    $("code").value = "bad";
    join();
    check(P === "login", "code");
    $("code").value = "WB2001";
    join();
    check(D.teachers.length === 2, "teacher");
    nav("classes");
    createClass();
    layout();
    enter(2);
    $("code").value = "bad";
    join();
    check(P === "login", "invalid class");
    $("code").value = "PHY412";
    join();
    check(cls().s.length === 1, "join");
    enter(1, false);
    editor("Test", [-1]);
    $("q0").value = "2+2";
    $("key0").value = "4";
    publish();
    layout();
    editor("Physics", [0, 1, 2]);
    layout();
    publish();
    enter(2, false);
    check(unread().length === 2, "alerts");
    openTask(6);
    fullscreen = () => {};
    start();
    layout();
    violation("exit");
    exam.warn = "";
    draw();
    for (let k = 0; k < 4; k++) hint(k % 3);
    check(exam.r[0].h === 4, "hint");
    leave(true);
    layout();
    ask(1);
    nav("study");
    layout();
    editor("Private", [2], true, true);
    start();
    leave(true);
    nav("progress");
    layout();
    enter(1, false);
    check(!list().includes(7), "private");
    openTask(6);
    layout();
    targeted();
    clearTimeout(gen);
    editor("Reteach", selected, true);
    publish();
    enter(2, false);
    check(unread().includes(8), "reteach");
    reset();
    check(D.as.length === 5, "reset");
    enter(1, false);
    openTask(4);
    layout();
    nav("progress");
    layout();
    reset();
    chapter(2);
    check(as().qs.length === 25, "sample size");
    layout();
    enter(0, false);
    removeTeacher(0);
    chapter(3);
    check(R === 0 && P === "members", "missing teacher recovery");
    D.teachers.push("Replacement");
    draw();
    assignOwner();
    check(cls().teacher === "Replacement", "reassign classroom");
    reset();
    check(!issue, "browser error " + issue);
    document.title = "PASS " + innerWidth;
  } catch (e) {
    document.title = "FAIL " + e.stack;
  }
}
for (const w of [1440, 390]) {
  let html = fs
    .readFileSync("index.html", "utf8")
    .replace('app.js"></script>', 'app.js"></script>')
    .replace(
      '<script src="app.js"></script>',
      () =>
        "<script>" +
        fs
          .readFileSync("app.js", "utf8")
          .replace("cogait-local-v1", "test-only") +
        ";(" +
        test +
        ")()</script>",
    );
  html = html.replaceAll("document.title =", "parent.document.title =");
  if (w === 390)
    html =
      '<iframe width="390" height="844" srcdoc="' +
      html.replaceAll("&", "&amp;").replaceAll('"', "&quot;") +
      '"></iframe>';
  fs.writeFileSync("check.html", html, { flag: "wx" });
  let r = cp.spawnSync(
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    [
      "--headless",
      "--disable-gpu",
      "--no-first-run",
      "--disable-background-networking",
      "--user-data-dir=" + process.env.TEMP + "/cogait-verify-" + w,
      "--window-size=" + w + ",950",
      "--dump-dom",
      require("url").pathToFileURL(process.cwd() + "/check.html").href,
    ],
    { encoding: "utf8", timeout: 25000, windowsHide: true },
  );
  const result = r.stdout?.match(/<title>(.*?)<\/title>/s)?.[1];
  console.log(result || r.stderr?.slice(-400), r.error?.message || "");
  if (!result?.startsWith("PASS")) process.exitCode = 1;
  fs.unlinkSync("check.html");
}
