const logo =
  '<svg width="45" height="43" viewBox="0 0 48 46" fill="#087952"><path d="M1 15Q15 15 23 27V40Q15 32 1 33ZM47 15Q33 15 25 27V40Q33 32 47 33ZM1 36Q15 35 23 43V46Q14 38 1 39ZM47 36Q33 35 25 43V46Q34 38 47 39Z"/><path fill="#50ae6b" d="M8 3Q24 5 23 21Q10 18 8 3ZM39 0Q39 14 26 20Q24 5 39 0Z"/></svg>';
const icon = (d) =>
  '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="' +
  d +
  '"/></svg>';
const icons = [
  "M3 21h18M5 21V9m5 12V9m4 12V9m5 12V9M2 8l10-6 10 6Z",
  "M3 4h18v13H3zM12 17v5m-5 0 5-5 5 5M7 12l4-4 3 3 3-3",
  "M2 9l10-5 10 5-10 5ZM6 11v6q6 5 12 0v-6M22 9v8",
];
const bookIcon = icon("M2 4q5-2 10 1 5-3 10-1v16q-5-2-10 1-5-3-10-1ZM12 5v16");
function art(i) {
  return '<div class="seal">' + icon(icons[i]) + "</div>";
}
function welcome() {
  return (
    '<section class="opening"><div><h1>From teaching<br><em>to thinking.</em></h1><p>Follow one physics assignment through the eyes of a student, a lecturer and an administrator. Discover how CogAIt uses AI to guide independent thinking.</p><div class="row">' +
    b(
      '<span aria-hidden="true">▶</span> Start guided tour',
      "chooseMode(true)",
      "primary",
    ) +
    b(
      icon("M9 3h6M10 3v7L4 20q0 1 2 1h12q2 0 2-1l-6-10V3M8 14h8") +
        "Explore independently",
      "chooseMode(false)",
    ) +
    "</div>" +
    (D.checkpoint
      ? b("Resume guided assignment", "resumeJourney()", "scroll") + "<br>"
      : "") +
    b(
      '<span class="mouse"></span> Scroll to explore',
      "showRoles()",
      "scroll",
    ) +
    '</div><div class="picture" role="img" aria-label="A teacher guiding a physics student beside a Newton’s cradle"></div></section><section id="roles"><small>CLASSROOM SIMULATION</small><h2>Select your role</h2><div class="grid">' +
    roles
      .map(
        (r, i) =>
          '<button class="role" onclick="enter(' +
          i +
          ')">' +
          art(i) +
          "<strong>" +
          r +
          "</strong><p>" +
          [
            "Invite teachers and monitor participation across the institution.",
            "Create an assignment and examine how students reach their answers.",
            "Work through a physics problem and request guidance when you need it.",
          ][i] +
          '</p><span class="action">Continue as ' +
          (i === 0 ? "administrator" : r.toLowerCase()) +
          " →</span></button>",
      )
      .join("") +
    "</div></section>"
  );
}
function showRoles() {
  $("roles").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
      ? "instant"
      : "smooth",
  });
}
function chooseMode(on) {
  D.guided = on;
  save();
  tourOpen = on;
  renderHeader();
  document.querySelector("#roles small").textContent = on
    ? "GUIDED TOUR"
    : "INDEPENDENT EXPLORATION";
  if (!on) showRoles();
  showCoach();
}
let tourOpen = false,
  coachIndex = 0,
  coachKey = "",
  coachList = [],
  coachTarget;
