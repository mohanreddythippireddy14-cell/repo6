const $ = (id) => document.getElementById(id),
  esc = (x) =>
    String(x ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  roles = ["Organization", "Teacher", "Student"],
  org = "Willowbrook Academy",
  mail = "admin@willowbrook.example";
const bank = [
  [
    "Work",
    "A 6 N force moves a box 4 m in the same direction. Find work in J.",
    24,
    "A 5 N pull moves a cart 3 m along the pull. Work in J?",
    15,
    "W = F × d × cos θ",
    "Only the component along the displacement does work.",
    "A 3 N push over 2 m along the motion gives 3 × 2 = 6 J.",
    "How far does the object move along the force?",
  ],
  [
    "Kinetic energy",
    "A 2 kg ball travels at 5 m/s. Find its kinetic energy in J.",
    25,
    "A 4 kg trolley moves at 3 m/s. Kinetic energy in J?",
    18,
    "K = ½ × m × v²",
    "Squaring speed matters. Doubling speed quadruples kinetic energy.",
    "At 4 m/s a 3 kg ball has ½ × 3 × 16 = 24 J.",
    "What happens to the speed term before multiplication?",
  ],
  [
    "Friction",
    "A sled starts with 80 J of kinetic energy. Friction converts 30 J to heat. How much kinetic energy remains in J?",
    50,
    "A cart has 100 J of kinetic energy. Friction opposes its motion with 4 N over 6 m. Remaining kinetic energy in J?",
    76,
    "K final = K initial − thermal transfer",
    "Mechanical energy decreases as thermal energy increases. Total energy stays constant.",
    "Start with 60 J. A 2 N drag over 5 m transfers 10 J to heat. That leaves 50 J of motion.",
    "Where does energy go when the surfaces rub?",
  ],
  [
    "Power",
    "A motor does 240 J of work in 6 s. Average power in W?",
    40,
    "A pump transfers 450 J in 9 s. Average power in W?",
    50,
    "P = W ÷ t",
    "Power measures energy transferred per second.",
    "Transferring 90 J over 3 s gives 30 W.",
    "How long did the transfer take?",
  ],
  [
    "Net force",
    "A 4 kg cart accelerates at 3 m/s². Net force in N?",
    12,
    "A 2 kg box accelerates at 7 m/s². Resultant force in N?",
    14,
    "F net = m × a",
    "Use the resultant of all forces along the direction of acceleration.",
    "A 5 kg mass accelerating at 2 m/s² needs 10 N.",
    "Which quantity tells you velocity is changing?",
  ],
  [
    "Inertia",
    "A bus travels at constant velocity. What is the net force on it in N?",
    0,
    "A book rests on a table. What is the resultant force in N?",
    0,
    "ΣF = m × Δv ÷ Δt",
    "Motion alone does not require an unbalanced force.",
    "A steady 8 m/s stays 8 m/s. The change in velocity is zero, so the forces balance.",
    "Does the velocity change?",
  ],
  [
    "Potential energy",
    "A 2 kg book rises 3 m. Find the potential energy gain in J. Use g = 10 m/s².",
    60,
    "A 3 kg object rises 4 m. Energy gain in J for g = 10 m/s²?",
    120,
    "ΔU = m × g × Δh",
    "Use vertical height, even on a sloping path.",
    "Raising 1 kg by 2 m at g = 10 m/s² adds 20 J.",
    "Which distance is vertical?",
  ],
];
const make = (i, v = 0) => ({
  i,
  t: bank[i][0],
  q: bank[i][1 + 2 * v],
  key: String(bank[i][2 + 2 * v]),
  m: 5,
  d: i == 2 ? "Hard" : "Medium",
  type: "Numeric",
});
// Balanced, deterministic 25-question classroom sets. Each block revisits a topic in a new context.
function paper(topics = [0, 1, 2, 3, 6], follow = false) {
  return Array.from({ length: 25 }, (_, j) => {
    const i = topics[j % topics.length],
      n = Math.floor(j / topics.length),
      k = n + 2 + (follow ? 7 : 0);
    const q = {
      ...make(i, +follow),
      m: 4,
      d: j < 8 ? "Easy" : j < 18 ? "Medium" : "Hard",
    };
    if (!n) return q;
    const m = 2 * (1 + k),
      v = k + 1,
      g = 10,
      distance = 2 + k,
      force = 3 + k,
      work = force * distance;
    const variants = [
      [
        [
          `A rope pulls a crate ${distance} m with ${2 * force} N at 60° above the horizontal. Work by the rope in J?`,
          work,
        ],
        [
          `A ${force} N brake force acts against motion for ${distance} m. Signed work by the brake in J?`,
          -work,
        ],
        [
          `A porter exerts ${force * 10} N vertically upwards while walking ${distance} m horizontally at constant height. Work by that force in J?`,
          0,
        ],
        [
          `A constant horizontal push does ${work} J over ${distance} m in its direction. Find the force in N.`,
          force,
        ],
      ],
      [
        [
          `A ${m} kg bicycle accelerates from 2 to ${v} m/s. Increase in kinetic energy in J?`,
          (m * (v * v - 4)) / 2,
        ],
        [
          `A ${m} kg cart has ${(m * v * v) / 2} J of kinetic energy. Find its speed in m/s.`,
          v,
        ],
        [
          `A runner doubles speed from ${k} m/s. Initial kinetic energy is ${work} J. Final kinetic energy in J?`,
          4 * work,
        ],
        [
          `A cart with ${(m * v * v) / 2} J of translational kinetic energy moves at ${v} m/s. Mass in kg?`,
          m,
        ],
      ],
      [
        [
          `A level-track cart starts with ${work + 60} J of kinetic energy. Drag of ${force} N acts over ${distance} m. Remaining kinetic energy in J?`,
          60,
        ],
        [
          `A sled slows from ${work + 25} J to 25 J of kinetic energy on level ground. How much energy in J became heat?`,
          work,
        ],
        [
          `A block loses ${work} J to uniform friction across ${distance} m. Find the friction force magnitude in N.`,
          force,
        ],
        [
          `A sled starts at rest, loses ${work + 50} J in gravitational potential energy and transfers ${work} J to heat. Final kinetic energy in J?`,
          50,
        ],
      ],
      [
        [
          `A ${force} W motor runs for ${distance} seconds at constant power. Energy delivered in J?`,
          work,
        ],
        [
          `A ${force} W pump transfers ${work} J. Find the duration in seconds.`,
          distance,
        ],
        [
          `A crane raises ${m} kg by ${distance} m in 2 s. Use g = 10 m/s². Average lifting power in W?`,
          (m * g * distance) / 2,
        ],
        [
          `A motor receives ${2 * work} J in ${distance} s. Half goes to heat. Useful average output in W?`,
          force,
        ],
      ],
      [
        [
          `A ${m} kg cart is pulled right with ${m * k + 5} N and left with 5 N. Acceleration in m/s²?`,
          k,
        ],
        [`A net force of ${m * k} N produces ${k} m/s². Mass in kg?`, m],
        [
          `A ${m} kg trolley goes from rest to ${2 * k} m/s in 2 s. Average net force in N?`,
          m * k,
        ],
        [
          `A ${m} kg box accelerates at ${k} m/s² against 8 N friction. Applied force in N?`,
          m * k + 8,
        ],
      ],
      [
        [
          `A ${force} N pull keeps a crate moving at steady velocity. Magnitude of the only opposing force in N?`,
          force,
        ],
        [
          `A ${m} kg book rests on a desk. Use g = 10 m/s². Upward support force in N?`,
          m * g,
        ],
        [
          `A puck glides at ${v} m/s without any net force. Speed after ${k} seconds in m/s?`,
          v,
        ],
        [
          `A lift rises at a constant ${k} m/s for 3 s. Find its acceleration in m/s².`,
          0,
        ],
      ],
      [
        [
          `A ${m} kg bag rises ${distance} m vertically along a ${distance + 4} m ramp. Use g = 10 m/s². Energy gain in J?`,
          m * g * distance,
        ],
        [
          `A ${m} kg mass gains ${m * g * v} J in gravitational potential energy. For g = 10 m/s², find the rise in m.`,
          v,
        ],
        [
          `A ${m} kg object drops ${distance} m. With g = 10 m/s², find the signed change in potential energy in J.`,
          -m * g * distance,
        ],
        [
          `A body gains ${m * g * v} J when raised ${v} m. Use g = 10 m/s². Mass in kg?`,
          m,
        ],
      ],
    ];
    const [prompt, answer] = variants[i][(n - 1) % 4];
    const formula = [
      [
        "Resolve the pull using cos 60°.",
        "Opposing force gives negative work.",
        "Check the component parallel to the motion.",
        "Divide work by distance.",
      ],
      [
        "Subtract initial kinetic energy from final kinetic energy.",
        "Square the speed before multiplying by half the mass. Reverse those steps.",
        "Energy scales with the square of the speed ratio.",
        "Rearrange K = ½mv² for mass.",
      ],
      [
        "Subtract drag force times distance from the initial energy.",
        "Compare initial and final kinetic energy.",
        "Energy lost equals friction force times distance.",
        "Subtract thermal transfer from the decrease in gravitational potential energy.",
      ],
      [
        "Energy equals power times time.",
        "Divide energy by power.",
        "Divide the gravitational energy gain by time.",
        "Divide useful energy by elapsed time.",
      ],
      [
        "Subtract opposing forces before dividing by mass.",
        "Divide net force by acceleration.",
        "Multiply mass by the change in speed per second.",
        "The applied force must cover both friction and the net force.",
      ],
      [
        "Steady velocity requires balanced forces.",
        "The support balances the weight mg.",
        "Zero net force implies no change in velocity.",
        "Compare initial and final velocity.",
      ],
      [
        "Use vertical displacement, not the ramp length.",
        "Divide the gain by mg.",
        "Final height minus initial height is negative.",
        "Divide gravitational energy gain by gravity and height change.",
      ],
    ][i][(n - 1) % 4];
    return { ...q, q: prompt, key: String(answer), formula };
  });
}
function topicRate(a, rows, match) {
  return avg(
    rows.flatMap((r) =>
      r.flatMap((x, i) => (match(a.qs[i]) ? [x.ok ? 100 : 0] : [])),
    ),
  );
}
const names = [
  "Maya Chen",
  "Leo Park",
  "Amara Das",
  "Noah Ali",
  "Eva Kim",
  "Ivy Bell",
  "Kai Rao",
  "Sam Hall",
];
function fresh() {
  let data = {
    sampleId: 4,
    teachers: ["Elena Brooks"],
    codes: [],
    classes: [
      {
        n: "11A · Physics",
        teacher: "Elena Brooks",
        code: "PHY411",
        s: [...names],
      },
    ],
    teacher: "Elena Brooks",
    student: names[0],
    as: [],
    guided: true,
    auth: false,
  };
  [
    "Motion & work",
    "Energy basics",
    "Energy transfers",
    "Mechanical energy",
    "Work, Energy & Power",
  ].forEach((n, j) => {
    let qs = j === 4 ? paper() : [0, 1, 2, 3].map((i) => make(i, j % 2)),
      a = {
        n,
        c: 0,
        qs,
        time: j === 4 ? 50 : 20,
        help: true,
        date: ["Aug", "Sep", "Oct", "Nov", "Dec"][j],
        results: {},
        seen: [],
      };
    names.slice(0, j == 4 ? 7 : 8).forEach((s, k) => {
      if (!k && j === 4) return;
      a.results[s] = sample(qs, k, j);
      if (!k)
        a.results[s] = qs.map((q, l) => ({
          ok: l !== 2 && (l < j + 1 || (j === 2 && l === 3)),
          v:
            l !== 2 && (l < j + 1 || (j === 2 && l === 3))
              ? q.key
              : q.i === 2
                ? j % 2
                  ? "100"
                  : "80"
                : "?",
          h: Math.max(0, 3 - j + (l === 2 ? 1 : 0)),
        }));
    });
    data.as.push(a);
  });
  return data;
}
function sample(qs, k, j = 4) {
  return qs.map((q, l) => {
    let ok =
      k == 1 || k == 2
        ? qs.length === 25
          ? q.i !== 2 || l % 3 === 0
          : l !== 2
        : k === 3
          ? l === 0
          : q.i == 2
            ? (k + j) % 4 === 0
            : (k + l + j) % 6 < Math.min(5, 3 + Math.floor(j / 2));
    return {
      v: ok
        ? q.key
        : k === 3
          ? ""
          : q.i == 2
            ? q.key == "50"
              ? "80"
              : "100"
            : "?",
      h:
        k == 1 || k == 3
          ? 0
          : k == 2
            ? 4
            : Math.max(0, Math.min(4, 3 - j + ((k + l) % 3))),
      ok,
    };
  });
}
const key = "cogait-local-v1";
let D = JSON.parse(localStorage.getItem(key) || "null") || fresh(),
  R = -1,
  P = "",
  C = 0,
  A = 4,
  Q = 0,
  draft,
  exam,
  focus = -1,
  period = 0,
  person = "",
  chat = [],
  timer,
  gen,
  toastTimer,
  selected = [],
  pending = false;
// Retain old attempts and in-progress sessions when upgrading the sample class.
if (!D.sampleId) {
  D.sampleId = 4;
  const old = D.as[4];
  if (old.qs.length === 4) {
    const current = fresh().as[4];
    if (
      Object.keys(old.sessions || {}).length ||
      Object.values(old.results).some((rs) => rs.some((x) => x.msg))
    ) {
      D.sampleId = D.as.push(current) - 1;
    } else D.as[4] = current;
  }
}
const save = () => localStorage.setItem(key, JSON.stringify(D)),
  cls = () => D.classes[C],
  as = () => D.as[A],
  mine = () =>
    D.classes
      .map((c, i) => i)
      .filter(
        (i) =>
          R === 0 ||
          (R === 1
            ? D.classes[i].teacher === D.teacher
            : D.classes[i].s.includes(D.student)),
      ),
  list = () =>
    D.as
      .map((a, i) => i)
      .reverse()
      .filter(
        (i) =>
          mine().includes(D.as[i].c) &&
          (!D.as[i].private || (R === 2 && D.as[i].private === D.student)),
      ),
  unread = () =>
    list().filter(
      (i) => !D.as[i].seen.includes(D.student) && !D.as[i].results[D.student],
    );
function toast(t) {
  $("toast").textContent = t;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("toast").textContent = ""), 3000);
}
const b = (t, f, c = "") =>
    '<button class="' + c + '" onclick="' + f + '">' + t + "</button>",
  btn = (t, f) => b(t + " →", f, "primary"),
  go = (t, p) => b(t, "nav('" + p + "')"),
  row = (s) => '<div class="row">' + s + "</div>",
  item = (s) => '<div class="row item">' + s + "</div>",
  push = '<span class="push"></span>',
  box = (t, s) =>
    '<section class="panel"><h2>' + t + "</h2>" + s + "</section>",
  two = (a, b) => '<div class="two">' + a + b + "</div>",
  stats = (...xs) =>
    '<div class="grid">' +
    xs
      .map(([n, t]) =>
        box("", "<small>" + t + '</small><span class="num">' + n + "</span>"),
      )
      .join("") +
    "</div>",
  input = (t, id, v = "", type = "text") =>
    "<label>" +
    t +
    '<input id="' +
    id +
    '" type="' +
    type +
    '" value="' +
    esc(v) +
    '"></label>',
  val = (id) => $(id).value.trim(),
  guide = () => "",
  title = (t, p = "") => "<h1>" + esc(t) + "</h1><p>" + p + "</p>",
  empty = "<p>No records available.</p>",
  sum = (xs) => xs.reduce((a, x) => a + x, 0),
  avg = (xs) => (xs.length ? Math.round(sum(xs) / xs.length) : 0);
