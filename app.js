const QUESTIONS = [
  {
    id: "q1",
    text: "What’s your ideal way to spend a chill Saturday morning?",
    isTieBreaker: true,
    options: [
      { key: "A", label: "Heading outdoors for a walk in nature to unwind and recharge.", role: "B" },
      { key: "B", label: "Tinkering with a fun craft or project and letting my creative juices flow.", role: "A" },
      { key: "C", label: "Journaling, reflecting on the week, and catching up on an insightful podcast or book.", role: "D" },
      { key: "D", label: "Preparing a cozy homemade meal to share with people I love.", role: "C" }
    ]
  },
  {
    id: "q2",
    text: "What do you like most about starting a new project?",
    isTieBreaker: false,
    options: [
      { key: "A", label: "Designing the master blueprint—mapping out how all the moving pieces fit into the big picture.", role: "D" },
      { key: "B", label: "Encouraging the team - making sure that everyone is well-fed, energised and ready to collaborate", role: "C" },
      { key: "C", label: "Making the physical or digital prototype—turning an abstract idea into something tangible.", role: "A" },
      { key: "D", label: "Doing the preliminary fieldwork—getting out into the space, observing details, and gathering facts.", role: "B" }
    ]
  },
  {
    id: "q3",
    text: "What kind of environment helps you to think?",
    isTieBreaker: false,
    options: [
      { key: "A", label: "A dynamic work space packed with different tools and materials.", role: "A" },
      { key: "B", label: "A quiet nook with a cup of coffee/tea and a notebook.", role: "D" },
      { key: "C", label: "A calming space in nature surrounded by greenery.", role: "B" },
      { key: "D", label: "A warm communal space filled with conversation, food, and good energy.", role: "C" }
    ]
  },
  {
    id: "q4",
    text: "What is/was your favourite subject in school?",
    isTieBreaker: false,
    options: [
      { key: "A", label: "Home Economics/Food and Consumer Education (FCE): Learning how to put together a delicious and nutritious menu", role: "C" },
      { key: "B", label: "Biology/Geography: Understanding ecosystems, and how the physical world works.", role: "B" },
      { key: "C", label: "History/Social Studies: Understanding how our actions affect the world around us", role: "D" },
      { key: "D", label: "Design & Technology/Art: Hands-on creation and bringing ideas to life visually.", role: "A" }
    ]
  },
  {
    id: "q5",
    text: "What is your favourite movie genre?",
    isTieBreaker: false,
    options: [
      { key: "A", label: "Nature Documentaries: Immersive, grounded stories showcasing hidden natural wonders.", role: "B" },
      { key: "B", label: "Sci-Fi: Full of futuristic gadgets and cool visual effects.", role: "A" },
      { key: "C", label: "Thrillers/Dramas: Complex narratives packed with strategy and high-stakes decisions.", role: "D" },
      { key: "D", label: "Romantic Comedies/Reality TV: Feel-good stories centered around human connection and community.", role: "C" }
    ]
  },
  {
    id: "q6",
    text: "What's your travel style when exploring a brand-new city?",
    isTieBreaker: false,
    options: [
      { key: "A", label: "Visiting national museums and learning the history and culture of a city.", role: "D" },
      { key: "B", label: "Visiting bustling local markets and eating where the locals gather.", role: "C" },
      { key: "C", label: "Hunting down hidden creative spaces and visiting modern design museums.", role: "A" },
      { key: "D", label: "Exploring natural parks, botanical reserves, and coastal trails.", role: "B" }
    ]
  }
];

const CHARACTERS = {
  A: {
    role: "A",
    title: "The Eco-Architect",
    subtitle: "The Maker",
    traits: ["CREATIVE TINKERER", "SYSTEMS BUILDER", "TECH INNOVATOR"],
    description:
      "You are the one who naturally brings abstract ideas to life. You love figuring out how things work, building prototypes, and designing smart solutions that make sustainability functional and exciting.",
    image: "./assets/roles/role-a.jpg",
    bestieLabel: "The Climate Changemaker",
    bestieImage: "./assets/roles/role-d.jpg",
    tourName: "Energy and Water Tour",
    tourImage: "./assets/tours/Nature and Sustainability Tour Energy and Water.jpg",
    tourUrl: "https://www.eventbrite.sg/e/nature-and-sustainability-tour-energy-and-water-dec26-tickets-2005110920740?aff=ebdsoporgprofile"
  },
  B: {
    role: "B",
    title: "The Wildlife Guardian",
    subtitle: "The Protector",
    traits: ["GROUND-UP RESEARCHER", "NATURE LOVER", "DETAIL-ORIENTED"],
    description:
      "You are the one who wholeheartedly connects with the natural world. You value ground-level facts, care deeply about preserving biodiversity, and notice the critical ecological details others often miss.",
    image: "./assets/roles/role-b.jpg",
    bestieLabel: "The Food Lover",
    bestieImage: "./assets/roles/role-c.jpg",
    tourName: "Urban Biodiversity Walk",
    tourImage: "./assets/tours/Nature & Sustainability Tour Urban Biodiversity Walk.jpg",
    tourUrl: "https://www.eventbrite.sg/e/nature-sustainability-tour-urban-biodiversity-walk-dec26-tickets-2005111462360?aff=ebdsoporgprofile"
  },
  C: {
    role: "C",
    title: "The Food Lover",
    subtitle: "The Collaborator",
    traits: ["COMMUNITY CONNECTOR", "COLLABORATION BUILDER", "WARM PRESENCE"],
    description:
      "You are the one who naturally brings people together. Whether through shared meals, community spaces, or fostering local collaboration, you know that sustainability thrives on human connection.",
    image: "./assets/roles/role-c.jpg",
    bestieLabel: "The Wildlife Guardian",
    bestieImage: "./assets/roles/role-b.jpg",
    tourName: "The Secret Life of Pollinators",
    tourImage: "./assets/tours/Nature & Sustainability Tour The Secret Life of Pollinators.jpg",
    tourUrl: "https://www.eventbrite.sg/e/nature-and-sustainability-tour-the-secret-life-of-pollinators-dec26-tickets-2005111065172?aff=ebdsoporgprofile"
  },
  D: {
    role: "D",
    title: "The Climate Changemaker",
    subtitle: "The Visionary",
    traits: ["MACRO THINKER", "PATTERN FINDER", "STRATEGIC PLANNER"],
    description:
      "You are the one who naturally zooms out to see the whole board. You analyse global trends, understand complex policy systems, and look for deep structural solutions to secure a sustainable future.",
    image: "./assets/roles/role-d.jpg",
    bestieLabel: "The Eco-Architect",
    bestieImage: "./assets/roles/role-a.jpg",
    tourName: "Biodiversity and Ecosystems Tour",
    tourImage: "./assets/tours/Nature and Sustainability Tour Biodiversity & Ecosystems.jpg",
    tourUrl: "https://www.eventbrite.sg/e/nature-and-sustainability-tour-biodiversity-ecosystems-dec-26-tickets-2005111015022?aff=ebdsoporgprofile"
  }
};