function renderHeader() {
  if (exam) return;
  const header = document.querySelector("header");
  header.innerHTML =
    b(logo + "CogAIt", "enter(-1)", "brand") +
    '<span class="badge">Simulation</span>' +
    push +
    (R >= 0 ? b("Switch role", "enter(-1);chooseMode(D.guided)", "flat") : "") +
    (R >= 0 || tourOpen
      ? b(D.guided ? "End tour" : "Guided tour", "toggleTour()", "mode")
      : "") +
    b(bookIcon + "Chapters", "$('chapters').showModal()", "chapters") +
    '<button aria-label="Menu" class="flat" onclick="$(\'options\').showModal()">' +
    icon("M3 5h18M3 12h18M3 19h12") +
    "</button>";
}
function toggleTour() {
  if (R < 0) return chooseMode(!D.guided);
  D.guided = !D.guided;
  save();
  tourOpen = D.guided;
  coachKey = "";
  renderHeader();
  showCoach();
}
function chapter(n) {
  $("chapters").close();
  D.guided = true;
  tourOpen = true;
  coachKey = "";
  if (n === 0) return enter(0);
  if (n === 1) {
    D.teacher = D.classes[0].teacher;
    if (!D.teachers.includes(D.teacher)) return restoreOwner(0);
    enter(1, false);
    return nav("build");
  }
  if (n === 2) {
    D.student = D.classes[0].s[0];
    enter(2, false);
    return openTask(D.sampleId);
  }
  if (n === 3) {
    D.teacher = D.classes[0].teacher;
    if (!D.teachers.includes(D.teacher)) return restoreOwner(0);
    enter(1, false);
    return openTask(D.sampleId);
  }
  D.student = D.classes[0].s[0];
  enter(2, false);
  nav("progress");
}
function dialogs() {
  return (
    '<dialog id="chapters">' +
    b("×", "$('chapters').close()", "close") +
    "<h2>Chapters</h2><p>Jump into the guided tour using the sample physics class.</p>" +
    [
      "Register a teacher",
      "Prepare an assignment",
      "Solve a physics problem",
      "Compare student reasoning",
      "Review progress",
    ]
      .map((t, i) => b("0" + (i + 1) + "　" + t, "chapter(" + i + ")"))
      .join("") +
    '<div class="cogait-links" role="navigation" aria-label="Explore CogAIt"><a href="https://mohanreddythippireddy14-cell.github.io/cogait-institutional-website/">CogAIt home</a><a href="https://mohanreddythippireddy14-cell.github.io/cogait-from-teaching-to-thinking/">From Teaching to Thinking</a><a href="https://mohanreddythippireddy14-cell.github.io/mind-and-machine/">Mind &amp; Machine</a><a href="https://mohanreddythippireddy14-cell.github.io/who-is-really-in-control/">Who Is Really in Control?</a><a href="mailto:iib2025042@iiita.ac.in">Email CogAIt</a></div></dialog><dialog id="options">' +
    b("×", "$('options').close()", "close") +
    "<h2>Simulation menu</h2>" +
    b(
      "Guided tour",
      "$('options').close();" +
        (R < 0 ? "chooseMode(true)" : "D.guided=false;toggleTour()"),
    ) +
    b(
      "Independent exploration",
      "$('options').close();" +
        (R < 0 ? "chooseMode(false)" : "D.guided=true;toggleTour()"),
    ) +
    b("Reset simulation", "$('options').close();reset()") +
    "</dialog>"
  );
}
function openRoster(i) {
  enter(1, false);
  C = i;
  nav("members");
}
function restoreOwner(i) {
  R = 0;
  C = i;
  nav("members");
  toast("Assign a teacher to continue with this class.");
}
function resumeJourney() {
  const cp = D.checkpoint,
    a = D.as[cp.id];
  D.guided = true;
  R = cp.role;
  A = cp.id;
  C = a.c;
  if (R === 2) {
    D.student = cp.student;
    return openTask(A);
  }
  if (!D.teachers.includes(cls().teacher)) return restoreOwner(C);
  D.teacher = cls().teacher;
  nav(cp.page);
}
function teacherView() {
  const roster = ["home", "members", "tasks"].includes(P);
  const i = roster ? C : as().c;
  D.teacher = D.classes[i].teacher;
  if (!D.teachers.includes(D.teacher)) return restoreOwner(i);
  const id = as()?.private
    ? (as().parent ??
      D.as.findLastIndex(
        (a) => !a.private && a.c === i && a.results[D.student],
      ))
    : A;
  const members = roster;
  enter(1, false);
  C = i;
  if (members || id < 0) nav("members");
  else openTask(id);
}
function tourSteps() {
  const steps = [],
    main = document.querySelector("main");
  const find = (s) =>
    [...main.querySelectorAll("button")].find((x) =>
      x.getAttribute("onclick")?.includes(s),
    );
  function step(target, title, copy, label, action) {
    const el = typeof target === "string" ? main.querySelector(target) : target;
    if (el) steps.push({ el, title, copy, label, action });
  }
  const act = (s, ...rest) => step(find(s), ...rest);
  if (R < 0)
    step(
      ".role",
      "Begin with the institution",
      "Start at Willowbrook Academy to invite a teacher. You can also select Teacher or Student to join an existing class.",
      "Start as administrator",
    );
  else if (P === "login") {
    if (!R)
      step(
        "#email",
        "Verify the institution",
        "The academy has already registered. The highlighted address is authorized for this demonstration. Sign in to manage its teachers.",
        "Sign in",
        "join()",
      );
    if (R === 1 && val("code"))
      step(
        "#code",
        "Activate your invitation",
        "This single-use code connects your teacher profile to Willowbrook Academy. Check the display name before registering.",
        "Register teacher",
        "join()",
      );
    if (R === 1 && !val("code"))
      act(
        "profile(0)",
        "Use an existing teacher",
        "Continue as a registered lecturer to publish work for a populated class. For a new account, request a code from Organization.",
        "Open dashboard",
      );
    if (R === 2)
      step(
        "#code",
        "Join the classroom",
        "The invitation identifies your class. Joining adds your display name to the teacher’s roster. You can also select an existing student below.",
        "Join classroom",
        "join()",
      );
    if (!steps.length)
      act(
        "enter(0)",
        "Get an invitation",
        "The institution must issue a teacher invitation first.",
        "Open organization",
      );
  } else if (P === "home") {
    if (!R) {
      step(
        ".grid",
        "Check participation",
        "The count includes students who have submitted work. Compare it with total enrollment to see who has yet to participate.",
      );
      act(
        "nav('teachers')",
        "Invite a lecturer",
        "Create a single-use code so a teacher can join this institution.",
        "Manage teachers",
      );
    }
    if (R === 1) {
      if (!mine().length)
        act(
          "nav('classes')",
          "Set up your first class",
          "Create a classroom to receive a student invitation link.",
          "Create classroom",
        );
      else {
        act(
          "nav('build')",
          "Prepare an assignment",
          "Start a physics draft. Students only receive it after you review and approve it.",
          "Publish assignment",
        );
        act(
          "openTask(",
          "Inspect existing results",
          "Open a published assignment to compare scores with assistance histories.",
          "View analytics",
        );
      }
    }
    if (R === 2) {
      const i = list().find((i) => !D.as[i].results[D.student]);
      if (i != null)
        act(
          "openTask(" + i + ")",
          "Your next assignment",
          "Review the rules and time limit before the assessment begins.",
          "Open assignment",
        );
      else if (!list().length)
        step(
          ".panel",
          "Enrollment confirmed",
          "Your name is now on the class roster. Return as the teacher to publish the first assignment.",
          "View teacher roster",
          "teacherView()",
        );
      else
        act(
          "nav('progress')",
          "Review completed work",
          "Compare your attempts and revisit any result for focused practice.",
          "Open progress",
        );
    }
  } else if (P === "teachers") {
    if (find("enter(1)"))
      act(
        "enter(1)",
        "Accept the invitation",
        "Use this pending code as the invited teacher. Once activated, the name appears in the faculty list.",
        "Register with code",
      );
    else
      act(
        "D.codes.push",
        "Create a teacher code",
        "This code authorizes one new teacher. It stays pending until they register.",
        "Create code",
      );
  } else if (P === "classes") {
    if (R === 1)
      step(
        "#course",
        "Name your classroom",
        "Choose a course name. The class invitation will be generated automatically.",
        "Create classroom",
        "createClass()",
      );
    else
      act(
        "nav('members",
        "View enrollment",
        "Review the teacher, roster and assignments for this classroom.",
        "View class",
      );
  } else if (P === "members") {
    if (!R && cls().teacher === "Unassigned") {
      act(
        "assignOwner()",
        "Restore classroom access",
        "Choose a registered teacher for this class. Its students and submissions are preserved.",
        "Assign teacher",
      );
      act(
        "nav('teachers')",
        "Register a teacher",
        "Create an invitation, then return to this classroom to assign the new teacher.",
        "Manage teachers",
      );
    } else if (!R)
      act(
        "openRoster(",
        "Follow the teacher",
        "Open this class with its assigned lecturer.",
        "Open roster",
      );
    else if (!cls().s.length)
      act(
        "enter(2)",
        "Enroll the first student",
        "The class link has a different purpose from a teacher code. Try it as a student to join this course.",
        "Join as student",
      );
    else if (R === 1)
      act(
        "nav('build')",
        "Your roster is ready",
        "The newly enrolled student will receive a notification when you approve an assignment.",
        "Prepare assignment",
      );
    else
      act(
        "openTask(",
        "Review the assignment",
        "Open the latest activity for this course.",
        "Open",
      );
  } else if (P === "build") {
    act(
      "generate(0)",
      "Draft a physics assessment",
      "This preset prepares 25 questions about work, energy and power. You can edit every question or choose manual creation instead.",
      "Generate draft",
    );
  } else if (P === "edit") {
    step(
      "#ac",
      "Confirm the audience",
      "Check the destination class, duration and hint settings. Nothing has been sent yet.",
    );
    if (!draft.qs.length)
      act(
        "draft.qs.push",
        "Restore a question",
        "An assignment needs at least one question before it can be published.",
        "Add question",
      );
    step(
      "#q0",
      "Review the question",
      "Inspect the question text, marks and key. Use the numbers to jump between questions. Edit any item before approving.",
    );
    act(
      "publish()",
      "Approve the final draft",
      "Publishing sends the assignment to the selected class. Use the highlighted button when your review is complete.",
    );
  } else if (P === "published") {
    act(
      "D.student=",
      "Follow the notification",
      "Switch to an enrolled student to see the new assignment arrive.",
      "Open student inbox",
    );
    if (!steps.length)
      act(
        "nav('members')",
        "Invite a student",
        "Enroll a student to make this assignment visible in their course.",
        "View roster",
      );
  } else if (P === "alerts" || P === "tasks") {
    act(
      "openTask(",
      "Open the latest assignment",
      "The same assignment connects the class roster, student responses and teacher review.",
      "Open",
    );
    if (!steps.length && P === "alerts")
      act(
        "nav('tasks')",
        "No unread assignments",
        "Review all current and completed assignments.",
        "All assignments",
      );
  } else if (P === "intro") {
    act(
      "start()",
      as().sessions?.[D.student]
        ? "Resume your saved work"
        : "Before the timer starts",
      "Check the instructions. Leaving fullscreen produces a simulated warning. Save and exit pauses the assessment.",
      as().sessions?.[D.student] ? "Resume assessment" : "Begin assessment",
    );
  } else if (P === "exam" && !exam.warn) {
    step(
      "#answer",
      "Try a first step",
      "Enter your best attempt. You can revise it after a hint, and your work is saved automatically.",
    );
    act(
      "hint(0)",
      "Test the thinking partner",
      "Try asking for the answer. Notice how the first reply asks you to reason. Further requests offer increasingly specific support.",
      "Ask for guidance",
    );
    act(
      "Q++",
      "Continue solving",
      "The numbered map shows your saved answers. Use Next unanswered to revisit a blank, or Save & exit to pause.",
      "Next question",
    );
    act(
      "leave(true)",
      "Finish when ready",
      "Use the numbered buttons to revisit questions. Submit only after checking your responses.",
    );
  } else if (P === "analysis") {
    step(
      ".grid",
      "Read the result",
      "Score reflects marks, accuracy counts correct questions, and hint turns show how often you asked for help.",
    );
    act(
      "ask(0)",
      "Discuss the result",
      "Ask about the reasoning behind a mistake. The response uses your attempts and recent history.",
      "Ask about mistakes",
    );
    act(
      "nav('study')",
      "Focus on one concept",
      "Open the worked example or try private practice. Practice updates your own progress without entering the class roster.",
      "Study the concept",
    );
    if (!as().private)
      step(
        find("teacherView()") || ".grid",
        "Return to the lecturer",
        "Compare this submission with other students and decide what to revisit.",
        "Review as teacher",
        "teacherView()",
      );
    else {
      act(
        "nav('progress')",
        "Track private practice",
        "See how this individual attempt fits into your learning history.",
        "View progress",
      );
      step(
        "h1",
        "Return to the class",
        "Only the original classroom submission is shared with the teacher.",
        "Review as teacher",
        "teacherView()",
      );
    }
  } else if (P === "study") {
    act(
      "generate(4)",
      "Apply the idea",
      "After reviewing the worked example, try a new problem on this concept. Only you see the result.",
      "Start private practice",
    );
  } else if (P === "analytics") {
    if (R === 1 && canSimulate(as()))
      act(
        "simulate()",
        "Complete the class sample",
        "Add simulated peer responses to compare reasoning across the class. Your submitted answer stays unchanged.",
        "Simulate peers",
      );
    step(
      ".bar",
      "Find the most difficult question",
      "Select a question to see the share of students who answered correctly and how many requested hints.",
    );
    act(
      "person=",
      "Look beyond the score",
      "Compare two students with similar marks. Their hint histories can reveal different needs for support.",
    );
    act(
      "targeted()",
      "Plan the follow-up",
      "Select the concepts to revisit. You will review the new draft before publishing it.",
      "Draft follow-up",
    );
    if (R === 1) {
      if (!Object.keys(as().results).length) {
        act(
          "openPending()",
          "Collect the first submission",
          "Work through the assignment as a student and return here to compare results.",
          "Open assessment",
        );
        act(
          "nav('members')",
          "Enroll a learner",
          "The class needs a student before you can collect responses.",
          "Invite student",
        );
      } else {
        act(
          "nav('progress')",
          as().follow ? "Review the follow-up" : "Compare the class over time",
          "Review changes in accuracy and hint use alongside earlier attempts.",
          "Class progress",
        );
      }
    } else
      act(
        "nav('home')",
        "Review participation",
        "Return to the institution overview to inspect other classes.",
        "Overview",
      );
  } else if (P === "progress") {
    step(
      ".bar",
      "Compare attempts",
      "Select a bar to reopen a result. Use the time filters to compare earlier and more recent work.",
    );
    if (R === 2 && as().results[D.student] && mine().includes(as().c))
      step(
        "h1",
        "Continue with the teacher",
        "Compare classroom submissions. Private practice remains personal.",
        "Review class",
        "teacherView()",
      );
    if (!find("openTask("))
      act(
        "nav('tasks')",
        "No submissions yet",
        "Choose an assignment to begin collecting results.",
        "View assignments",
      );
    else
      step(
        "h1",
        "Tour complete",
        "You can revisit a result or continue independently. Your submissions will be preserved.",
        "Finish tour",
        "finish",
      );
  }
  if (P === "tasks" && !steps.length) {
    if (R === 1)
      act(
        mine().length ? "nav('build')" : "nav('classes')",
        "Prepare your first task",
        "Set up a class and publish an assessment.",
        "Continue",
      );
    else
      step(
        "h1",
        "No work assigned",
        "Return to the teacher’s roster to publish an assignment.",
        "View roster",
        "teacherView()",
      );
  }
  if (!steps.length && P !== "loading" && !exam) {
    if (R === 2 && P === "members")
      step(
        "h1",
        "Classroom ready",
        "Return as the teacher to prepare the first assignment.",
        "View roster",
        "teacherView()",
      );
    else
      step(
        "h1",
        "Choose another activity",
        "Continue with an existing classroom or open a different chapter.",
        "Choose chapter",
        "chapters",
      );
  }
  return steps;
}