function nav(p = "home", i) {
  clearTimeout(gen);
  if (i != null) A = i;
  P = p;
  focus = -1;
  person = "";
  period = 0;
  chat = [];
  scrollTo(0, 0);
  draw();
}
function enter(r, login = true) {
  R = r;
  C = mine()[0] ?? 0;
  nav(login ? "login" : "home");
}
function reset() {
  if (confirm("Reset all simulated activity and restore the original class?")) {
    D = fresh();
    draft = null;
    enter(-1);
  }
}
function draw() {
  if (exam) exam.current = Q;
  if (
    D.guided &&
    R >= 0 &&
    ["intro", "exam", "analysis", "study", "published", "analytics"].includes(P)
  )
    D.checkpoint = {
      role: R,
      page: exam ? "intro" : P,
      id: A,
      student: D.student,
      teacher: D.teacher,
    };
  save();
  let locked = !!exam;
  document.body.dataset.locked = String(locked);
  document.body.dataset.role = R;
  if (R < 0) {
    tourOpen = false;
    coachKey = "";
  }
  $("root").innerHTML =
    "<header>" +
    (locked
      ? "<b>● Assessment locked · Simulation</b>" +
        push +
        '<b id="clock"></b>' +
        b("Save & exit", "leave()")
      : "") +
    "</header><main>" +
    (!locked && R >= 0 && P != "login" ? menus() : "") +
    (R < 0 ? welcome() : screens[P]()) +
    dialogs() +
    "<footer>CogAIt　 ·　 Classroom simulation　 ·　 Synthetic data only</footer></main>";
  if (locked) tick();
  else renderHeader();
  refreshGuide();
}
function menus() {
  let links = [
    [
      ["Overview", "home"],
      ["Teachers", "teachers"],
      ["Classrooms", "classes"],
    ],
    [
      ["Dashboard", "home"],
      ["Classrooms", "classes"],
      ["Assignments", "tasks"],
      ["Class progress", "progress"],
    ],
    [
      ["My courses", "home"],
      ["Assignments", "tasks"],
      ["My progress", "progress"],
      ["Notifications (" + unread().length + ")", "alerts"],
    ],
  ][R];
  return (
    "<nav>" +
    links
      .map(([t, p]) => b(t, "nav('" + p + "')", P == p ? "active" : ""))
      .join("") +
    push +
    b(esc([org, D.teacher, D.student][R]), "nav('login')", "flat") +
    "</nav>"
  );
}
function uniqueName(base, names) {
  let n = base,
    i = 2;
  while (names.includes(n)) n = base + " " + i++;
  return n;
}
function login() {
  let code =
    R === 1 ? D.codes.findLast((x) => !x.used)?.code : D.classes.at(-1).code;
  return (
    '<div class="narrow">' +
    b("← All roles", "enter(-1)") +
    art(R) +
    box(
      roles[R] + " access",
      R === 0
        ? "<p>" +
            org +
            " registered as a company customer. Sign in with its authorized demo address.</p>" +
            input("Organization email", "email", mail) +
            btn("Sign in", "join()")
        : "<p>Use a fictional name and an invitation from your " +
            (R === 1 ? "organization" : "teacher") +
            ".</p>" +
            input(
              "Display name",
              "name",
              R === 1
                ? uniqueName("Alex Rivera", D.teachers)
                : uniqueName(
                    "Jamie Lee",
                    D.classes.flatMap((c) => c.s),
                  ),
            ) +
            input(
              R === 1
                ? "Teacher invitation code"
                : "Classroom code or invitation link",
              "code",
              code,
            ) +
            row(
              btn(R === 1 ? "Register teacher" : "Join classroom", "join()") +
                b(
                  R === 1 ? "Get teacher code" : "Create a class",
                  "enter(" + (R - 1) + ")",
                ),
            ) +
            "<hr><small>Explore an existing profile</small>" +
            row(
              [...new Set(R === 1 ? D.teachers : D.classes.flatMap((c) => c.s))]
                .map((n, i) => b(esc(n), "profile(" + i + ")"))
                .join(""),
            ),
    ) +
    "</div>"
  );
}
function profile(i) {
  D[R === 1 ? "teacher" : "student"] = [
    ...new Set(R === 1 ? D.teachers : D.classes.flatMap((c) => c.s)),
  ][i];
  enter(R, false);
}
function join() {
  if (!R) {
    if (val("email").toLowerCase() != mail)
      return toast(
        "Registration required. Try " +
          mail +
          " for this registered organization.",
      );
    D.auth = true;
    return nav();
  }
  let n = val("name"),
    code = val("code").split("/").pop().toUpperCase();
  if (n === "Unassigned" || !n || n.length > 35 || n in Object.prototype)
    return toast("Use a short fictional name.");
  if (R === 1) {
    let x = D.codes.find((x) => x.code === code && !x.used);
    if (!x)
      return toast(
        "Invalid or used invitation. Ask your organization for a new code.",
      );
    if (D.teachers.includes(n))
      return toast("Teacher already registered. Choose their profile below.");
    x.used = n;
    D.teachers.push(n);
    D.teacher = n;
  } else {
    const matched = D.classes.findIndex((c) => c.code === code);
    if (matched < 0)
      return toast("Classroom not found. Check the code or link.");
    C = matched;
    if (!cls().s.includes(n)) cls().s.push(n);
    D.student = n;
  }
  nav();
  toast("Welcome to " + org);
}
function copy(s) {
  if (!navigator.clipboard) return prompt("Copy this invitation", s);
  navigator.clipboard
    .writeText(s)
    .then(() => toast("Copied"))
    .catch(() => prompt("Copy this invitation", s));
}
function teachers() {
  return (
    title("Teachers") +
    two(
      box(
        "Registered teachers",
        D.teachers
          .map((t, i) =>
            item(esc(t) + push + b("Remove", "removeTeacher(" + i + ")")),
          )
          .join("") || empty,
      ),
      box(
        "Add a teacher",
        btn(
          "Create invitation code",
          "D.codes.push({code:'WB'+(2001+D.codes.length)});draw()",
        ) +
          D.codes
            .map((x) =>
              item(
                "<b>" +
                  x.code +
                  "</b> " +
                  (x.used
                    ? "Activated · " + esc(x.used)
                    : "Pending " +
                      b("Copy", "copy('" + x.code + "')") +
                      b(
                        "Register",
                        "enter(1);$('code').value='" + x.code + "'",
                      )),
              ),
            )
            .reverse()
            .join(""),
      ),
    )
  );
}
function removeTeacher(i) {
  if (
    confirm("Remove this teacher? Their classrooms will become unassigned.")
  ) {
    let t = D.teachers.splice(i, 1)[0];
    D.classes.forEach((c) => {
      if (c.teacher === t) c.teacher = "Unassigned";
    });
    D.teacher = D.teachers[0] || "";
    draw();
  }
}
function classes() {
  return (
    title("Classrooms") +
    (R
      ? box(
          "Create a classroom",
          input("Class and course", "course", "11B · Physics") +
            btn("Create classroom", "createClass()"),
        )
      : "") +
    courses()
  );
}
function createClass() {
  if (!val("course")) return toast("Name your classroom first.");
  C = D.classes.length;
  D.classes.push({
    n: val("course"),
    teacher: D.teacher,
    code: "PHY" + (411 + C),
    s: [],
  });
  nav("members");
}
function courses() {
  return (
    mine()
      .map((i) => {
        let c = D.classes[i];
        return item(
          "<b>" +
            esc(c.n) +
            "</b> · " +
            esc(c.teacher) +
            " · " +
            c.s.length +
            " enrolled" +
            push +
            b(
              R === 2 ? "View course" : "Members & invites",
              "C=" + i + ";nav('members')",
            ),
        );
      })
      .join("") || empty
  );
}
function assignOwner() {
  const name = val("owner");
  if (!D.teachers.includes(name)) return toast("Select a registered teacher.");
  cls().teacher = name;
  nav("members");
  toast("Teacher assigned.");
}
function members() {
  let c = cls(),
    url = "https://cogait.example/join/" + c.code;
  return (
    title(c.n, "Teacher · " + esc(c.teacher)) +
    (!R && c.teacher === "Unassigned"
      ? box(
          "Assign a teacher",
          D.teachers.length
            ? select("Registered teacher", "owner", D.teachers, D.teachers[0]) +
                btn("Assign teacher", "assignOwner()")
            : go("Invite a teacher", "teachers"),
        )
      : "") +
    (!R && D.teachers.includes(c.teacher)
      ? row(btn("Open teacher roster", "D.teacher=cls().teacher;openRoster(C)"))
      : "") +
    (R !== 2
      ? box(
          "Class invitation",
          row(
            "<b>" +
              c.code +
              "</b>" +
              b("Copy code", "copy('" + c.code + "')") +
              b("Copy demo link", "copy('" + url + "')") +
              btn("Join as student", "enter(2);$('code').value='" + url + "'"),
          ) +
            "<small>" +
            url +
            "</small>",
        ) +
        box(
          c.s.length + " enrolled",
          c.s.map((s) => item(esc(s))).join("") || empty,
        )
      : "") +
    box(
      "Assignments",
      tasks(list().filter((i) => D.as[i].c === C)) +
        (R === 1 ? publishBtn() : ""),
    )
  );
}
const publishBtn = () =>
  btn("Publish assignment", mine().length ? "nav('build')" : "nav('classes')");
