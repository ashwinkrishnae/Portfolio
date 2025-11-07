/* Data + App bootstrap */

const DATA = {
  name: "Ashwin Krishna E",
  roles: ["Java Developer", "Web Developer"],
  phone: "8921061075",
  email: "ashwinkrishnatech@gmail.com",
  location: "Kannur, Kerala",
  objective: `MCA graduate and aspiring Java & Web Developer with strong knowledge of Object-Oriented Programming, Data Structures, Algorithms, and Web Technologies. Skilled in Java, Python, JavaScript, and database management. Trained in MERN stack development. Eager to apply programming skills and contribute to real-world software solutions.`,
  skills: [
    { group: "Programming Languages", items: ["Java", "Python", "JavaScript"] },
    { group: "Web Technologies", items: ["HTML5", "CSS3", "Bootstrap", "React (Basics)"] },
    { group: "Database Management", items: ["MySQL", "MongoDB (Basics)", "SQL Queries"] },
    { group: "Frameworks & Tools", items: ["MERN (Basics)", "Django (Workshop)", "Git", "VS Code"] },
    { group: "Core CS", items: ["OOPs", "Data Structures", "Algorithms", "Operating Systems"] },
    { group: "Soft Skills", items: ["Problem-Solving", "Communication", "Adaptability", "Teamwork"] },
  ],
  education: [
    { title: "Master of Computer Applications (MCA)", org: "Dr. Janaki Ammal Campus, Kannur University", year: "2023 – 2025" },
    { title: "BSc in Computer Science", org: "College Of Applied Science, Pattuvam, Kannur University", year: "2018 – 2021" },
  ],
  certifications: [
    { title: "MERN Stack Development with Java", org: "Kodnest Training Centre, Bengaluru", year: "2025" },
    { title: "The Complete 2024 Web Development Bootcamp", org: "Udemy" },
    { title: "Workshop: Python Django Framework", org: "Irohub Infotech, Kochi" },
  ],
  languages: ["English", "Malayalam", "Tamil", "Hindi"],
};

/* Minimal OOP DOM helpers */
class Component {
  el(tag, options = {}) {
    const node = document.createElement(tag);
    const { className, text, html, attrs = {}, children = [] } = options;
    if (className) node.className = className;
    if (text) node.textContent = text;
    if (html) node.innerHTML = html;
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    children.forEach((child) => node.appendChild(child));
    return node;
  }
  mount(parent, child) { parent.appendChild(child); return child; }
}

class Section extends Component {
  constructor(id, title) {
    super();
    this.id = id;
    this.title = title;
  }
  render(children = []) {
    const section = this.el("section", { className: "section fade-up", attrs: { id: this.id } });
    section.appendChild(this.el("h2", { text: this.title }));
    children.forEach((c) => section.appendChild(c));
    return section;
  }
}

/* Portfolio App */
class PortfolioApp extends Component {
  constructor(data) {
    super();
    this.data = data;
    this.root = document.getElementById("app");
  }

  init() {
    // Ensure CSS knows JS is active so slide-down starts hidden and reveals correctly
    document.documentElement.classList.add("js");

    this.renderHero();
    this.renderAbout();
    this.renderSkills();
    this.renderEducation();
    this.renderCertifications();
    this.renderLanguages();
    this.renderContact();
    this.observeReveals();
    this.bindHeader();
    this.setYear();
    this.typing();
    this.restoreTheme();
    this.applyOnLoadAnimations();
  }

  // NEW: add on-load animation classes to header brand and nav
  applyOnLoadAnimations() {
    document.querySelector(".brand")?.classList.add("onload-slide");
    document.querySelector(".site-nav")?.classList.add("onload-slide");
  }