function clearCoach() {
  $("coach")?.remove();
  $("resumeGuide")?.remove();
  coachTarget?.classList.remove("spotlight");
  coachTarget = null;
}
function dismissCoach() {
  clearCoach();
  if (!D.guided) return;
  const resume = document.createElement("button");
  resume.id = "resumeGuide";
  resume.innerHTML = bookIcon + " Show guide";
  resume.onclick = () => showCoach(coachIndex);
  document.body.append(resume);
}
function showCoach(index = 0) {
  clearCoach();
  if (!D.guided || !tourOpen || exam?.warn) return;
  coachList = tourSteps();
  if (!coachList.length) return;
  coachIndex = Math.min(index, coachList.length - 1);
  const s = coachList[coachIndex];
  coachTarget = s.el;
  coachTarget.classList.add("spotlight");
  const pop = document.createElement("aside");
  pop.id = "coach";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Guided tour");
  pop.setAttribute("aria-live", "polite");
  pop.innerHTML =
    '<div class="row"><small>Guided tour　·　' +
    (roles[R] || "Welcome") +
    (coachList.length > 1
      ? "　" + (coachIndex + 1) + " / " + coachList.length
      : "") +
    "</small>" +
    push +
    '<button class="close" aria-label="Hide guide" onclick="dismissCoach()">×</button></div><h3>' +
    s.title +
    "</h3><p>" +
    s.copy +
    '</p><div class="row">' +
    (coachIndex ? b("Back", "showCoach(coachIndex-1)", "flat") : "") +
    push +
    (coachIndex + 1 < coachList.length
      ? b("Next", "showCoach(coachIndex+1)")
      : "") +
    (s.label
      ? btn(s.label, "runStep()")
      : coachIndex + 1 === coachList.length
        ? b("Got it", "dismissCoach()", "primary")
        : "") +
    "</div>";
  document.body.append(pop);
  positionCoach(true);
}
function runStep() {
  const s = coachList[coachIndex];
  if (s.action) {
    const actions = {
      finish: () => {
        delete D.checkpoint;
        toggleTour();
        toast("Tour complete. Continue exploring independently.");
      },
      chapters: () => $("chapters").showModal(),
      "join()": join,
      "createClass()": createClass,
      "teacherView()": teacherView,
    };
    actions[s.action]();
  } else s.el.click();
}
function positionCoach(scroll = false) {
  const pop = $("coach");
  if (!pop || !coachTarget) return;
  const r = coachTarget.getBoundingClientRect(),
    pw = pop.offsetWidth,
    ph = pop.offsetHeight;
  let left = Math.min(
      innerWidth - pw - 16,
      Math.max(16, r.left + r.width / 2 - pw / 2),
    ),
    top = r.bottom + 17;
  if (R < 0 && innerWidth > 800) {
    left = Math.max(16, Math.min(innerWidth - pw - 16, r.right + 28));
    top = r.top - ph - 16;
  } else if (innerWidth - r.right > pw + 36) {
    left = r.right + 17;
    top = r.top;
  } else if (r.left > pw + 36) {
    left = r.left - pw - 17;
    top = r.top;
  } else if (r.bottom + ph + 24 > innerHeight && r.top > ph + 24)
    top = r.top - ph - 17;
  const y = Math.max(12, top + scrollY);
  pop.style.left = left + "px";
  pop.style.top = y + "px";
  if (scroll) {
    const min = Math.min(y, r.top + scrollY),
      max = Math.max(y + ph, r.bottom + scrollY);
    if (min < scrollY + 10 || max > scrollY + innerHeight - 14 || R < 0)
      window.scrollTo({
        top: Math.max(
          0,
          max - min > innerHeight - 28
            ? y - 16
            : min - (innerHeight - (max - min)) / 2,
        ),
        behavior: "instant",
      });
  }
}
addEventListener("resize", () => positionCoach());
addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    $("coach") &&
    !document.querySelector("dialog[open]")
  )
    dismissCoach();
});
function refreshGuide() {
  const id = [
    R,
    P,
    P === "teachers" ? D.codes.length : 0,
    P === "analytics" ? Object.keys(as().results).length : 0,
    P === "members" ? cls().teacher : "",
    P === "exam" ? Q : 0,
    P === "exam" ? !!exam?.warn : false,
    P === "edit" ? draft.qs.length : 0,
    C,
    A,
  ].join("/");
  if (R >= 0) tourOpen = D.guided;
  if (!tourOpen || !D.guided || exam?.warn) {
    coachKey = "";
    clearCoach();
    return;
  }
  if (id !== coachKey) {
    coachKey = id;
    if (P === "exam" && Q > 0 && Q !== as().qs.length - 1) dismissCoach();
    else showCoach();
  } else if ($("coach")) {
    if (P === "analysis" && chat.length && coachIndex === 1) showCoach(2);
    else if (["exam", "study", "analysis"].includes(P)) dismissCoach();
    else showCoach(coachIndex);
  }
}