function calculateMatchedRole(answers) {
  const tally = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach((opt) => {
    if (opt && tally[opt.role] !== undefined) {
      tally[opt.role] += 1;
    }
  });

  const maxVotes = Math.max(...Object.values(tally));
  const topRoles = Object.keys(tally).filter((role) => tally[role] === maxVotes);

  if (topRoles.length === 1) {
    return topRoles[0];
  }

  // Question 1 explicit tie-breaker
  const q1Role = answers[0]?.role;
  if (q1Role && topRoles.includes(q1Role)) {
    return q1Role;
  }

  return topRoles[0];
}

const state = {
  screen: "home", // "home" | "quiz" | "reveal"
  questionIndex: 0,
  answers: [],
  role: null
};

const appEl = document.getElementById("app");

function render() {
  appEl.classList.toggle("reveal-mode", state.screen === "reveal");

  if (state.screen === "home") {
    appEl.innerHTML = `
      <section class="scrap-card">
        <div class="washi-tape"></div>
        <h1 class="main-title" style="font-size: 2.15rem;">Discover Your Sustainability Hero!</h1>
        <p class="home-note">
          6 quick questions to match your eco personality and learn more about our free corresponding Sustainability Tour.
        </p>
        <button id="start-quiz-btn" class="primary-btn" type="button">Start Quiz</button>
      </section>
    `;
    document.getElementById("start-quiz-btn").addEventListener("click", () => {
      state.screen = "quiz";
      state.questionIndex = 0;
      state.answers = [];
      render();
    });
    return;
  }

  if (state.screen === "quiz") {
    const q = QUESTIONS[state.questionIndex];
    appEl.innerHTML = `
      <section class="scrap-card">
        <div class="washi-tape teal"></div>
        <span class="progress-pill">Question ${state.questionIndex + 1} of ${QUESTIONS.length}</span>
        <h2 class="main-title" style="font-size: 1.5rem;">${q.text}</h2>
        <div class="option-list">
          ${q.options
            .map(
              (opt, idx) => `
                <button class="option-btn" type="button" data-opt-index="${idx}">
                  <strong>${opt.key})</strong> ${opt.label}
                </button>
              `
            )
            .join("")}
        </div>
      </section>
    `;

    appEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.optIndex);
        state.answers[state.questionIndex] = q.options[idx];

        if (state.questionIndex < QUESTIONS.length - 1) {
          state.questionIndex += 1;
        } else {
          state.role = calculateMatchedRole(state.answers);
          state.screen = "reveal";
        }
        render();
      });
    });
    return;
  }

  if (state.screen === "reveal") {
    const hero = CHARACTERS[state.role];
    appEl.innerHTML = `
      <section class="scrap-card no-margin-line reveal-hero-card">
        <div class="washi-tape coral"></div>
        <div class="hero-split">
          <div class="hero-left-col">
            <img class="hero-print-img" src="${hero.image}" alt="${hero.title}" />
          </div>
          <div class="hero-right-col">
            <h1 class="main-title reveal-hero-title">You are ${hero.title.toUpperCase()}.</h1>
            <div class="accent-subtitle reveal-hero-subtitle">${hero.subtitle}</div>
            <div class="trait-row">
              ${hero.traits.map((t) => `<span class="trait-tag">${t}</span>`).join("")}
            </div>
            <p class="hero-desc">${hero.description}</p>
          </div>
        </div>
      </section>

      <div class="reveal-bottom-grid">
        <div class="bottom-col">
          <div class="bestie-header">Your eco bestie:</div>
          <div class="polaroid-frame bestie-polaroid">
            <img src="${hero.bestieImage}" alt="${hero.bestieLabel}" />
            <div class="polaroid-caption">${hero.bestieLabel}</div>
          </div>
        </div>

        <div class="bottom-col">
          <div class="tour-polaroid-wrap">
            <div class="interest-sticker">This might interest you!</div>
            <div class="polaroid-frame tour-polaroid">
              <img src="${hero.tourImage}" alt="${hero.tourName}" />
              <div class="polaroid-caption">${hero.tourName}</div>
            </div>
            <a
              class="signup-oval-sticker"
              href="${hero.tourUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              SIGN UP HERE
            </a>
          </div>
        </div>
      </div>
    `;
  }
}

render();