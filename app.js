(function () {
  "use strict";

  const siteData = window.HIS_SITE_DATA;
  if (!siteData || !siteData.school || !siteData.website) {
    document.getElementById("app").innerHTML =
      '<main class="noscript-message"><h1>Website data could not be loaded</h1><p>Please refresh this page or contact the school directly.</p></main>';
    return;
  }

  const school = siteData.school;
  const data = siteData.website;
  const app = document.getElementById("app");
  let galleryFilter = "All";
  let pendingGalleryFilter = null;
  let lightboxItems = [];
  let lightboxIndex = 0;

  const routes = [
    { path: "/", label: "Home", title: "Learn, grow, belong" },
    { path: "/about", label: "About School", title: "About our school" },
    { path: "/principal", label: "Principal's Desk", title: "Principal's Desk" },
    { path: "/director", label: "Director's Desk", title: "Director's Desk" },
    { path: "/founder", label: "Founder's Desk", title: "Founder's Desk" },
    { path: "/vision-mission", label: "Vision & Mission", title: "Vision & Mission" },
    { path: "/achievements", label: "Achievements", title: "Achievements" },
    { path: "/birthdays", label: "Birthdays", title: "Birthdays" },
    { path: "/gallery", label: "Gallery", title: "School gallery" },
    { path: "/calendar", label: "Academic Calendar", title: "Academic calendar" },
    { path: "/timetable", label: "Time Table", title: "Class time table" },
    { path: "/curriculum", label: "Curriculum", title: "Curriculum" },
    { path: "/admission-rules", label: "Admission Rules", title: "Admission rules" },
    { path: "/fees-details", label: "Fees Details", title: "Fees details" },
    { path: "/online-admission", label: "Online Admission", title: "Online admission enquiry" },
    { path: "/eligibility-criteria", label: "Eligibility Criteria", title: "Eligibility criteria" },
    { path: "/facilities", label: "Facilities", title: "School facilities" },
    { path: "/tc", label: "Transfer Certificate (TC)", title: "Transfer certificate" },
    { path: "/contact", label: "Contact Us", title: "Contact us" },
    { path: "/downloads", label: "Downloads", title: "Downloads" },
    { path: "/mandatory-disclosure", label: "Mandatory Public Disclosure", title: "Mandatory public disclosure" },
    { path: "/fit-india", label: "Fit India", title: "Fit India" }
  ];

  const navigationGroups = [
    {
      label: "About",
      links: ["/about", "/principal", "/director", "/founder", "/vision-mission", "/achievements", "/birthdays"]
    },
    { label: "Gallery", links: ["/gallery"] },
    { label: "Academics", links: ["/calendar", "/timetable", "/curriculum"] },
    {
      label: "Admissions",
      links: ["/admission-rules", "/fees-details", "/online-admission", "/eligibility-criteria"]
    },
    { label: "Facilities", links: ["/facilities"] },
    { label: "Information", links: ["/tc", "/contact", "/downloads", "/mandatory-disclosure", "/fit-india"] }
  ];

  const facilityTitles = {
    "Transport Facilities": "Transport Facilities",
    "Library Facilities": "Library",
    "Computer Labs": "Computer Labs",
    "Sports Facilities": "Sports Facilities",
    "Art & Craft": "Art & Craft",
    "Audio Visual Room": "Audio Visual Room",
    "Smart Classrooms": "Smart Classrooms",
    "Internet Facilities": "Internet Facilities",
    "Health Care": "Health Care",
    Labs: "Science Laboratories",
    "Schoollog App": "Schoollog App",
    "Picnic & Education Outings": "Educational Trips",
    "Music & Dance": "Music & Dance",
    "Online Fees Submition": "Online Fee Submission"
  };

  const facilityDescriptions = {
    "Transport Facilities": "The school has its own vans for taking students to different places to participate in activities and provides transport across the city. An attendant travels on board to help ensure students' safety. The school has a fleet of four vans. Parents should ensure that their children reach pick-up points on time, as the transport will not be delayed if a child is unavailable. For transport concerns, contact the Transport In-charge.",
    "Library Facilities": "The school library is designed to be an inviting place that encourages students to read. Research suggests that reading for enjoyment contributes to children's educational success, regardless of their family's socioeconomic status. The collection includes storybooks such as Panchatantra, moral stories, Grandma's stories and fairy tales, including Cinderella and Snow White and the Seven Dwarfs. Students are encouraged to explore books of their choice.",
    "Computer Labs": "Computer education plays an important role in students' career development. Computers are widely used, making computer education an essential part of learning.",
    "Sports Facilities": "Playing sports can help students build self-esteem and confidence. Sport teaches that winning and losing are both part of competition, while sportsmanship builds mental strength and supports success.",
    "Art & Craft": "The programme goes beyond crafts. Students have access to space, equipment and technical support for painting, drawing and printmaking, photography, film, graphic design, games, illustration, fashion and more. The school encourages an open-door approach and collaboration—for example, fashion designers can work with photographers, and filmmakers can collaborate with costume designers.",
    "Audio Visual Room": "To enhance the teaching and learning experience and support reading, writing and listening skills, the school has a spacious, air-conditioned audio-visual room.",
    "Smart Classrooms": "Studies have found that smart classes can make a difference to students' learning habits. Students can work skillfully with digital devices, and learning content that once required several textbooks can be made available at a touch. This supports a shift from a 'one-to-many' to a guided 'one-to-one' approach to learning.",
    "Internet Facilities": "The school describes a dedicated fibre-optic network with Cisco 2900 Series routers and Cisco 2960 switches. A dedicated 1 Gbps internet connection supports the academic infrastructure. The academic block has Wi-Fi and wired LAN; the hostel connects to the academic block through RF and has 24-hour Wi-Fi access. The source also identifies D-Link DWL-3200 secured Wi-Fi connectivity.",
    "Health Care": "A healthy body supports a healthy mind, spirit and soul. The school describes physical well-being as part of student development and provides opportunities for sports activities, mental training and concentration practice to help students prepare for challenges.",
    Labs: "The laboratory provides practical opportunities to learn physics, biology and chemistry through experiments. The school keeps apparatus and tools for experiments. With information technology continually expanding, computer science is a compulsory subject from Class 1 upwards.",
    "Schoollog App": "Schoollog is a hosted solution that helps educational institutions monitor and manage day-to-day operations through a web or mobile app. It supports interaction among the school, teachers, students and parents, and is designed to be scalable and economical, with the ability to integrate with future technologies.",
    "Picnic & Education Outings": "Educational excursions extend learning beyond the classroom. Students and teachers have visited nearby and distant places, learning together about environmental issues, historical heritage and cultural centres. The school places importance on visits to sites of historical, cultural and geographical interest. Primary students are taken on picnics, while senior students take educational and sports tours to places such as Delhi, Punjab and Haryana. The source also describes international visits to Nepal, Bhutan and Thailand.",
    "Music & Dance": "The school has a music and dance faculty with a variety of instruments. Music and dance contribute to harmony and students' emotional well-being, and can help relieve stress. The school holds singing, solo and group dance, drama and other competitions to encourage students' abilities.",
    "Online Fees Submition": "Digital payments are becoming a common way to pay in India. Online payments can be made through credit or debit cards, bank accounts and e-wallets. The school encourages parents to use online options to pay school fees."
  };

  const facilityIcons = ["↗", "▤", "⌘", "◎", "✦", "▣", "▧", "⌁", "+", "⚗", "◉", "⌖", "♫", "₹"];

  const galleryTitleMap = {
    "Spic Macay Heritage Club": "SPIC MACAY Heritage Club",
    "Cultural activities": "Cultural Activities",
    "Annual function": "Annual Function",
    "School HIS": "School Activities",
    "HIS Newslatter": "School Newsletter"
  };

  const people = Array.isArray(data.persons) ? data.persons : [];
  const principal = people.find((person) => /principal/i.test(person.designation_name || "")) || null;
  const director = people.find((person) => /director/i.test(person.designation_name || "")) || null;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value, window.location.href);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function safeContactUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value);
      return ["https:", "http:", "tel:", "mailto:"].includes(url.protocol) ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function plainText(markup) {
    if (!markup) return "";
    const doc = new DOMParser().parseFromString(String(markup), "text/html");
    doc.querySelectorAll("br").forEach((element) => element.replaceWith("\n"));
    doc.querySelectorAll("p, li").forEach((element) => element.append("\n\n"));
    return (doc.body.textContent || "")
      .replace(/\u00a0/g, " ")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function paragraphs(text) {
    return String(text || "")
      .split(/\n\s*\n/)
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => `<p>${escapeHtml(part.replace(/\s*\n\s*/g, " "))}</p>`)
      .join("");
  }

  function link(path, label, className) {
    return `<a class="${escapeHtml(className || "")}" href="#${escapeHtml(path)}">${escapeHtml(label)}</a>`;
  }

  function image(url, alt, className, loading) {
    const src = safeUrl(url);
    if (!src) return `<span class="image-placeholder ${escapeHtml(className || "")}" aria-hidden="true"></span>`;
    return `<img class="${escapeHtml(className || "")}" src="${escapeHtml(src)}" alt="${escapeHtml(alt || "")}" loading="${loading || "lazy"}" decoding="async">`;
  }

  function socialLink(label, url, shortLabel) {
    const href = safeUrl(url);
    if (!href) return "";
    return `<a class="social-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}">${escapeHtml(shortLabel)}</a>`;
  }

  function currentPath() {
    const raw = window.location.hash.replace(/^#/, "");
    const path = raw.split("?")[0];
    return routes.some((route) => route.path === path) ? path : "/";
  }

  function routeByPath(path) {
    return routes.find((route) => route.path === path) || routes[0];
  }

  function getNavLink(route, current) {
    const active = route.path === current ? ' aria-current="page"' : "";
    return `<a href="#${escapeHtml(route.path)}"${active}>${escapeHtml(route.label)}</a>`;
  }

  function header(path) {
    const logoUrl = safeUrl(school.logo_small || school.logo);
    const navItems = navigationGroups.map((group) => {
      const groupRoutes = group.links.map(routeByPath);
      const active = groupRoutes.some((route) => route.path === path);
      const linkItems = groupRoutes.map((route) => getNavLink(route, path)).join("");
      if (group.links.length === 1) return getNavLink(groupRoutes[0], path);
      return `<details class="nav-group"${active ? " data-active-group" : ""}>
        <summary>${escapeHtml(group.label)}</summary>
        <div class="nav-menu">${linkItems}</div>
      </details>`;
    }).join("");

    return `    <div class="announcement-bar"><strong>Admissions open 2026–27</strong> &nbsp; Enquire with the school for current class availability</div>
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="#/" aria-label="${escapeHtml(school.name)} home">
            ${logoUrl ? image(logoUrl, `${school.name} logo`, "", "eager") : ""}
            <span class="brand-copy"><strong>${escapeHtml(school.name)}</strong><span>Hanumangarh, Rajasthan</span></span>
          </a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation">☰</button>
          <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
            ${getNavLink(routeByPath("/"), path)}
            ${navItems}
          </nav>
          <a class="header-cta" href="#/online-admission">Admission enquiry</a>
        </div>
      </header>`;
  }

  function footer() {
    const phone = safeContactUrl(`tel:+91${school.contact1 || ""}`);
    const mail = safeContactUrl(`mailto:${school.email || ""}`);
    const footerPages = ["/about", "/facilities", "/calendar", "/online-admission", "/contact", "/downloads"];
    return `<footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <section>
            <a class="footer-brand" href="#/">
              ${image(school.logo_small || school.logo, `${school.name} logo`, "", "lazy")}
              <span>${escapeHtml(school.name)}</span>
            </a>
            <p>${escapeHtml(formattedAddress())}. A school community committed to learning, character and the growth of every student.</p>
            <div class="footer-socials">
              ${socialLink("Facebook", data.facebook_link, "f")}
              ${socialLink("Instagram", data.instagram_link, "ig")}
              ${socialLink("YouTube", data.youtube_channel_link, "▶")}
            </div>
          </section>
          <section>
            <h2>Explore</h2>
            <div class="footer-links">${footerPages.map((path) => getNavLink(routeByPath(path), "")).join("")}</div>
          </section>
          <section>
            <h2>Get in touch</h2>
            <div class="footer-links">
              ${phone ? `<a href="${escapeHtml(phone)}">${escapeHtml(school.contact1)}</a>` : ""}
              ${school.contact2 ? `<a href="tel:+91${escapeHtml(school.contact2)}">${escapeHtml(school.contact2)}</a>` : ""}
              ${mail ? `<a href="${escapeHtml(mail)}">${escapeHtml(school.email)}</a>` : ""}
              ${link("/contact", "Address & directions")}
            </div>
          </section>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${escapeHtml(school.name)}. All rights reserved.</span>
          <span>RBSE · School Code ${escapeHtml(school.school_code)}</span>
        </div>
      </div>
    </footer>`;
  }

  function pageHero(title, intro, path) {
    return `<section class="page-hero">
      <div class="container page-heading">
        <div class="breadcrumbs">${link("/", "Home")} <span aria-hidden="true">/</span><span>${escapeHtml(title)}</span></div>
        <span class="eyebrow">Hanumangarh International School</span>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(intro)}</p>
      </div>
    </section>`;
  }

  function pageFrame(title, intro, content, path) {
    return `<main id="main-content">${pageHero(title, intro, path)}<section class="page-body"><div class="container">${content}</div></section></main>`;
  }

  function unavailable(title, explanation, extra) {
    return `<section class="empty-state" aria-live="polite">
      <span class="notice-mark" aria-hidden="true">i</span>
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(explanation)}</p>
      ${extra || ""}
    </section>`;
  }

  function allFacilities() {
    const items = Array.isArray(data.custom_facilities) ? data.custom_facilities : [];
    return items.map((facility, index) => {
      const title = facilityTitles[facility.title] || facility.title;
      const description = facilityDescriptions[facility.title] || plainText(facility.description);
      const firstSentence = description.split(/(?<=[.!?])\s/)[0] || description;
      return `<article class="facility-card">
        <span class="facility-icon" aria-hidden="true">${facilityIcons[index % facilityIcons.length]}</span>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(firstSentence)}</p>
        <details><summary>Read full description</summary><p>${escapeHtml(description)}</p></details>
      </article>`;
    }).join("");
  }

  function facilitiesPreview() {
    const items = Array.isArray(data.custom_facilities) ? data.custom_facilities.slice(0, 6) : [];
    return items.map((facility, index) => {
      const title = facilityTitles[facility.title] || facility.title;
      const description = facilityDescriptions[facility.title] || plainText(facility.description);
      const firstSentence = description.split(/(?<=[.!?])\s/)[0] || description;
      return `<article class="facility-card">
        <span class="facility-icon" aria-hidden="true">${facilityIcons[index % facilityIcons.length]}</span>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(firstSentence)}</p>
      </article>`;
    }).join("");
  }

  function galleries() {
    return (Array.isArray(data.gallery) ? data.gallery : []).map((gallery) => ({
      name: galleryTitleMap[gallery.name] || gallery.name,
      images: (Array.isArray(gallery.images) ? gallery.images : [])
        .map((item) => item.image)
        .filter((url) => Boolean(safeUrl(url)))
    }));
  }

  function categoryCover(category) {
    return category.images[0] || "";
  }

  function galleryPreview() {
    const preview = galleries().filter((category) => category.images.length).slice(0, 4);
    return preview.map((category, index) => `<button class="gallery-card" type="button" data-open-gallery="${escapeHtml(category.name)}" aria-label="Open ${escapeHtml(category.name)} gallery">
      ${image(categoryCover(category), `${category.name} school photographs`, "", "lazy")}
      <span class="gallery-card-label">${escapeHtml(category.name)}</span>
    </button>`).join("");
  }

  function galleryPage() {
    const categories = galleries();
    const names = ["All", ...categories.map((category) => category.name)];
    const selected = galleryFilter === "All"
      ? categories
      : categories.filter((category) => category.name === galleryFilter);
    lightboxItems = selected.flatMap((category) => category.images.map((url) => ({ url, category: category.name })));

    const buttons = names.map((name) => `<button class="filter-button" type="button" data-gallery-filter="${escapeHtml(name)}" aria-pressed="${name === galleryFilter}">${escapeHtml(name)}</button>`).join("");
    const cards = lightboxItems.map((item, index) => `<button class="gallery-card" type="button" data-lightbox-index="${index}" aria-label="View photo ${index + 1} from ${escapeHtml(item.category)}">
      ${image(item.url, `${item.category} — school photograph ${index + 1}`, "", "lazy")}
      <span class="gallery-card-label">${escapeHtml(item.category)}</span>
    </button>`).join("");

    return pageFrame("School gallery", "Browse moments and activities from the school's original photo collection.", `<div class="gallery-filters" aria-label="Filter gallery">${buttons}</div>
      <div class="gallery-grid gallery-grid-full">${cards || unavailable("No photos available", "No images are available for this gallery category.")}</div>
      <dialog class="lightbox" id="lightbox" aria-label="Photo viewer">
        <div class="lightbox-content">
          <div class="lightbox-controls">
            <button type="button" data-lightbox-prev aria-label="Previous photo">←</button>
            <button type="button" data-lightbox-next aria-label="Next photo">→</button>
            <button type="button" data-lightbox-close aria-label="Close photo viewer">×</button>
          </div>
          <img id="lightbox-image" alt="">
          <div class="lightbox-caption"><span id="lightbox-caption"></span><span id="lightbox-position"></span></div>
        </div>
      </dialog>`, "/gallery");
  }

  function personSummary(person, type) {
    if (!person) return "";
    const isPrincipal = type === "principal";
    const quote = isPrincipal
      ? "Education should awaken the power and beauty within every learner. We believe student growth is strongest when students, families and staff work together."
      : "HIS aims to nurture young people through a stimulating academic environment, caring guidance and opportunities to develop as thoughtful members of society.";
    const route = isPrincipal ? "/principal" : "/director";
    return `<article class="leader-card">
      ${image(person.image, `${person.name}, ${person.designation_name}`, "", "lazy")}
      <div><span class="eyebrow">${escapeHtml(person.designation_name)}</span>
        <h3>${escapeHtml(person.name)}</h3><p>${escapeHtml(quote)}</p>
        ${link(route, "Read the message →", "text-link")}
      </div>
    </article>`;
  }

  function cleanedPersonMessage(person, type) {
    if (type === "principal") {
      return [
        "Education is about awakening the power and beauty that lie within each of us. At Hanumangarh International School, we see schooling as a child's first contact with a wider world of learning, challenge and sharing.",
        "We believe student achievement grows from a strong partnership among students, parents and staff. Through thoughtful teaching, student support and co-curricular opportunities, we work to build a strong foundation for each learner."
      ];
    }
    return [
      "Hanumangarh International School seeks to provide an inclusive, well-equipped learning environment that responds to the needs of children growing up in the 21st century.",
      "The school aims to contribute to the development of young people through an intellectually stimulating academic environment and the guidance of dedicated teachers. We wish the school community a continuing journey towards higher standards of excellence."
    ];
  }

  function aboutCopy() {
    return [
      "Hanumangarh International School is a co-educational school affiliated with RBSE. The school aims to help students reach their academic and personal potential, with a foundation grounded in Indian culture, society, ideas, and moral and ethical values.",
      "The school provides co-curricular opportunities in a natural setting and recognizes different learning styles. Students are encouraged to grow in every dimension of their lives as curious learners, critical thinkers and responsible members of a changing society.",
      "The school community believes in teamwork and in working together for the benefit of students."
    ];
  }

  function schoolFacts() {
    return `<dl class="school-facts">
      <div><dt>Board</dt><dd>RBSE</dd></div>
      <div><dt>School code</dt><dd>${escapeHtml(school.school_code)}</dd></div>
      <div><dt>Affiliation code</dt><dd>${escapeHtml(school.affiliation_code)}</dd></div>
      <div><dt>Location</dt><dd>${escapeHtml(school.city)}, Rajasthan</dd></div>
    </dl>`;
  }

  function formattedAddress() {
    return String(school.address || "")
      .replace(/^Sec\.\s*No\./i, "Sector No.")
      .replace(/(Hanumangarh Junction)\s+(\d{6}),\s*(Rajasthan)/i, "$1, $3 – $2");
  }

  function missionCopy() {
    return "Hanumangarh International School is a mission-driven community that aims to provide a world-class education and recognises that every student is unique. We believe powerful learning and teaching grow from mutual respect and create a warm, energetic school experience. We value the potential of both students and teachers. Our mission is to support students' overall development through well-planned academics and activities, including SPIC MACAY heritage programmes, horse riding, skating, dance, music, studio work, English-language learning and sports, in a secure campus environment.";
  }

  function homePage() {
    const carousel = Array.isArray(data.carousel) ? data.carousel : [];
    const photoA = carousel[0] ? carousel[0].image : "";
    const photoB = carousel[1] ? carousel[1].image : "";
    const aboutPhoto = carousel[2] ? carousel[2].image : photoA;
    const aboutText = aboutCopy().slice(0, 2).map((text) => `<p>${escapeHtml(text)}</p>`).join("");
    const mission = missionCopy();
    const announcements = Array.isArray(data.announcements) ? data.announcements : [];
    const newsContent = announcements.length
      ? announcements.slice(0, 3).map((item) => `<article class="notice-card"><div><h3>${escapeHtml(item.title || "School notice")}</h3><p>${escapeHtml(plainText(item.description || ""))}</p></div><span class="notice-mark" aria-hidden="true">•</span></article>`).join("")
      : `<div class="empty-state"><p>No current announcements were included in the supplied school website data. Please contact the school for the latest notices.</p></div>`;

    return `<main id="main-content">
      <section class="hero">
        <div class="container hero-inner">
          <div>
            <span class="eyebrow">Hanumangarh · Rajasthan</span>
            <h1>Education with a <span>difference.</span></h1>
            <p class="hero-copy">A school community focused on learning, character and helping every student grow. “HIS trust in education with a difference to make a difference.”</p>
            <div class="hero-actions">
              ${link("/about", "Discover our school", "button button-primary")}
              ${link("/online-admission", "Admission enquiry", "button button-light")}
            </div>
          </div>
          <div class="hero-visual" aria-label="School photographs">
            <div class="hero-photo-main">${image(photoA, "School community activity", "", "eager")}</div>
            <div class="hero-photo-small">${image(photoB || photoA, "Students at a school activity", "", "lazy")}</div>
            <div class="hero-photo-label">Learning · Activities · Community</div>
          </div>
        </div>
      </section>
      <div class="container">
        <div class="quick-facts" aria-label="School information">
          <div class="quick-fact"><strong>RBSE</strong><span>School affiliation</span></div>
          <div class="quick-fact"><strong>Hanumangarh</strong><span>Rajasthan, India</span></div>
          <div class="quick-fact"><strong>School Code</strong><span>${escapeHtml(school.school_code)}</span></div>
        </div>
      </div>
      <section class="section">
        <div class="container about-grid">
          <div class="about-image">${image(aboutPhoto, "A moment from school life", "", "lazy")}<div class="about-note">A place to learn, participate and grow.</div></div>
          <div>
            <div class="section-heading"><span class="eyebrow">Welcome to HIS</span><h2>About our school</h2></div>
            <div class="prose">${aboutText}</div>
            ${link("/about", "More about the school →", "text-link")}
          </div>
        </div>
      </section>
      <section class="section section-tint">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">School leadership</span><h2>Guided by a shared purpose</h2><p>Messages from the school leadership team.</p></div>
          <div class="leadership-grid">${personSummary(principal, "principal")}${personSummary(director, "director")}</div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="mission-panel">
            <div><span class="eyebrow">Our purpose</span><h2>Learning that helps every student flourish</h2><p>${escapeHtml(mission || "The school's mission statement is not available in the supplied information.")}</p>${link("/vision-mission", "Explore vision & mission →", "text-link")}</div>
            <div class="vision-missing"><span><strong>Vision</strong><br>The school vision statement was not provided in the source website data.</span></div>
          </div>
        </div>
      </section>
      <section class="section section-tint">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">A supportive environment</span><h2>Facilities for a fuller school experience</h2><p>Explore the facilities described by the school, from learning spaces to activities beyond the classroom.</p></div>
          <div class="facility-grid">${facilitiesPreview()}</div>
          <div style="margin-top:1.5rem">${link("/facilities", "See all school facilities →", "text-link")}</div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">Latest updates</span><h2>News & announcements</h2></div>
          <div class="event-grid">${newsContent}</div>
        </div>
      </section>
      <section class="section section-tint">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">Life at HIS</span><h2>Moments worth sharing</h2><p>A selection from the school's original gallery collection.</p></div>
          <div class="gallery-grid">${galleryPreview()}</div>
          <div style="margin-top:1.5rem">${link("/gallery", "Visit the full gallery →", "text-link")}</div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">School calendar</span><h2>Upcoming events</h2></div>
          <div class="events-note">The supplied calendar only contains entries from December 2025 and January 2026. No future event dates were provided. Please contact the school for the current academic calendar.</div>
          <div style="margin-top:1rem">${link("/calendar", "View calendar details →", "text-link")}</div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="admission-banner">
            <div>            <h2>Admissions open for 2026–27</h2><p>Contact the school to enquire about class availability and the admission process.</p></div>
            ${link("/online-admission", "Make an enquiry →", "button button-light")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">Learning & growth</span><h2>Academic excellence, built around each learner</h2><p>The school aims to help students achieve their academic and personal potential, while recognizing different learning styles. Contact the school for current curriculum and class information.</p></div>
          ${link("/curriculum", "Ask about the curriculum →", "text-link")}
        </div>
      </section>
      <section class="section section-tint">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">Visit or call</span><h2>We'd be glad to hear from you</h2></div>
          <div class="contact-layout">
            <div class="detail-panel">${contactDetails()}</div>
            <div class="detail-panel"><h3>School information</h3>${schoolFacts()}${link("/contact", "Contact & directions →", "text-link")}</div>
          </div>
        </div>
      </section>
    </main>`;
  }

  function aboutPage(path) {
    const prose = aboutCopy().map((text) => `<p>${escapeHtml(text)}</p>`).join("");
    const intro = "A co-educational school in Hanumangarh, committed to academic and personal growth.";
    const content = `<section class="detail-panel"><div class="prose">${prose}</div></section>
      <section class="detail-panel"><h2>School details</h2>${schoolFacts()}</section>
      <div style="margin-top:1.4rem">${link("/vision-mission", "Read our vision & mission →", "text-link")}</div>`;
    return pageFrame("About our school", intro, content, path);
  }

  function leadershipPage(person, type, path) {
    const title = type === "principal" ? "Principal's Desk" : "Director's Desk";
    const intro = type === "principal"
      ? "A message on learning, student growth and the partnership between home and school."
      : "A message about the school's purpose and its learning community.";
    if (!person) {
      return pageFrame(title, intro, unavailable("Message not available", "No leadership message was included in the supplied school website data."), path);
    }
    const message = cleanedPersonMessage(person, type).map((text) => `<p>${escapeHtml(text)}</p>`).join("");
    const content = `<article class="detail-panel leader-detail">
      ${image(person.image, `${person.name}, ${title}`, "", "eager")}
      <div><span class="eyebrow">${escapeHtml(title)}</span><h2>${escapeHtml(person.name)}</h2><div class="prose">${message}</div></div>
    </article>`;
    return pageFrame(title, intro, content, path);
  }

  function founderPage(path) {
    return pageFrame("Founder's Desk", "A message from the school's founder.", unavailable(
      "Founder information not published",
      "The supplied school website snapshot did not include a founder's name, photograph or message. This section is kept available without adding unverified information.",
      `<p style="margin-top:1rem">${link("/contact", "Contact the school →", "text-link")}</p>`
    ), path);
  }

  function visionPage(path) {
    const mission = missionCopy();
    const content = `<div class="info-grid">
      <article class="info-card"><span class="eyebrow">Mission</span><h3>Our mission</h3>${mission ? paragraphs(mission) : "<p>No mission statement was provided.</p>"}</article>
      <article class="info-card"><span class="eyebrow">Vision</span><h3>Our vision</h3><p>A separate vision statement was not present in the supplied school website data.</p></article>
    </div>`;
    return pageFrame("Vision & Mission", "The values and purpose guiding the school community.", content, path);
  }

  function achievementsPage(path) {
    return pageFrame("Achievements", "Celebrating the efforts and accomplishments of the school community.", unavailable(
      "No achievement records supplied",
      "The source website snapshot did not include verified achievement details. We have not added unverified awards, rankings or results."
    ), path);
  }

  function birthdaysPage(path) {
    return pageFrame("Birthdays", "A place to celebrate members of the school community.", unavailable(
      "No birthday listings available",
      "No birthday data was included in the supplied source. Student birthday information is not displayed without verified, approved content."
    ), path);
  }

  function calendarPage(path) {
    const entries = Array.isArray(data.calender) ? data.calender : [];
    if (!entries.length) {
      return pageFrame("Academic calendar", "Dates and events shared by the school.", unavailable("Calendar not published", "No academic calendar was included in the supplied school website data."), path);
    }
    const list = entries.map((item) => {
      const dateText = item.startDate || "";
      const date = dateText ? new Date(`${dateText}T12:00:00`) : null;
      const formatted = date && !Number.isNaN(date.getTime())
        ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(date)
        : "Date not specified";
      const titleMap = { "Annual Funcation": "Annual Function", "Bashant Panchmi": "Basant Panchami" };
      const title = titleMap[item.title] || item.title || "School event";
      const status = date && date < new Date() ? "Past entry in source calendar" : "Listed in source calendar";
      return `<article class="calendar-item"><span class="calendar-date">${escapeHtml(formatted)}</span><h3>${escapeHtml(title)}</h3><span class="calendar-status">${escapeHtml(status)}</span></article>`;
    }).join("");
    return pageFrame("Academic calendar", "The entries below are reproduced from the supplied school website snapshot.", `<div class="events-note" style="margin-bottom:1.2rem">All dates in this source calendar are from 2025–26 and have passed. Please contact the school for the current academic calendar.</div><div class="calendar-list">${list}</div>`, path);
  }

  function genericInformationPage(path, title, intro, heading, explanation, contactAction) {
    return pageFrame(title, intro, unavailable(heading, explanation, contactAction
      ? `<p style="margin-top:1rem">${link("/contact", "Contact the school →", "text-link")}</p>`
      : ""), path);
  }

  function admissionPage(path) {
    const intro = "Use this form to prepare an admission enquiry for the 2026–27 session.";
    const form = `<form class="admission-form" id="admission-form">
      <div class="form-field"><label for="student-name">Student's full name *</label><input id="student-name" name="studentName" autocomplete="name" required></div>
      <div class="form-field"><label for="class-requested">Class / grade requested *</label><input id="class-requested" name="classRequested" required aria-describedby="class-note"><small id="class-note">Enter the class you're enquiring about; availability must be confirmed with the school.</small></div>
      <div class="form-field"><label for="student-dob">Date of birth</label><input id="student-dob" name="dateOfBirth" type="date"></div>
      <div class="form-field"><label for="guardian-name">Parent / guardian full name *</label><input id="guardian-name" name="guardianName" autocomplete="name" required></div>
      <div class="form-field"><label for="relationship">Relationship to student</label><input id="relationship" name="relationship" autocomplete="off"></div>
      <div class="form-field"><label for="phone-number">Contact phone number *</label><input id="phone-number" name="phone" type="tel" inputmode="numeric" autocomplete="tel" pattern="[0-9]{8,15}" required><small>Enter 8–15 digits without spaces.</small></div>
      <div class="form-field"><label for="email-address">Email address</label><input id="email-address" name="email" type="email" autocomplete="email"></div>
      <div class="form-field form-field-full"><label for="home-address">Address</label><textarea id="home-address" name="address" autocomplete="street-address"></textarea></div>
      <div class="form-field form-field-full form-disclaimer">This is an enquiry form demonstration only. It does not send, store or submit your details. Please call or email the school to complete an application.</div>
      <div class="form-field form-field-full"><button class="button button-primary" type="submit">Check enquiry details</button><p class="form-status" id="form-status" aria-live="polite"></p></div>
    </form>`;
    return pageFrame("Online admission enquiry", intro, `<div class="section-heading"><h2>Student & family information</h2><p>All fields marked * are required to validate this enquiry locally.</p></div>${form}`, path);
  }

  function contactDetails() {
    const phone1 = safeContactUrl(`tel:+91${school.contact1 || ""}`);
    const phone2 = safeContactUrl(`tel:+91${school.contact2 || ""}`);
    const email = safeContactUrl(`mailto:${school.email || ""}`);
    const map = safeUrl(data.map_embed_link);
    return `<h3>Hanumangarh International School</h3>
      <ul class="contact-list">
        <li><span class="contact-icon" aria-hidden="true">⌖</span><div><strong>Address</strong><span>${escapeHtml(formattedAddress())}</span></div></li>
        ${phone1 ? `<li><span class="contact-icon" aria-hidden="true">☎</span><div><strong>Phone</strong><a href="${escapeHtml(phone1)}">${escapeHtml(school.contact1)}</a>${phone2 ? ` · <a href="${escapeHtml(phone2)}">${escapeHtml(school.contact2)}</a>` : ""}</div></li>` : ""}
        ${email ? `<li><span class="contact-icon" aria-hidden="true">@</span><div><strong>Email</strong><a href="${escapeHtml(email)}">${escapeHtml(school.email)}</a></div></li>` : ""}
        ${map ? `<li><span class="contact-icon" aria-hidden="true">↗</span><div><strong>Directions</strong><a href="${escapeHtml(map)}" target="_blank" rel="noopener noreferrer">Open the school's map link</a></div></li>` : ""}
      </ul>`;
  }

  function contactPage(path) {
    const content = `<div class="contact-layout">
      <section class="detail-panel">${contactDetails()}</section>
      <section class="detail-panel"><h2>School details</h2>${schoolFacts()}<p style="margin-top:1rem;color:var(--muted)">Please contact the school directly for current admission, fee, timetable and document information.</p></section>
    </div>`;
    return pageFrame("Contact us", "We welcome enquiries from families and members of the community.", content, path);
  }

  function documentsList() {
    const docs = Array.isArray(data.documents) ? data.documents : [];
    return docs.flatMap((doc) => (Array.isArray(doc.files) ? doc.files : []).map((file) => ({
      title: doc.name === "Fit India certificat" ? "Fit India Certificate" : doc.name || "School document",
      url: file.file
    }))).filter((item) => safeUrl(item.url));
  }

  function downloadsPage(path) {
    const docs = documentsList();
    const list = docs.map((doc) => `<article class="info-card">
      <span class="facility-icon" aria-hidden="true">↓</span><h3>${escapeHtml(doc.title)}</h3>
      <p>Original file provided in the school website data.</p>
      <a class="button button-outline" href="${escapeHtml(safeUrl(doc.url))}" target="_blank" rel="noopener noreferrer">Open / download</a>
    </article>`).join("");
    return pageFrame("Downloads", "Documents and resources shared by the school.", list
      ? `<div class="document-grid info-grid">${list}</div>`
      : unavailable("No downloads available", "No downloadable documents were included in the supplied website data."), path);
  }

  function fitIndiaPage(path) {
    const fitIndia = documentsList().find((doc) => /fit india/i.test(doc.title));
    if (!fitIndia) {
      return pageFrame("Fit India", "Information and documents relating to Fit India.", unavailable("Fit India document not available", "No Fit India file was found in the supplied school website data."), path);
    }
    return pageFrame("Fit India", "The certificate listed in the supplied school website data.", `<article class="info-card">
      <span class="eyebrow">School document</span><h3>${escapeHtml(fitIndia.title)}</h3>
      <p>The original file is available at the school media link.</p>
      <a class="button button-primary" href="${escapeHtml(safeUrl(fitIndia.url))}" target="_blank" rel="noopener noreferrer">Open Fit India certificate</a>
    </article>`, path);
  }

  function pageContent(path) {
    switch (path) {
      case "/":
        return homePage();
      case "/about":
        return aboutPage(path);
      case "/principal":
        return leadershipPage(principal, "principal", path);
      case "/director":
        return leadershipPage(director, "director", path);
      case "/founder":
        return founderPage(path);
      case "/vision-mission":
        return visionPage(path);
      case "/achievements":
        return achievementsPage(path);
      case "/birthdays":
        return birthdaysPage(path);
      case "/gallery":
        return galleryPage();
      case "/calendar":
        return calendarPage(path);
      case "/timetable":
        return genericInformationPage(path, "Class time table", "Class-wise schedules and timings.", "Time table not published", "No current time table was included in the supplied website data. Contact the school office for the latest schedule.", true);
      case "/curriculum":
        return genericInformationPage(path, "Curriculum", "Information about learning programmes and subjects.", "Curriculum information not available", "The source snapshot did not contain usable curriculum details. Please contact the school for current curriculum information.", true);
      case "/admission-rules":
        return genericInformationPage(path, "Admission rules", "Guidance for families considering admission.", "Admission rules not available", "The supplied source contained an incomplete admission-rules image reference, but no readable rules. Contact the school for the current admission process.", true);
      case "/fees-details":
        return genericInformationPage(path, "Fees details", "Please contact the school for accurate and current fee information.", "Fee schedule not published", "No fee details were provided in the supplied source. We do not display estimated or unverified fees.", true);
      case "/online-admission":
        return admissionPage(path);
      case "/eligibility-criteria":
        return genericInformationPage(path, "Eligibility criteria", "Admission eligibility depends on the class and current school policy.", "Eligibility criteria not published", "No eligibility criteria were included in the supplied website data. Please confirm requirements directly with the school.", true);
      case "/facilities":
        return pageFrame("School facilities", "Explore the facilities and programmes described in the school's original website content.", `<div class="facility-grid">${allFacilities()}</div>`, path);
      case "/tc":
        return genericInformationPage(path, "Transfer certificate", "For transfer certificate requests, please contact the school office.", "TC information not available", "The supplied source did not contain a transfer certificate request form or instructions. The school can confirm the required documents and process.", true);
      case "/contact":
        return contactPage(path);
      case "/downloads":
        return downloadsPage(path);
      case "/mandatory-disclosure":
        return genericInformationPage(path, "Mandatory public disclosure", "School disclosure information and supporting records.", "Disclosure documents not provided", "No mandatory public disclosure document or data was included in the supplied website snapshot. Contact the school for the current official disclosure.", true);
      case "/fit-india":
        return fitIndiaPage(path);
      default:
        return homePage();
    }
  }

  function render() {
    const path = currentPath();
    const route = routeByPath(path);
    document.title = `${route.title} | ${school.name}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", `${route.title} — ${school.name}, Hanumangarh, Rajasthan. Contact ${school.contact1} for current information.`);
    app.innerHTML = `${header(path)}${pageContent(path)}${footer()}`;
    const nav = document.getElementById("primary-navigation");
    const toggle = app.querySelector(".nav-toggle");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      });
    }
    app.querySelectorAll(".primary-nav a, .footer-links a").forEach((anchor) => {
      if (anchor.getAttribute("href") === `#${path}`) anchor.setAttribute("aria-current", "page");
    });
    app.querySelectorAll(".primary-nav a").forEach((anchor) => anchor.addEventListener("click", () => {
      nav.classList.remove("is-open");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      }
    }));
  }

  function showLightbox(index) {
    const dialog = app.querySelector("#lightbox");
    if (!dialog || !lightboxItems.length) return;
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[lightboxIndex];
    const imageElement = dialog.querySelector("#lightbox-image");
    imageElement.src = item.url;
    imageElement.alt = `${item.category} — school photograph ${lightboxIndex + 1}`;
    dialog.querySelector("#lightbox-caption").textContent = item.category;
    dialog.querySelector("#lightbox-position").textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
    if (!dialog.open) dialog.showModal();
  }

  app.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const filterButton = target.closest("[data-gallery-filter]");
    if (filterButton) {
      galleryFilter = filterButton.getAttribute("data-gallery-filter") || "All";
      render();
      return;
    }

    const photoButton = target.closest("[data-lightbox-index]");
    if (photoButton) {
      showLightbox(Number(photoButton.getAttribute("data-lightbox-index")));
      return;
    }

    const categoryButton = target.closest("[data-open-gallery]");
    if (categoryButton) {
      pendingGalleryFilter = categoryButton.getAttribute("data-open-gallery") || "All";
      window.location.hash = "#/gallery";
      return;
    }

    if (target.closest("[data-lightbox-close]")) {
      app.querySelector("#lightbox")?.close();
      return;
    }
    if (target.closest("[data-lightbox-prev]")) {
      showLightbox(lightboxIndex - 1);
      return;
    }
    if (target.closest("[data-lightbox-next]")) showLightbox(lightboxIndex + 1);
  });

  app.addEventListener("submit", (event) => {
    if (!(event.target instanceof HTMLFormElement) || event.target.id !== "admission-form") return;
    event.preventDefault();
    const form = event.target;
    if (!form.reportValidity()) return;
    const status = form.querySelector("#form-status");
    status.textContent = "Your details passed browser validation, but nothing has been sent or saved. Please contact the school to complete your enquiry.";
  });

  app.addEventListener("error", (event) => {
    const target = event.target;
    if (target instanceof HTMLImageElement) {
      target.classList.add("is-broken");
      target.removeAttribute("src");
    }
  }, true);

  document.addEventListener("keydown", (event) => {
    const dialog = app.querySelector("#lightbox");
    if (!dialog || !dialog.open) return;
    if (event.key === "ArrowRight") showLightbox(lightboxIndex + 1);
    if (event.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
  });

  window.addEventListener("hashchange", () => {
    galleryFilter = currentPath() === "/gallery" && pendingGalleryFilter
      ? pendingGalleryFilter
      : "All";
    pendingGalleryFilter = null;
    render();
    window.scrollTo(0, 0);
  });

  render();
})();