function tasks(ids) {
  return (
    ids
      .map((i) => {
        let a = D.as[i],
          done = a.results[D.student],
          count = Object.keys(a.results).length;
        return item(
          "<div><b>" +
            esc(a.n) +
            "</b><br><small>" +
            a.date +
            " · " +
            esc(D.classes[a.c].n) +
            (a.private ? " · Private practice" : "") +
            "</small></div>" +
            push +
            (R == 2
              ? done
                ? score(a, done) + "%"
                : "Due today"
              : count + "/" + D.classes[a.c].s.length + " submitted") +
            b(
              R !== 2 ? "Analytics" : done ? "Analysis" : "Open",
              "openTask(" + i + ")",
            ),
        );
      })
      .join("") || empty
  );
}
function openTask(i) {
  A = i;
  let a = as();
  if (R === 2 && !a.seen.includes(D.student)) a.seen.push(D.student);
  nav(R !== 2 ? "analytics" : a.results[D.student] ? "analysis" : "intro");
}
function home() {
  let ids = list(),
    students = new Set(mine().flatMap((i) => D.classes[i].s)),
    active = new Set(ids.flatMap((i) => Object.keys(D.as[i].results))),
    todo = ids.filter((i) => !D.as[i].results[D.student]);
  if (!R)
    return (
      title(org, "Organization overview") +
      stats(
        [D.teachers.length, "Teachers"],
        [D.classes.length, "Classrooms"],
        [active.size + " / " + students.size, "Students with submissions"],
      ) +
      guide(
        "Open Add or manage teachers. Invite a teacher, then register with their code to connect a new classroom.",
      ) +
      two(
        box(
          "Faculty",
          go("Add or manage teachers", "teachers") +
            D.teachers
              .map((t) =>
                item(
                  esc(t) +
                    push +
                    D.classes.filter((c) => c.teacher === t).length +
                    " classes",
                ),
              )
              .join(""),
        ),
        box("Enrollment", courses()),
      ) +
      box("Recent participation", tasks(ids.slice(0, 4)))
    );
  return (
    title(
      "Welcome, " + (R === 1 ? D.teacher : D.student).split(" ")[0],
      org + " · " + (R === 1 ? "Teacher" : "Student"),
    ) +
    (R === 1
      ? stats(
          [mine().length, "Classrooms"],
          [students.size, "Students"],
          [
            ids.filter(
              (i) => !D.as[i].reviewed && Object.keys(D.as[i].results).length,
            ).length,
            "Assignments pending review",
          ],
        ) +
        guide(
          mine().length
            ? "Publish an assessment or open analytics to compare students with the same score."
            : "Create a classroom and share its invitation with a student.",
        ) +
        row(btn("Create classroom", "nav('classes')") + publishBtn()) +
        "<br>" +
        box("Recently published", tasks(ids.slice(0, 4))) +
        two(
          box("Classrooms", courses()),
          box(
            "Classroom activity",
            mine()
              .map((i) =>
                item(
                  esc(D.classes[i].s.at(-1) || "No student yet") +
                    " · " +
                    esc(D.classes[i].n),
                ),
              )
              .join("") +
              ids
                .slice(0, 2)
                .map((i) =>
                  item(
                    Object.keys(D.as[i].results).length +
                      " responses · " +
                      esc(D.as[i].n),
                  ),
                )
                .join(""),
          ),
        )
      : guide(
          todo.length
            ? "Open your next task. Try a question on your own before asking for a hint."
            : "Review an analysis to find a topic for private practice.",
        ) +
        box("Up next", tasks(todo)) +
        two(
          box("Enrolled courses", courses()),
          box(
            "Recent results",
            tasks(ids.filter((i) => !todo.includes(i)).slice(0, 3)) +
              go("Explore progress", "progress"),
          ),
        ))
  );
}
const presets = [
  "Class 11 · Work, Energy and Power",
  "Conceptual Newton’s Laws",
  "Mixed practice · Conservation of energy",
];
function build() {
  return (
    title(
      "Publish assignment",
      "You review every question before students see it.",
    ) +
    two(
      box(
        "Manual creation",
        "<p>Write your own questions and answer keys.</p>" +
          btn("Start writing", "editor('New assignment',[-1])"),
      ),
      box(
        "AI assignment builder",
        "<p>Choose a 25-question draft · 100 marks · 50 minutes.</p>" +
          presets
            .map((p, i) => item(b("✧ Generate " + p, "generate(" + i + ")")))
            .join(""),
      ),
    )
  );
}
function generate(i) {
  scrollTo(0, 0);
  P = "loading";
  draw();
  gen = setTimeout(() => {
    let topics =
      i < 3
        ? [
            [0, 1, 2, 3, 6],
            [5, 4],
            [6, 1, 2],
          ][i]
        : selected;
    editor(
      presets[i] ||
        (i === 3 ? "Reteach" : "Private practice") +
          " · " +
          topics.map((j) => bank[j][0]).join(", "),
      topics,
      i >= 3,
      i === 4,
      i !== 4,
    );
  }, 1550);
}
function editor(n, topics, follow = false, priv = false, full = false) {
  draft = {
    n,
    c: C,
    qs: full
      ? paper(topics, follow)
      : topics.map((i) =>
          i < 0
            ? {
                i,
                t: "General",
                q: "",
                key: "",
                m: 5,
                d: "Medium",
                type: "Short answer",
              }
            : make(i, +follow),
        ),
    help: true,
    time: full ? 50 : priv ? 10 : 20,
    parent: priv ? (as().parent ?? A) : undefined,
    results: {},
    seen: [],
    date: "Dec",
    private: priv ? D.student : "",
    follow,
  };
  if (priv) {
    D.as.push(draft);
    openTask(D.as.length - 1);
  } else nav("edit");
}
function select(t, id, arr, v) {
  return (
    "<label>" +
    t +
    '<select id="' +
    id +
    '">' +
    arr
      .map(
        (x) =>
          "<option " + (x === v ? "selected" : "") + ">" + esc(x) + "</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function edit() {
  let d = draft;
  return (
    title("Review draft", d.qs.length + " questions · " + marks(d) + " marks") +
    box(
      "Settings",
      input("Assignment title", "an", d.n) +
        select(
          "Classroom",
          "ac",
          mine().map((i) => D.classes[i].n + " · " + D.classes[i].code),
          D.classes[d.c].n + " · " + D.classes[d.c].code,
        ) +
        input("Minutes", "time", d.time, "number") +
        '<label><input type="checkbox" id="help" ' +
        (d.help ? "checked" : "") +
        "> Allow Socratic hints</label>",
    ) +
    (d.qs.length > 4
      ? '<div class="questionMap">' +
        d.qs.map((q, i) => b(i + 1, "jumpDraft(" + i + ")")).join("") +
        b("Review publishing settings", "jumpDraft(-1)") +
        "</div>"
      : "") +
    d.qs
      .map((q, j) =>
        box(
          "Question " + (j + 1),
          input("Topic", "t" + j, q.t) +
            '<label>Question<textarea id="q' +
            j +
            '">' +
            esc(q.q) +
            "</textarea></label>" +
            two(
              select(
                "Type",
                "type" + j,
                ["Numeric", "Short answer", "True / False"],
                q.type,
              ),
              select("Difficulty", "d" + j, ["Easy", "Medium", "Hard"], q.d),
            ) +
            two(
              input("Marks", "m" + j, q.m, "number"),
              input("Answer key", "key" + j, q.key),
            ) +
            b("Remove", "sync();draft.qs.splice(" + j + ",1);draw()"),
        ),
      )
      .join("") +
    row(
      b(
        "+ Add question",
        "sync();draft.qs.push({i:-1,t:'General',m:5,d:'Medium',type:'Numeric'});draw()",
      ) + btn("Approve & publish", "publish()"),
    )
  );
}
function jumpDraft(j) {
  dismissCoach();
  const el =
    j < 0 ? document.querySelector('button[onclick="publish()"]') : $("q" + j);
  el.scrollIntoView({ block: "center" });
  el.focus({ preventScroll: true });
}
function sync() {
  let d = draft;
  d.n = val("an");
  d.c = mine()[$("ac").selectedIndex];
  d.time = +val("time");
  d.help = $("help").checked;
  d.qs.forEach((q, j) => {
    if (q.q !== val("q" + j) || q.t !== val("t" + j)) {
      q.i = -1;
      delete q.formula;
    }
    for (let k of ["t", "q", "type", "d", "key", "m"]) q[k] = val(k + j);
    q.m = +q.m;
  });
}
function publish() {
  sync();
  let d = draft;
  if (
    !d.n ||
    !d.qs.length ||
    !(d.time >= 1 && d.time <= 180) ||
    d.qs.some(
      (q) =>
        !q.t ||
        !q.q ||
        !q.key ||
        !(q.m > 0) ||
        (q.type === "Numeric" && !Number.isFinite(+q.key)) ||
        (q.type === "True / False" && !/^(true|false)$/i.test(q.key)),
    )
  ) {
    const bad = d.qs.findIndex(
      (q) =>
        !q.t ||
        !q.q ||
        !q.key ||
        !(q.m > 0) ||
        (q.type === "Numeric" && !Number.isFinite(+q.key)) ||
        (q.type === "True / False" && !/^(true|false)$/i.test(q.key)),
    );
    if (bad >= 0) jumpDraft(bad);
    else if (!d.qs.length) dismissCoach();
    else {
      dismissCoach();
      $(!d.n ? "an" : "time").focus();
    }
    return toast(
      !d.qs.length
        ? "Add a question before publishing."
        : bad >= 0
          ? "Check question " + (bad + 1) + ", its answer key and marks."
          : "Enter a title and a duration of 1–180 minutes.",
    );
  }
  C = d.c;
  D.as.push(d);
  A = D.as.length - 1;
  nav("published");
}
function published() {
  return (
    title(
      "Published to " + cls().n,
      esc(as().n) +
        " · Notifications delivered to " +
        cls().s.length +
        " students.",
    ) +
    box(
      "Continue as a student",
      row(
        cls()
          .s.map((s, k) =>
            btn(
              esc(s),
              "D.student=cls().s[" + k + "];enter(2,false);nav('alerts')",
            ),
          )
          .join("") || btn("Invite students", "nav('members')"),
      ),
    ) +
    btn("Class analytics", "nav('analytics')")
  );
}
const marks = (a) => sum(a.qs.map((q) => q.m)),
  earned = (a, r) => sum(r.map((x, j) => (x.ok ? a.qs[j].m : 0))),
  score = (a, r) => Math.round((100 * earned(a, r)) / marks(a)),
  correct = (q, v) =>
    !!v.trim() &&
    (q.type === "Numeric"
      ? +q.key === +v
      : q.key.toLowerCase() === v.trim().toLowerCase());
function intro() {
  let a = as();
  return (
    '<div class="narrow">' +
    title(
      a.n,
      a.private
        ? "Private practice · Only visible to you"
        : esc(D.classes[a.c].teacher),
    ) +
    box(
      "Before you begin",
      "<p>" +
        a.qs.length +
        " questions · " +
        a.time +
        " minutes · " +
        marks(a) +
        " marks</p><p>Work independently. Enter numbers without units or match the requested short answer. " +
        (a.help ? "Hints are optional and recorded." : "Hints are disabled.") +
        "</p><p>Try fullscreen. Leaving the tab or fullscreen triggers a simulated warning. Copy and paste are restricted inside the exercise. Screenshot events are demonstrations only. No surveillance or penalties.</p>" +
        btn(
          a.sessions?.[D.student]
            ? "Resume assessment"
            : "Enter fullscreen & start",
          "start()",
        ),
    ) +
    "</div>"
  );
}
function start() {
  scrollTo(0, 0);
  let a = as();
  a.sessions ??= {};
  exam = a.sessions[D.student] ??= {
    left: a.time * 60,
    events: [],
    r: a.qs.map(() => ({ v: "", h: 0, msg: [] })),
  };
  Q = exam.current ?? 0;
  exam.warn = "";
  exam.end = Date.now() + exam.left * 1000;
  P = "exam";
  draw();
  fullscreen();
  timer = setInterval(tick, 500);
}
function fullscreen() {
  if (!document.fullscreenElement)
    document.documentElement
      .requestFullscreen?.()
      .catch(() => toast("Using simulated lock in this window."));
}
function tick() {
  if (!exam) return;
  exam.left = Math.max(0, Math.ceil((exam.end - Date.now()) / 1000));
  $("clock").textContent =
    Math.floor(exam.left / 60) + ":" + String(exam.left % 60).padStart(2, "0");
  if (!exam.left) leave(true, true);
}
function leave(sub = false, timeout = false) {
  if (
    sub &&
    !timeout &&
    !confirm(
      "Submit " +
        exam.r.filter((x) => x.v.trim()).length +
        " of " +
        exam.r.length +
        " answered questions? Any blanks will receive zero marks.",
    )
  )
    return;
  clearInterval(timer);
  let a = as(),
    s = D.student;
  if (sub) {
    a.results[s] = exam.r.map((x, j) => ({ ...x, ok: correct(a.qs[j], x.v) }));
    a.reviewed = false;
    delete a.sessions[s];
  }
  exam = null;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  nav(sub ? "analysis" : "intro");
  if (timeout) toast("Time is up. Saved responses submitted.");
}
function violation(t) {
  if (!exam || exam.warn) return;
  exam.events.push(t);
  exam.warn = t;
  draw();
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) violation("Switched tabs");
});
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) violation("Exited fullscreen");
});
for (let ev of ["copy", "paste", "cut"])
  document.addEventListener(ev, (e) => {
    if (exam) {
      e.preventDefault();
      toast("Simulated restriction · " + ev + " is disabled here.");
    }
  });
