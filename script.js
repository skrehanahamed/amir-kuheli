(() => {
  const c = window.INVITE;
  const $ = (id) => document.getElementById(id);
  const all = (sel) => document.querySelectorAll(sel);
  const guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 60);

  // ---------- Language ----------
  const BN = {
    open: "আমন্ত্রণপত্র খুলুন", note: "গানের সঙ্গে খুলবে",
    navCouple: "হবু বর-কনে", navEvent: "অনুষ্ঠান", navVenue: "স্থান", navRsvp: "উপস্থিতি",
    invited: "আপনাকে সাদর আমন্ত্রণ", ceremony: "শুভ বাগদান অনুষ্ঠান", of: "",
    lead: "দুই পরিবারের দোয়া ও ভালোবাসায়, আমাদের এই আনন্দের দিনে আপনাকে পাশে চাই।",
    and: "ও", engagement: "বাগদান", insha: "ইনশাআল্লাহ",
    meet: "আমাদের", couple: "বর ও কনে", brideTo: "হবু কনে", groomTo: "হবু বর",
    ayah: "আর তাঁর নিদর্শনাবলির মধ্যে রয়েছে, তিনি তোমাদের মধ্য থেকেই তোমাদের জন্য জীবনসঙ্গী সৃষ্টি করেছেন, যেন তোমরা তাদের কাছে শান্তি পাও; আর তিনি তোমাদের মধ্যে ভালোবাসা ও দয়া সৃষ্টি করেছেন।",
    surah: "সূরা আর-রূম ৩০:২১",
    famTitle: "দুই পরিবারের দোয়ায়",
    famBody: "আল্লাহর রহমতে আমাদের দুই পরিবার এক হতে চলেছে। আপনাদের উপস্থিতি ও দোয়া আমাদের আনন্দকে পূর্ণ করবে।",
    countTitle: "বাগদানের আর বাকি", days: "দিন", hours: "ঘণ্টা", minutes: "মিনিট", seconds: "সেকেন্ড",
    tbaLong: "তারিখ শীঘ্রই জানানো হবে, ইনশাআল্লাহ।",
    eventTitle: "অনুষ্ঠানের বিবরণ", saveDate: "তারিখটি মনে রাখুন", date: "তারিখ", time: "সময়", venue: "স্থান",
    calendar: "ক্যালেন্ডারে যোগ করুন", openMap: "গুগল ম্যাপে দেখুন",
    rsvpTitle: "উপস্থিতি জানান", rsvpBody: "আপনি আসছেন কি না, দয়া করে আমাদের জানান।",
    yourName: "আপনার নাম", phone: "ফোন নম্বর (ঐচ্ছিক)", guests: "কতজন আসবেন",
    confirm: "হোয়াটসঅ্যাপে নিশ্চিত করুন", rsvpSoon: "শীঘ্রই চালু হবে, ইনশাআল্লাহ।", contact: "যেকোনো প্রয়োজনে ফোন করুন:",
    duaTitle: "হবু দম্পতির জন্য দোয়া",
    dua: "আল্লাহ তোমাদের বরকত দান করুন, তোমাদের ওপর বরকত বর্ষণ করুন এবং কল্যাণের সঙ্গে তোমাদের একত্রিত রাখুন।",
    share: "আমন্ত্রণটি শেয়ার করুন"
  };
  const EN = {};
  all("[data-i]").forEach((el) => { EN[el.dataset.i] = el.textContent; });
  let lang = "en";
  const L = (en, bn) => (lang === "bn" ? bn || en : en);
  const digits = (n) => (lang === "bn" ? String(n).replace(/\d/g, (x) => "০১২৩৪৫৬৭৮৯"[x]) : String(n));
  const whole = (names) => names.split(" & ").map((n) => n.replace(/ /g, "\u00a0")).join(" & "); // keep each name on one line
  const put = (id, text) => { $(id).textContent = text || ""; $(id).hidden = !text; };

  const start = c.date ? new Date(`${c.date}T${c.time || "00:00"}:00+05:30`) : null;
  const dated = start && !isNaN(start);
  const pad = (n) => String(n).padStart(2, "0");
  const partOfDay = (h) => (h < 4 ? "রাত" : h < 12 ? "সকাল" : h < 16 ? "দুপুর" : h < 18 ? "বিকেল" : h < 20 ? "সন্ধ্যা" : "রাত");
  const fmtClock = (h, m) => {
    const clock = `${h % 12 || 12}:${pad(m)}`;
    return L(`${clock} ${h < 12 ? "AM" : "PM"}`, `${partOfDay(h)} ${digits(clock)}`);
  };
  const dateText = () => dated
    ? start.toLocaleDateString(L("en-IN", "bn-IN-u-nu-beng"), { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : L("To be announced", "শীঘ্রই জানানো হবে");
  const compactDateText = () => {
    if (!dated) return L("Date to be announced", "তারিখ শীঘ্রই জানানো হবে");
    const d = start.toLocaleDateString(L("en-IN", "bn-IN-u-nu-beng"), { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" });
    if (!c.time) return d;
    const [hh, mm] = c.time.split(":").map(Number);
    return `${d} · ${fmtClock(hh, mm)}`;
  };
  const timeText = () => {
    if (!dated || !c.time) return L("To be announced", "শীঘ্রই জানানো হবে");
    const [hh, mm] = c.time.split(":").map(Number);
    if (c.durationHours) {
      const endH = (hh + Number(c.durationHours)) % 24;
      return `${fmtClock(hh, mm)} – ${fmtClock(endH, mm)}`;
    }
    return L(`${fmtClock(hh, mm)} onwards`, `${fmtClock(hh, mm)} থেকে`);
  };
  const timeRangeText = () => {
    if (!dated || !c.time || !c.durationHours) return "";
    return L("IST · In shaa Allah", "ভারতীয় সময় অনুযায়ী");
  };

  const tick = () => {
    const left = dated ? Math.max(0, Math.floor((start - Date.now()) / 1000)) : null;
    const set = (id, n) => { $(id).textContent = left === null ? "–" : digits(pad(n)); };
    set("d", Math.floor(left / 86400));
    set("h", Math.floor(left / 3600) % 24);
    set("m", Math.floor(left / 60) % 60);
    set("s", left % 60);
  };

  // The month of the engagement, with the day marked
  const calendar = () => {
    if (!dated) { $("calendar").hidden = true; return; }
    const [y, m, day] = c.date.split("-").map(Number);
    const loc = L("en-IN", "bn-IN-u-nu-beng"), utc = (d) => new Date(Date.UTC(y, m - 1, d));
    const cell = (text, cls) => { const el = document.createElement("span"); el.textContent = text; if (cls) el.className = cls; return el; };
    const title = document.createElement("p");
    title.textContent = utc(1).toLocaleDateString(loc, { timeZone: "UTC", month: "long", year: "numeric" });
    const grid = document.createElement("div");
    const first = utc(1).getUTCDay(), total = new Date(Date.UTC(y, m, 0)).getUTCDate();
    for (let i = 0; i < 7; i++) grid.append(cell(utc(1 - first + i).toLocaleDateString(loc, { timeZone: "UTC", weekday: "narrow" }), "wd"));
    for (let i = 0; i < first; i++) grid.append(cell(""));
    for (let d = 1; d <= total; d++) grid.append(cell(digits(d), d === day ? "the-day" : ""));
    $("calendar").replaceChildren(title, grid);
  };

  const render = () => {
    document.documentElement.lang = lang;
    all("[data-i]").forEach((el) => { el.textContent = lang === "bn" ? BN[el.dataset.i] : EN[el.dataset.i]; });
    all("[data-t]").forEach((el) => { el.textContent = L(c[el.dataset.t], c[`${el.dataset.t}Bn`]); });
    all("[data-date]").forEach((el) => { el.textContent = dateText(); });
    all("[data-compact]").forEach((el) => { el.textContent = compactDateText(); });
    all("[data-time]").forEach((el) => { el.textContent = timeText(); });
    all("[data-timerange]").forEach((el) => { el.textContent = timeRangeText(); });
    all("[data-place]").forEach((el) => { el.textContent = L(c.venueAddress, c.venueAddressBn); });
    all("[data-house]").forEach((el) => { el.textContent = L(c.venueName, c.venueNameBn); });
    all("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    all("select option").forEach((o) => { o.textContent = digits(o.value); });
    put("guest", guest && L(`For ${guest}`, `${guest}-এর জন্য`));
    put("groomParents", c.groomParents && L(`One and only son of ${whole(c.groomParents)}`, `${c.groomParentsBn || c.groomParents}-এর একমাত্র পুত্র`));
    put("brideParents", c.brideParents && L(`Daughter of ${whole(c.brideParents)}`, `পিতা-মাতা: ${c.brideParentsBn || c.brideParents}`));
    put("venueName", L(c.venueName, c.venueNameBn));
    calendar();
    tick();
    paint();
  };
  const speak = (l) => {
    lang = l === "bn" ? "bn" : "en";
    try { localStorage.setItem("lang", lang); } catch {}
    render();
  };
  all("[data-lang]").forEach((b) => { b.onclick = () => speak(b.dataset.lang); });

  all("select option").forEach((o) => { o.value = o.textContent; });
  $("mono").textContent = [c.groom, c.bride].map((n) => n.replace(/^Sk\.?\s+/i, "")[0]).join(" & ");
  document.title = `${c.groom} & ${c.bride}: Engagement Invitation`;
  $("mapLink").href = c.mapLink;
  $("map").src = `https://maps.google.com/maps?q=${encodeURIComponent(c.mapPin)}&z=16&output=embed`;
  $("soon").hidden = dated;
  if (dated) setInterval(tick, 1000);

  // ---------- Scroll progress ----------
  const progress = $("progress");
  if (progress) {
    const updateProgress = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0})`;
    };
    addEventListener("scroll", updateProgress, { passive: true });
    addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  }

  // ---------- Menu ----------
  const burger = $("burger");
  const menu = (on) => { burger.setAttribute("aria-expanded", on); $("menu").classList.toggle("show", on); };
  burger.onclick = () => menu(burger.getAttribute("aria-expanded") !== "true");
  $("menu").onclick = () => menu(false);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });

  // ---------- RSVP: opens WhatsApp with the reply already written ----------
  const number = c.whatsapp.replace(/\D/g, "");
  $("confirm").disabled = !number;
  $("rsvpSoon").hidden = !!number;
  if (c.phone) {
    $("contact").hidden = false;
    $("contactLink").textContent = c.phone;
    $("contactLink").href = `tel:${c.phone.replace(/[^\d+]/g, "")}`;
  }
  $("form").onsubmit = (e) => {
    e.preventDefault();
    if (!number) return;
    const f = new FormData(e.target), name = f.get("name").trim(), phone = f.get("phone").trim();
    const msg = L(
      `Assalamu alaikum! I will attend the engagement of ${c.groom} & ${c.bride}, in shaa Allah.\nName: ${name}\nGuests: ${f.get("guests")}${phone ? `\nPhone: ${phone}` : ""}`,
      `আসসালামু আলাইকুম! ${c.groomBn} ও ${c.brideBn}-এর বাগদান অনুষ্ঠানে আমি আসব, ইনশাআল্লাহ।\nনাম: ${name}\nঅতিথি: ${digits(f.get("guests"))}${phone ? `\nফোন: ${phone}` : ""}`);
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  // ---------- Calendar file ----------
  if (dated) {
    $("ics").hidden = false;
    $("ics").onclick = () => {
      const f = (d) => d.toISOString().replace(/[-:]|\.\d+/g, "");
      const esc = (s) => s.replace(/([\\,;])/g, "\\$1");
      const file = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Engagement Invitation//EN", "BEGIN:VEVENT",
        `UID:${f(start)}@engagement`, `DTSTAMP:${f(new Date())}`, ...(c.time
          ? [`DTSTART:${f(start)}`, `DTEND:${f(new Date(+start + c.durationHours * 36e5))}`]
          : [`DTSTART;VALUE=DATE:${c.date.replace(/-/g, "")}`]),
        `SUMMARY:${esc(`Engagement of ${c.groom} & ${c.bride}`)}`,
        `LOCATION:${esc([c.venueName, c.venueAddress].filter(Boolean).join(", "))}`,
        `URL:${c.mapLink}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([file], { type: "text/calendar" }));
      a.download = "engagement.ics";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    };
  }

  // Music, through YouTube's own small player at the foot of the page
  const sound = $("sound");
  const musicStart = Math.floor(Number(c.musicStart) || 0);
  let player, ready = false, wanted = false, playing = false;
  const paint = () => {
    sound.setAttribute("aria-pressed", playing);
    sound.querySelector("span").textContent = playing ? L("Pause music", "গান থামান") : L("Play music", "গান চালান");
  };
  if (c.youtubeId) {
    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player("yt", {
        width: "100%", height: "100%", videoId: c.youtubeId,
        host: "https://www.youtube-nocookie.com",
        playerVars: { playsinline: 1, rel: 0, start: musicStart, origin: location.origin },
        events: {
          onReady: () => {
            ready = true;
            if (wanted) {
              player.unMute();
              player.playVideo();
            }
          },
          onStateChange: (e) => {
            if (e.data === 0 && wanted) { // ended: repeat from the same place
              player.seekTo(musicStart, true);
              player.playVideo();
              return;
            }
            playing = e.data === 1 || e.data === 3;
            paint();
          },
          // The video was removed or can't be embedded: don't leave a dead button behind
          onError: () => {
            wanted = playing = false;
            c.youtubeId = "";
            sound.hidden = true;
            all(".player, #songCredit, .gate-note").forEach((el) => { el.hidden = true; });
          }
        }
      });
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.append(s);
  } else {
    document.querySelectorAll(".player, #songCredit, .gate-note").forEach((el) => { el.hidden = true; });
  }
  sound.onclick = () => {
    wanted = ready ? !playing : !wanted;
    if (!ready) return;
    if (playing) {
      player.pauseVideo();
    } else {
      player.unMute();
      player.playVideo();
    }
  };

  // Blossoms: a burst when the doors open, then a gentle fall
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const petal = (burst) => {
    if (document.hidden) return;
    const p = document.createElement("img");
    const rnd = (a, b) => a + Math.random() * (b - a);
    p.src = "assets/blossom.webp";
    p.alt = "";
    p.style.width = `${burst ? rnd(14, 32) : rnd(10, 18)}px`;
    $("petals").append(p);
    const w = innerWidth, h = innerHeight;
    const x = burst ? w / 2 : rnd(0, w), y = burst ? h / 2 : -40;
    const x2 = burst ? rnd(-.1, 1.1) * w : x + rnd(-140, 140);
    const frames = burst
      ? [{ transform: `translate(${x}px,${y}px) scale(0)`, opacity: 1 },
         { transform: `translate(${(x + x2) / 2}px,${rnd(0, .45) * h}px) rotate(${rnd(90, 300)}deg)`, opacity: 1, offset: .3 },
         { transform: `translate(${x2}px,${h + 40}px) rotate(${rnd(400, 800)}deg)`, opacity: .9 }]
      : [{ transform: `translate(${x}px,${y}px)`, opacity: .9 },
         { transform: `translate(${x2}px,${h * .5}px) rotate(${rnd(90, 220)}deg)`, opacity: .9 },
         { transform: `translate(${x}px,${h + 40}px) rotate(${rnd(250, 420)}deg)`, opacity: .5 }];
    p.animate(frames, { duration: burst ? rnd(1500, 2800) : rnd(5000, 8000), easing: burst ? "ease-out" : "linear" }).onfinish = () => p.remove();
  };

  // Sections come alive as they scroll into view
  if (!calm && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anim");
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .12 });
    document.querySelectorAll("section:not(.hero)").forEach((el) => io.observe(el));
  }

  // Opening the doors
  const gate = $("gate"), main = $("main");
  document.body.classList.add("closed");
  main.inert = true;
  $("open").onclick = () => {
    if (gate.classList.contains("open")) return;
    wanted = true;
    if (ready) {
      player.unMute();
      player.playVideo();
    }
    if (!calm) {
      for (let i = 0; i < 26; i++) setTimeout(petal, 150 + i * 14, true);
      setInterval(petal, 3600);
    }
    document.body.classList.add("opened");
    gate.classList.add("open");
    document.body.classList.remove("closed");
    main.inert = false;
    sound.hidden = !c.youtubeId;
    $("title").focus({ preventScroll: true });
    setTimeout(() => { gate.hidden = true; }, 1700);
  };

  // Share without the guest's name in the link
  $("share").onclick = async () => {
    const url = location.origin + location.pathname;
    const data = { title: document.title, text: `You are invited to the engagement of ${c.groom} & ${c.bride}.`, url };
    try {
      if (navigator.share) return await navigator.share(data);
      await navigator.clipboard.writeText(url);
      $("share").textContent = L("Link copied", "লিংক কপি হয়েছে");
    } catch (e) {
      if (e.name !== "AbortError") $("share").textContent = "Copy the link from the address bar";
    }
  };

  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  speak(new URLSearchParams(location.search).get("lang") || saved);
})();