  /* --- NEW: icon setter for the theme toggle button --- */
  setToggleIcon() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const isLight = document.documentElement.classList.contains("light");
    btn.textContent = isLight ? "☀️" : "🌙";
    btn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  }
  /* --- end NEW --- */

  renderHero() {
    const s = new Section("hero", "Welcome");
    const left = this.el("div", { className: "hero" });

    // UPDATED: make the text column slide down on reveal
    const textCol = this.el("div", { className: "slide-down" });
    textCol.append(
      this.el("div", { className: "title", text: this.data.name }),
      this.el("div", { className: "role", attrs: { id: "role" }, text: `${this.data.roles[0]} & ${this.data.roles[1]}` }),
      this.el("div", {
        className: "tags",
        children: [
          ...["Java", "Python", "JavaScript", "MERN (Basics)"].map((t) => this.el("span", { className: "tag", text: t })),
        ],
      }),
      this.el("div", {
        className: "cta",
        children: [
          this.el("a", { className: "btn btn-primary", attrs: { href: "#contact" }, text: "Hire Me" }),
          this.el("a", { className: "btn btn-outline", attrs: { href: "#skills" }, text: "View Skills" }),
          this.el("a", { className: "btn btn-outline", attrs: { href: "Resume.pdf", download: "AshwinKrishnaE-Resume.pdf" }, text: "Download Resume" }),
        ],
      })
    );

    // Removed the profile image column from hero
    // const artCol = this.el("div");
    // const img = this.el("img", { className: "profile", attrs: { src: "ashwinpic.jpg", alt: `${this.data.name} Profile Photo` } });
    // artCol.appendChild(img);

    // Only append text content to the hero
    left.append(textCol);

    this.mount(this.root, s.render([left]));
  }

  observeReveals() {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("revealed")),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    // Observe both fade-up and slide-down so hero text becomes visible
    document.querySelectorAll(".fade-up, .slide-down").forEach((el) => io.observe(el));
  }

  // If there is another observeReveals() defined below, remove it to avoid overriding this one.
  renderAbout() {
    const s = new Section("about", "Objective");
    const card = this.el("div", { className: "card" });
    card.appendChild(this.el("p", { text: this.data.objective }));
    this.mount(this.root, s.render([card]));
  }

  renderSkills() {
    const s = new Section("skills", "Skills & Abilities");
    const grid = this.el("div", { className: "grid" });
    this.data.skills.forEach(({ group, items }) => {
      const card = this.el("div", { className: "card" });
      card.appendChild(this.el("h3", { text: group }));
      const list = this.el("div", { className: "tags" });
      items.forEach((i) => list.appendChild(this.el("span", { className: "tag", text: i })));
      card.appendChild(list);
      grid.appendChild(card);
    });
    this.mount(this.root, s.render([grid]));
  }

  renderEducation() {
    const s = new Section("education", "Education");
    const grid = this.el("div", { className: "grid" });
    this.data.education.forEach(({ title, org, year }) => {
      const card = this.el("div", { className: "card" });
      card.appendChild(this.el("h3", { text: title }));
      card.appendChild(this.el("p", { text: `${org} • ${year}` }));
      grid.appendChild(card);
    });
    this.mount(this.root, s.render([grid]));
  }

  renderCertifications() {
    const s = new Section("certifications", "Certifications & Training");
    const grid = this.el("div", { className: "grid" });
    this.data.certifications.forEach(({ title, org, year }) => {
      const card = this.el("div", { className: "card" });
      card.appendChild(this.el("h3", { text: title }));
      const meta = [org, year].filter(Boolean).join(" • ");
      card.appendChild(this.el("p", { text: meta }));
      grid.appendChild(card);
    });
    this.mount(this.root, s.render([grid]));
  }

  renderLanguages() {
    const s = new Section("languages", "Languages");
    const card = this.el("div", { className: "card" });
    const list = this.el("div", { className: "tags" });
    this.data.languages.forEach((lng) => list.appendChild(this.el("span", { className: "tag", text: lng })));
    card.appendChild(list);
    this.mount(this.root, s.render([card]));
  }

  renderContact() {
    const s = new Section("contact", "Get in Touch");
    
    // Contact cards
    const contactCards = this.el("div", { className: "contact-cards" });
    
    const phone = this.el("a", { 
      className: "contact-card", 
      attrs: { href: "tel:+918921061075" },
      children: [
        this.el("div", { className: "contact-icon", text: "📞" }),
        this.el("div", { className: "contact-info", children: [
          this.el("h3", { text: "Phone" }),
          this.el("p", { text: "+91 8921061075" })
        ]})
      ]
    });

    const email = this.el("a", { 
      className: "contact-card", 
      attrs: { href: "mailto:ashwinkrishnatech@gmail.com" },
      children: [
        this.el("div", { className: "contact-icon", text: "✉️" }),
        this.el("div", { className: "contact-info", children: [
          this.el("h3", { text: "Email" }),
          this.el("p", { text: "ashwinkrishnatech@gmail.com" })
        ]})
      ]
    });

    const location = this.el("div", { 
      className: "contact-card",
      children: [
        this.el("div", { className: "contact-icon", text: "📍" }),
        this.el("div", { className: "contact-info", children: [
          this.el("h3", { text: "Location" }),
          this.el("p", { text: this.data.location })
        ]})
      ]
    });

    contactCards.append(phone, email, location);

    // Message form with formspree integration
    const form = this.el("form", {
      className: "contact-form",
      attrs: { 
        action: "https://formspree.io/f/ashwinkrishnatech@gmail.com",
        method: "POST"
      }
    });

    form.appendChild(
      this.el("div", {
        className: "form-content",
        children: [
          this.el("h3", { text: "Send Me a Message" }),
          this.el("input", {
            className: "form-input",
            attrs: {
              type: "text",
              name: "name",
              placeholder: "Your Name",
              required: "true"
            }
          }),
          this.el("input", {
            className: "form-input",
            attrs: {
              type: "email",
              name: "_replyto",
              placeholder: "Your Email",
              required: "true"
            }
          }),
          this.el("textarea", {
            className: "form-input",
            attrs: {
              name: "message",
              placeholder: "Your Message",
              rows: "4",
              required: "true"
            }
          }),
          this.el("button", {
            className: "btn btn-primary",
            attrs: { type: "submit" },
            text: "Send Message"
          })
        ]
      })
    );

    this.mount(this.root, s.render([contactCards, form]));
  }

  bindHeader() {
    // mobile nav
    const toggle = document.querySelector(".nav-toggle");
    const list = document.querySelector(".nav-list");
    toggle?.addEventListener("click", () => list.classList.toggle("open"));
    list.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => list.classList.remove("open")));

    // theme toggle
    const themeBtn = document.getElementById("themeToggle");
    /* --- UPDATED: initialize and update the icon on click --- */
    this.setToggleIcon();
    themeBtn.addEventListener("click", () => {
      const light = document.documentElement.classList.toggle("light");
      localStorage.setItem("theme", light ? "light" : "dark");
      this.setToggleIcon();
    });
    /* --- end UPDATED --- */
  }

  restoreTheme() {
    const saved = localStorage.getItem("theme");
    if (saved === "light") document.documentElement.classList.add("light");
    /* --- UPDATED: ensure icon matches restored theme --- */
    this.setToggleIcon();
    /* --- end UPDATED --- */
  }

  setYear() {
    const y = document.getElementById("year");
    y.textContent = new Date().getFullYear();
    document.getElementById("brandName").textContent = this.data.name;
    document.getElementById("brandRole").textContent = `${this.data.roles[0]} & ${this.data.roles[1]}`;
  }

  typing() {
    const target = document.getElementById("role");
    const phrases = this.data.roles;
    let i = 0, j = 0, deleting = false;

    const tick = () => {
      const current = phrases[i % phrases.length];
      if (!deleting) {
        target.textContent = current.slice(0, j) + (j % 2 ? " ▌" : "");
        j++;
        if (j > current.length + 6) deleting = true;
      } else {
        target.textContent = current.slice(0, j) + (j % 2 ? " ▌" : "");
        j--;
        if (j <= 0) { deleting = false; i++; }
      }
      setTimeout(tick, deleting ? 60 : 90);
    };
    tick();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new PortfolioApp(DATA).init();
});