function recordAnswer(value) {
  exam.r[Q].v = value;
  save();
  $("count").textContent = exam.r.filter((x) => x.v.trim()).length;
  document.querySelector(".questionMap .active").textContent =
    Q + 1 + (value.trim() ? " ✓" : "");
}
function assessment() {
  let a = as(),
    q = a.qs[Q],
    x = exam.r[Q];
  if (exam.warn)
    return box(
      "Assessment interrupted",
      "<p>" +
        exam.warn +
        " · Simulated event recorded. Your answers are safe.</p>" +
        btn("Return to assessment", "exam.warn='';draw();fullscreen()"),
    );
  return (
    title(
      a.n,
      '<strong id="count">' +
        exam.r.filter((x) => x.v.trim()).length +
        "</strong> / " +
        exam.r.length +
        " answered",
    ) +
    '<div class="questionMap">' +
    exam.r
      .map((r, i) =>
        b(
          i + 1 + (r.v.trim() ? " ✓" : ""),
          "Q=" + i + ";draw()",
          Q === i ? "active" : "",
        ),
      )
      .join("") +
    push +
    b(
      "Demo screenshot restriction",
      "violation('Screenshot restriction demo')",
    ) +
    "</div>" +
    two(
      box(
        "Question " + (Q + 1) + " / " + a.qs.length,
        "<small>" +
          esc(q.t) +
          " · " +
          q.d +
          " · " +
          q.m +
          " marks</small><h3>" +
          esc(q.q) +
          "</h3><label>Your answer · " +
          q.type +
          '<textarea id="answer" oninput="recordAnswer(this.value)" placeholder="Try it first…">' +
          esc(x.v) +
          "</textarea></label><p>Responses saved locally · " +
          exam.events.length +
          " events</p>" +
          row(
            (Q ? b("Previous", "Q--;draw()") : "") +
              (Q < a.qs.length - 1
                ? btn("Next question", "Q++;draw()")
                : btn("Submit", "leave(true)")),
          ) +
          (exam.r.some((r) => !r.v.trim())
            ? b(
                "Next unanswered",
                "Q=(Q+1+exam.r.slice(Q+1).concat(exam.r.slice(0,Q+1)).findIndex(r=>!r.v.trim()))%exam.r.length;draw()",
                "flat",
              )
            : "") +
          (Q < a.qs.length - 1
            ? b("Finish assessment", "leave(true)", "flat")
            : ""),
      ),
      box(
        "✧ Thinking partner",
        a.help
          ? "<small>Support level " +
              x.h +
              " / 4</small>" +
              messages(x.msg) +
              (x.h === 4
                ? "<p>Try revising your answer. Can you justify each step?</p>"
                : row(
                    [
                      "Give me the answer",
                      "I have a starting idea",
                      "Check my reasoning",
                    ]
                      .map((t, i) => b(t, "hint(" + i + ")"))
                      .join(""),
                  ) +
                  '<label><input id="thought" placeholder="Share your thinking…" onkeydown="if(event.key===\'Enter\')hint(3)"></label>' +
                  b("Send", "hint(3)"))
          : "Hints off for this assessment.",
      ),
    )
  );
}
function messages(ms) {
  return ms
    .map(
      ([u, r], i) =>
        '<div class="bubble me">' +
        esc(u) +
        '</div><div class="bubble stream" id="msg' +
        i +
        '">' +
        esc(r) +
        "</div>",
    )
    .join("");
}
function stream(ms) {
  let el = $("msg" + (ms.length - 1)),
    s = el.textContent,
    i = 0;
  el.textContent = "";
  let t = setInterval(() => {
    el.textContent = s.slice(0, (i += 4));
    if (i >= s.length || !el.isConnected) clearInterval(t);
  }, 23);
}
function hint(k) {
  let q = as().qs[Q],
    x = exam.r[Q],
    v = x.v.trim(),
    u = [
      "Give me the answer",
      "I have a starting idea",
      "Check my reasoning",
      val("thought"),
    ][k];
  if (!u) return;
  let h = bank[q.i],
    strong = correct(q, v),
    response = strong
      ? "Your entry matches. Can you explain why? "
      : v && q.i === 2 && q.q.includes("starts with " + v + " J")
        ? "That is the starting energy. What changed? "
        : v && q.type === "Numeric" && Number.isFinite(+v)
          ? "That number doesn’t balance yet. Check the operation and units. "
          : k === 0
            ? "Let’s find it together. "
            : k === 1
              ? "Good. Put that idea into words. "
              : k === 3
                ? "Test “" + u.slice(0, 60) + "” against the givens. "
                : "Try a first step in the answer box. ";
  let levels = h
    ? [
        h[8],
        h[6],
        "Write " + h[5] + ". Which values fit each term?",
        "1. Label the givens with units. 2. Substitute into " +
          h[5] +
          ". 3. Check the units and explain whether the size makes sense.",
      ]
    : [
        "What is this question asking you to find?",
        "Separate the facts from your assumptions.",
        "Connect one given to a rule about " + q.t + ".",
        "List the givens, apply your rule, then test the conclusion with an example.",
      ];
  if (q.formula) {
    levels[0] = "What quantity is unknown, and what units should it have?";
    levels[1] = q.formula;
    levels[2] = "Identify each known value in this relationship. " + q.formula;
    levels[3] =
      "Write the relationship, isolate the unknown, then substitute the values. " +
      q.formula +
      " Check the sign and units.";
  }
  x.msg.push([u, response + levels[x.h++]]);
  draw();
  stream(x.msg);
}
function bar(t, n, f) {
  return b(
    '<i style="width:' +
      n +
      '%"></i><span>' +
      esc(t) +
      "</span><b>" +
      n +
      "%</b>",
    f,
    "bar",
  );
}
function heat(xs, fn) {
  return (
    '<div class="heat">' +
    xs
      .map(
        (x, i) =>
          '<button style="background:' +
          (x >= 75 ? "#b4e2d1" : x >= 50 ? "#f9e3ad" : "#ffcabc") +
          '" onclick="' +
          fn(i) +
          '">' +
          x +
          "%</button>",
      )
      .join("") +
    "</div>"
  );
}
const historyIds = () =>
    list().filter((i) => i <= A && D.as[i].results[D.student]),
  accuracy = (r) => avg(r.map((x) => (x.ok ? 100 : 0))),
  helpCount = (r) => sum(r.map((x) => x.h));
