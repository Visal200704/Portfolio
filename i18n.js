// Language switcher (English / Khmer). Text is translated by matching each text node.
(function () {
  const KM = {
    // nav
    "About": "អំពីខ្ញុំ", "Skills": "ជំនាញ", "Process": "ដំណើរការ", "Education": "ការអប់រំ", "Contact": "ទំនាក់ទំនង",
    // hero
    "Available for IT Support roles": "ត្រៀមខ្លួនសម្រាប់តួនាទី IT Support",
    "Hi, I'm": "សួស្តី ខ្ញុំគឺ",
    "I'm an": "ខ្ញុំជា",
    "Fourth-year Computer Science student at RUPP and IT Support graduate. I fix hardware, tame networks and make technology easy for people to use.":
      "និស្សិតឆ្នាំទី៤ ជំនាញ Computer Science នៅ RUPP និងបានបញ្ចប់កម្មវិធី IT Support។ ខ្ញុំជួសជុល Hardware គ្រប់គ្រង Network និងធ្វើឲ្យបច្ចេកវិទ្យាងាយស្រួលប្រើសម្រាប់មនុស្សគ្រប់គ្នា។",
    "Let's talk": "ទាក់ទងខ្ញុំ", "View CV": "មើល CV",
    "Phnom Penh, Cambodia": "ភ្នំពេញ កម្ពុជា", "RUPP · Year 4": "RUPP · ឆ្នាំទី៤",
    "Hardware": "ផ្នែករឹង", "Networking": "បណ្តាញ", "Security": "សុវត្ថិភាព",
    // about
    "About me": "អំពីខ្ញុំ",
    "Turning technical problems into": "ប្តូរបញ្ហាបច្ចេកទេសទៅជា",
    "simple solutions": "ដំណោះស្រាយដ៏សាមញ្ញ",
    "Who I am": "ខ្ញុំជានរណា",
    "I'm a motivated fourth-year Computer Science student at the Royal University of Phnom Penh and a graduate of the IT Support program at ICT School. I have solid knowledge of computer hardware, operating systems and networking fundamentals.":
      "ខ្ញុំជានិស្សិតឆ្នាំទី៤ ជំនាញ Computer Science នៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ ដែលមានការជំរុញចិត្តខ្ពស់ ហើយបានបញ្ចប់កម្មវិធី IT Support នៅ ICT School។ ខ្ញុំមានចំណេះដឹងរឹងមាំអំពី Hardware កុំព្យូទ័រ ប្រព័ន្ធប្រតិបត្តិការ និងមូលដ្ឋានគ្រឹះនៃ Network។",
    "I'm just starting my career, and I'm eager to apply what I've learned in a real workplace, learn from senior colleagues and contribute from day one.":
      "ខ្ញុំទើបចាប់ផ្តើមអាជីពរបស់ខ្ញុំ ហើយមានបំណងអនុវត្តអ្វីដែលបានរៀនក្នុងកន្លែងធ្វើការពិតប្រាកដ រៀនសូត្រពីសហសេវិកជាន់ខ្ពស់ និងចូលរួមចំណែកតាំងពីថ្ងៃដំបូង។",
    "th": "", "Year at university": "ឆ្នាំនៅសកលវិទ្យាល័យ", "Languages spoken": "ភាសាដែលនិយាយ",
    "Bachelor of Computer Science": "បរិញ្ញាបត្រ Computer Science",
    "Phnom Penh · Expected 2027": "ភ្នំពេញ · រំពឹងបញ្ចប់ ២០២៧",
    "IT Support Program": "កម្មវិធី IT Support", "Graduated": "បានបញ្ចប់",
    "Birthday": "ថ្ងៃកំណើត", "04 June 2007": "០៤ មិថុនា ២០០៧", "Nationality": "សញ្ជាតិ", "Cambodian": "ខ្មែរ",
    "Languages": "ភាសា", "Khmer · English": "ខ្មែរ · អង់គ្លេស", "Status": "ស្ថានភាព", "Single": "នៅលីវ",
    // skills
    "What I bring to your": "អ្វីដែលខ្ញុំអាចផ្តល់ជូនក្រុម", "IT team": "IT របស់អ្នក",
    "Hardware & Devices": "Hardware និងឧបករណ៍",
    "Assemble, upgrade and repair desktops and laptops; diagnose faulty components and peripherals.":
      "ដំឡើង ដំឡើងកម្រិត និងជួសជុលកុំព្យូទ័រ Desktop និង Laptop វិភាគរកគ្រឿងបន្លាស់ និងឧបករណ៍ភ្ជាប់ដែលខូច។",
    "Operating Systems": "ប្រព័ន្ធប្រតិបត្តិការ",
    "Install, configure and maintain Windows; manage drivers, updates, user accounts and backups.":
      "ដំឡើង កំណត់រចនាសម្ព័ន្ធ និងថែទាំ Windows គ្រប់គ្រង Driver ការអាប់ដេត គណនីអ្នកប្រើ និងការបម្រុងទុកទិន្នន័យ។",
    "Set up and troubleshoot LAN / Wi-Fi, IP addressing, routers and switches at a basic level.":
      "រៀបចំ និងដោះស្រាយបញ្ហា LAN / Wi-Fi, IP Address, Router និង Switch នៅកម្រិតមូលដ្ឋាន។",
    "Software & Security": "កម្មវិធី និងសុវត្ថិភាព",
    "Install applications, remove malware, configure antivirus and apply basic security practices.":
      "ដំឡើងកម្មវិធី លុប Malware កំណត់ Antivirus និងអនុវត្តវិធានសុវត្ថិភាពមូលដ្ឋាន។",
    "User Support": "ជំនួយអ្នកប្រើប្រាស់",
    "Patient, clear help for non-technical users, in person or remotely, with accurate issue records.":
      "ជួយអ្នកប្រើដែលមិនមែនជាអ្នកបច្ចេកទេសដោយអត់ធ្មត់ និងច្បាស់លាស់ ទាំងផ្ទាល់ ឬពីចម្ងាយ ព្រមទាំងកត់ត្រាបញ្ហាឲ្យបានត្រឹមត្រូវ។",
    "Office Tools": "ឧបករណ៍ការិយាល័យ",
    "Comfortable with Microsoft Office and Google Docs for documentation and daily work.":
      "ប្រើ Microsoft Office និង Google Docs បានស្ទាត់ សម្រាប់ឯកសារ និងការងារប្រចាំថ្ងៃ។",
    "Soft skills": "ជំនាញទន់", "Problem solving": "ដោះស្រាយបញ្ហា", "Clear communication": "ទំនាក់ទំនងច្បាស់លាស់",
    "Patience with users": "អត់ធ្មត់ជាមួយអ្នកប្រើ", "Teamwork": "ការងារជាក្រុម", "Fast learner": "រៀនលឿន",
    // mindset
    "Mindset": "ផ្នត់គំនិត", "Calm under pressure,": "ស្ងប់ស្ងាត់ក្រោមសម្ពាធ", "methodical": "មានវិធីសាស្ត្រ", "by habit": "ជាទម្លាប់",
    "Every ticket gets the same careful treatment: understand, diagnose, fix, verify and document.":
      "រាល់ Ticket ទទួលបានការយកចិត្តទុកដាក់ដូចគ្នា៖ យល់ វិភាគ ជួសជុល ផ្ទៀងផ្ទាត់ និងកត់ត្រា។",
    // process
    "How I help": "របៀបដែលខ្ញុំជួយ", "A simple": "", "support process": "ដំណើរការជំនួយដ៏សាមញ្ញ",
    "Listen": "ស្តាប់", "Understand the problem and how it affects the user.": "យល់ពីបញ្ហា និងរបៀបដែលវាប៉ះពាល់ដល់អ្នកប្រើ។",
    "Diagnose": "វិភាគ", "Find the root cause with a structured, step-by-step approach.": "រកមូលហេតុដើមដោយវិធីសាស្ត្រមានរបៀបរៀបរយ ជាជំហានៗ។",
    "Fix": "ជួសជុល", "Apply the solution safely and verify that everything works.": "អនុវត្តដំណោះស្រាយដោយសុវត្ថិភាព ហើយផ្ទៀងផ្ទាត់ថាអ្វីៗដំណើរការ។",
    "Document": "កត់ត្រា", "Record the issue and the fix so it's faster to solve next time.": "កត់ត្រាបញ្ហា និងដំណោះស្រាយ ដើម្បីដោះស្រាយបានលឿនជាងមុនលើកក្រោយ។",
    // education
    "Learning": "", "path": "ផ្លូវសិក្សា",
    "Year 4 · Expected 2027": "ឆ្នាំទី៤ · រំពឹងបញ្ចប់ ២០២៧",
    "Royal University of Phnom Penh (RUPP)": "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)",
    "Programming fundamentals, data structures, databases, operating systems and computer networks.":
      "មូលដ្ឋានគ្រឹះនៃការសរសេរកម្មវិធី រចនាសម្ព័ន្ធទិន្នន័យ មូលដ្ឋានទិន្នន័យ ប្រព័ន្ធប្រតិបត្តិការ និងបណ្តាញកុំព្យូទ័រ។",
    "Hands-on training in PC hardware, OS installation, networking and user troubleshooting.":
      "ការបណ្តុះបណ្តាលអនុវត្តជាក់ស្តែងលើ Hardware កុំព្យូទ័រ ការដំឡើង OS បណ្តាញ និងការដោះស្រាយបញ្ហាអ្នកប្រើ។",
    "Career goals": "គោលដៅអាជីព", "Where I'm heading": "ទិសដៅរបស់ខ្ញុំ",
    "Provide fast, reliable first-line technical support to staff and customers.":
      "ផ្តល់ជំនួយបច្ចេកទេសជួរមុខដែលរហ័ស និងអាចទុកចិត្តបានដល់បុគ្គលិក និងអតិថិជន។",
    "Gain professional experience and certifications such as CompTIA A+ and CCNA.":
      "ទទួលបានបទពិសោធន៍វិជ្ជាជីវៈ និងវិញ្ញាបនបត្រដូចជា CompTIA A+ និង CCNA។",
    // contact
    "Let's work together": "ចូរយើងធ្វើការជាមួយគ្នា",
    "Looking for an IT Support teammate who learns fast and cares about users? I'd love to hear from you.":
      "កំពុងស្វែងរកមិត្តរួមការងារ IT Support ដែលរៀនលឿន និងយកចិត្តទុកដាក់ចំពោះអ្នកប្រើឬ? ខ្ញុំរីករាយនឹងទទួលដំណឹងពីអ្នក។",
    "Email": "អ៊ីមែល", "Phone": "ទូរស័ព្ទ", "Download my CV": "ទាញយក CV របស់ខ្ញុំ",
    "KHI VISAL · Phnom Penh, Cambodia": "KHI VISAL · ភ្នំពេញ កម្ពុជា", "Back to top ↑": "ត្រឡប់ទៅលើ ↑",
  };

  const WORDS = {
    en: ["IT Support", "Hardware Troubleshooter", "Networking Enthusiast", "Fast Learner"],
    km: ["អ្នកជំនាញ IT Support", "អ្នកដោះស្រាយបញ្ហា Hardware", "អ្នកស្រលាញ់ Network", "អ្នករៀនលឿន"],
  };
  const MSG = {
    en: { copied: "Copied: ", manual: "Press Ctrl+C to copy: ", title: "KHI VISAL | IT Support Portfolio" },
    km: { copied: "បានចម្លង៖ ", manual: "សូមចុច Ctrl+C ដើម្បីចម្លង៖ ", title: "KHI VISAL | Portfolio IT Support" },
  };

  const norm = (s) => s.replace(/\s+/g, " ").trim();
  const originals = new WeakMap();
  const listeners = [];
  const nodes = [];

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = n.parentElement;
      if (!p || p.closest("script, style, svg, [data-no-i18n], .terminal, .marquee, #year, [data-count]")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  while (walker.nextNode()) nodes.push(walker.currentNode);

  const I18N = {
    lang: "en",
    words: () => WORDS[I18N.lang],
    msg: (k) => MSG[I18N.lang][k],
    onChange: (fn) => listeners.push(fn),
    set(lang) {
      I18N.lang = lang;
      nodes.forEach((n) => {
        if (!originals.has(n)) originals.set(n, n.nodeValue);
        const orig = originals.get(n);
        const key = norm(orig);
        if (lang === "km" && Object.prototype.hasOwnProperty.call(KM, key)) {
          const lead = orig.match(/^\s*/)[0], trail = orig.match(/\s*$/)[0];
          n.nodeValue = lead + KM[key] + trail;
        } else {
          n.nodeValue = orig;
        }
      });
      document.documentElement.lang = lang === "km" ? "km" : "en";
      document.title = MSG[lang].title;
      document.querySelectorAll("#langMenu [data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
      const code = document.getElementById("langCode");
      if (code) code.textContent = lang === "km" ? "KH" : "EN";
      try { localStorage.setItem("lang", lang); } catch (e) {}
      listeners.forEach((fn) => fn(lang));
    },
  };
  window.I18N = I18N;

  const q = new URLSearchParams(location.search).get("lang");
  let start = q || (() => { try { return localStorage.getItem("lang"); } catch (e) { return null; } })() || "en";
  if (start !== "km") start = "en";

  const wrap = document.getElementById("langWrap");
  const toggle = document.getElementById("langToggle");
  const setOpen = (o) => { wrap.classList.toggle("open", o); toggle.setAttribute("aria-expanded", o); };
  toggle.addEventListener("click", (e) => { e.stopPropagation(); setOpen(!wrap.classList.contains("open")); });
  document.querySelectorAll("#langMenu [data-lang]").forEach((b) =>
    b.addEventListener("click", () => { I18N.set(b.dataset.lang); setOpen(false); })
  );
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  I18N.start = start;
})();