function weak() {
  let totals = {};
  historyIds()
    .slice(0, 4)
    .forEach((id, k) => {
      let a = D.as[id];
      a.qs.forEach((q, j) => {
        if (q.i < 0) return;
        let x = a.results[D.student][j];
        totals[q.i] = (totals[q.i] || 0) + (x.ok ? 0 : k ? 2 : 5) + x.h / 4;
      });
    });
  return +(Object.keys(totals).sort((a, b) => totals[b] - totals[a])[0] ?? 2);
}
function topicSummary(a, rs) {
  return [...new Set(a.qs.map((q) => q.t))]
    .map((t) => item(esc(t) + push + topicRate(a, rs, (q) => q.t === t) + "%"))
    .join("");
}
function analysis() {
  let a = as(),
    r = a.results[D.student],
    w = weak(),
    h = bank[w],
    ids = historyIds().slice(0, 4),
    miss = ids.filter((i) =>
      D.as[i].qs.some((q, j) => q.i === w && !D.as[i].results[D.student][j].ok),
    ).length;
  let j =
      focus < 0
        ? Math.max(
            0,
            r.findIndex((x) => !x.ok),
          )
        : focus,
    q = a.qs[j],
    x = r[j];
  return (
    title(a.n, "Submitted · Synthetic learning snapshot") +
    guide(
      "Select a question to inspect your reasoning, then choose study or private practice below.",
    ) +
    stats(
      [earned(a, r) + " / " + marks(a), "Score"],
      [accuracy(r) + "%", "Accuracy"],
      [helpCount(r), "Hint turns"],
    ) +
    two(
      box(
        "Topic performance",
        topicSummary(a, [r]) +
          '<details open><summary>Review questions</summary><div class="questions">' +
          a.qs
            .map((q, j) =>
              bar(
                q.t +
                  " · Q" +
                  (j + 1) +
                  " · " +
                  (r[j].h ? "L1–" + r[j].h : "Independent"),
                r[j].ok ? 100 : 0,
                "focus=" + j + ";draw()",
              ),
            )
            .join("") +
          "</div></details>" +
          heat(
            r.map((x) => (x.ok ? 100 : 0)),
            (i) => "focus=" + i + ";draw()",
          ) +
          "<p>Strengths · " +
          ([...new Set(a.qs.map((q) => q.t))]
            .filter((t) => topicRate(a, [r], (q) => q.t === t) >= 80)
            .map(esc)
            .join(", ") || "Keep exploring") +
          "</p><b>" +
          esc(q.q) +
          "</b><p>Your response · " +
          esc(x.v || "Blank") +
          "　Key · " +
          esc(q.key) +
          "</p><p>" +
          esc(
            q.formula ||
              bank[q.i]?.[6] ||
              "Compare your wording with the exact key.",
          ) +
          "</p>" +
          messages(x.msg || []),
      ),
      box(
        "Analysis Agent",
        messages(chat) +
          [
            "Why did I struggle?",
            "Which topic should I prioritize?",
            "How has my performance changed?",
          ]
            .map((t, i) => item(b(t, "ask(" + i + ")")))
            .join(""),
      ),
    ) +
    box(
      "Recommended practice",
      "<p>" +
        (miss
          ? "You missed " +
            h[0].toLowerCase() +
            " in " +
            miss +
            " of your last " +
            ids.length +
            " tasks. " +
            h[6]
          : "Let’s stretch your understanding of " + h[0].toLowerCase() + ".") +
        " Would you like to explore an example or try it yourself?</p>" +
        paths() +
        row(
          go("My progress", "progress") +
            (D.guided
              ? btn("Review class results as teacher", "teacherView()")
              : ""),
        ),
    )
  );
}
function paths() {
  return row(
    (P === "study"
      ? go("Back to analysis", "analysis")
      : b("Study " + bank[weak()][0], "nav('study')")) +
      btn(
        "Generate private practice",
        "C=as().c;selected=[weak()];generate(4)",
      ),
  );
}
function ask(i) {
  let h = bank[weak()],
    ids = historyIds(),
    old = D.as[ids.at(-1)],
    r = as().results[D.student];
  let study = P === "study";
  chat.push([
    study
      ? ["Why this rule?", "Show another step"][i]
      : ["What went wrong?", "What should I prioritize?", "What changed?"][i],
    study
      ? [h[6] + " " + h[8], h[7] + " Try changing one value."][i]
      : [
          "You left " +
            r.filter((x) => !x.v).length +
            " blank and used " +
            helpCount(r) +
            " hints. Check this idea first. " +
            h[6],
          h[0] + ". " + h[8],
          ids.length > 1
            ? "Your accuracy moved from " +
              accuracy(old.results[D.student]) +
              "% in " +
              old.date +
              " to " +
              accuracy(r) +
              "% now."
            : "This is your first submission.",
        ][i],
  ]);
  draw();
  stream(chat);
}
function study() {
  let h = bank[weak()];
  return (
    title("Study notes · " + h[0]) +
    two(
      box(
        h[5],
        "<p>" +
          h[6] +
          '</p><svg viewBox="0 0 340 130"><rect width="340" height="130" fill="#d7efe8" rx="16"/><path d="M30 91H310M140 60h104l-12-9m12 9-12 9" stroke="#195848" stroke-width="3" fill="none"/><rect x="70" y="44" width="64" height="46" rx="6" fill="#fcaa62"/><text x="80" y="72">mass</text><text x="159" y="43">motion</text>' +
          (weak() === 2
            ? '<path d="M130 108H40l10-7m-10 7 10 7" stroke="red" fill="none"/><text x="144" y="114">friction → heat</text>'
            : "") +
          "</svg><h3>Worked example</h3><p>" +
          h[7] +
          "</p><b>" +
          h[8] +
          "</b><br>" +
          b("Print / Save PDF", "print()"),
      ),
      "<aside>" +
        box(
          "Explore the idea",
          messages(chat) +
            row(
              b("Why this rule?", "ask(0)") + b("Show another step", "ask(1)"),
            ) +
            "<br>" +
            paths(),
        ) +
        "</aside>",
    )
  );
}
function openPending() {
  const a = as();
  D.student =
    cls().s.find((s) => a.sessions?.[s]) || cls().s.find((s) => !a.results[s]);
  const id = A;
  enter(2, false);
  openTask(id);
}
function canSimulate(a) {
  return (
    cls().s.length < 4 ||
    cls().s.some((s) => !a.results[s] && s !== D.student && !a.sessions?.[s])
  );
}
function simulate() {
  let a = as();
  if (cls().s.length < 4) {
    for (let n of [
      "Lina Wu",
      "Oliver Roy",
      "Anya Singh",
      "Rafael Cruz",
      "Sofia Diaz",
    ])
      if (!cls().s.includes(n)) cls().s.push(n);
  }
  cls().s.forEach((s, k) => {
    if (!a.results[s] && s !== D.student && !a.sessions?.[s])
      a.results[s] = sample(a.qs, k, a.follow ? 6 : 4);
  });
  draw();
}
function band(k) {
  let a = as();
  toast(
    Object.keys(a.results)
      .filter((n) => {
        let v = score(a, a.results[n]);
        return (v < 50 ? 0 : v < 75 ? 1 : 2) === k;
      })
      .join(", ") || "No students in this band",
  );
}
function analytics() {
  let a = as();
  C = a.c;
  let rs = Object.values(a.results),
    ns = Object.keys(a.results),
    rates = a.qs.map((q, j) => avg(rs.map((r) => (r[j].ok ? 100 : 0)))),
    j = focus < 0 ? rates.indexOf(Math.min(...rates)) : focus,
    q = a.qs[j],
    h = bank[q.i],
    weakIds = [
      ...new Set(
        a.qs
          .filter((q) => q.i >= 0 && topicRate(a, rs, (p) => p.i === q.i) < 80)
          .map((q) => q.i),
      ),
    ];
  return (
    title(a.n, esc(cls().n)) +
    stats(
      [rs.length + " / " + cls().s.length, "Completion"],
      [avg(rs.map((r) => score(a, r))) + "%", "Average score"],
      [avg(rs.map(helpCount)), "Average hint turns"],
    ) +
    (R === 1
      ? row(
          (canSimulate(a)
            ? b(
                cls().s.length < 4
                  ? "Add 5 demo peers & simulate results"
                  : "Simulate remaining peers",
                "simulate()",
              )
            : "") +
            b(
              a.reviewed ? "Reviewed ✓" : "Mark reviewed",
              "as().reviewed=true;draw()",
            ) +
            go("Class progress", "progress"),
        )
      : "") +
    "<br>" +
    (!rs.length
      ? box(
          "Waiting for submissions",
          cls().s.length
            ? btn("Open as student", "openPending()")
            : btn("Invite a student", "nav(\'members\')"),
        )
      : two(
          box(
            "Question accuracy",
            topicSummary(a, rs) +
              '<div class="questions">' +
              rates
                .map((n, k) =>
                  bar(
                    "Q" + (k + 1) + " · " + a.qs[k].t,
                    n,
                    "focus=" + k + ";draw()",
                  ),
                )
                .join("") +
              "</div><p>" +
              esc(q.q) +
              "</p>" +
              heat(
                rs.map((r) => (r[j].ok ? 100 : 0)),
                (k) => "person=Object.keys(as().results)[" + k + "];draw()",
              ) +
              "<small>Students in roster order below · " +
              rs.filter((r) => r[j].h).length +
              " used hints</small>",
          ),
          box(
            "Score distribution",
            ["0–49", "50–74", "75–100"]
              .map((t, k) => {
                let matches = ns.filter((n) => {
                  let v = score(a, a.results[n]);
                  return (v < 50 ? 0 : v < 75 ? 1 : 2) === k;
                });
                return bar(
                  t + " · " + matches.length + " students",
                  Math.round((100 * matches.length) / rs.length),
                  "band(" + k + ")",
                );
              })
              .join(""),
          ),
        ) +
        two(
          box(
            "Compare students",
            ns
              .map((n, k) =>
                item(
                  b(
                    esc(n),
                    "person=Object.keys(as().results)[" + k + "];draw()",
                  ) +
                    push +
                    score(a, rs[k]) +
                    "% · " +
                    helpCount(rs[k]) +
                    " hints",
                ),
              )
              .join(""),
          ),
          box(
            esc(person || ns[0]),
            a.results[person || ns[0]]
              .map((x, k) =>
                item(
                  "Q" +
                    (k + 1) +
                    " · " +
                    esc(x.v || "Blank") +
                    push +
                    (x.h ? "Levels 1–" + x.h : "Independent") +
                    (x.ok ? " ✓" : " ×") +
                    messages(x.msg || []),
                ),
              )
              .join(""),
          ),
        ) +
        (R === 1
          ? box(
              "Recommended review",
              weakIds
                .map((i) => {
                  return (
                    '<label><input class="target" type="checkbox" checked value="' +
                    i +
                    '"> ' +
                    bank[i][0] +
                    " · " +
                    topicRate(a, rs, (q) => q.i === i) +
                    "% correct</label><p>" +
                    bank[i][6] +
                    "</p>"
                  );
                })
                .join("") +
                (weakIds.length
                  ? btn("Reteach · Create targeted assignment", "targeted()")
                  : "<p>No supported topic below 80%. Use manual creation to customize a follow-up.</p>"),
            )
          : ""))
  );
}
function targeted() {
  selected = Array.from(
    document.querySelectorAll(".target:checked"),
    (x) => +x.value,
  );
  if (!selected.length) {
    dismissCoach();
    document.querySelector(".target")?.focus();
    return toast("Select at least one topic above the draft button.");
  }
  generate(3);
}
function progress() {
  let ids = list()
    .reverse()
    .filter((i) => {
      let a = D.as[i];
      return R === 2
        ? a.results[D.student]
        : a.c === C && Object.keys(a.results).length;
    })
    .slice(-period);
  let rows = ids.map((i) => {
    let a = D.as[i],
      rs = R === 2 ? [a.results[D.student]] : Object.values(a.results);
    return { i, a, n: avg(rs.map(accuracy)), h: avg(rs.map(helpCount)), rs };
  });
  return (
    title(
      R === 2 ? "My progress" : "Class progress",
      "Illustrative history · Select a result to inspect it.",
    ) +
    (R === 1
      ? row(
          mine()
            .map((i) =>
              b(
                esc(D.classes[i].n),
                "C=" + i + ";draw()",
                C === i ? "active" : "",
              ),
            )
            .join(""),
        )
      : "") +
    row(
      [0, 3, 5]
        .map((i) =>
          b(
            i ? "Last " + i : "All attempts",
            "period=" + i + ";draw()",
            period === i ? "active" : "",
          ),
        )
        .join(""),
    ) +
    (!rows.length
      ? go("View assignments", "tasks")
      : stats(
          [rows[0].n + "%", "Earlier accuracy"],
          [rows.at(-1).n + "%", "Latest accuracy"],
          [rows[0].h + " → " + rows.at(-1).h, "Hint turns per student"],
        ) +
        box(
          "Accuracy over time",
          rows
            .map(({ a, n, h, i }) =>
              bar(
                a.date + " · " + a.n + " · " + h + " hints",
                n,
                "openTask(" + i + ")",
              ),
            )
            .join(""),
        ) +
        box(
          "Topic history · earliest to latest",
          [...new Set(rows.flatMap((x) => x.a.qs.map((q) => q.t)))]
            .map((t) => {
              let xs = rows.filter((x) => x.a.qs.some((q) => q.t === t));
              return item(
                esc(t) +
                  push +
                  heat(
                    xs.map((x) => topicRate(x.a, x.rs, (q) => q.t === t)),
                    (k) => "openTask(" + xs[k].i + ")",
                  ),
              );
            })
            .join(""),
        ))
  );
}
const screens = {
  welcome,
  login,
  teachers,
  classes,
  members,
  home,
  tasks: () =>
    title("Assignments") +
    (R === 1 ? publishBtn() : "") +
    (list().length ? tasks(list()) : go("Return to dashboard", "home")),
  alerts: () =>
    title("Notifications", "New assignments · Open to mark as read") +
    (unread().length ? tasks(unread()) : go("View all assignments", "tasks")),
  build,
  edit,
  published,
  intro,
  exam: assessment,
  analysis,
  study,
  analytics,
  progress,
  loading: () =>
    box(
      "✧ Building your questions…",
      '<p>Matching concepts and preparing answer keys</p><div class="loading"></div>',
    ),
};
draw();
