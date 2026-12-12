// Lekki własny JS: menu, nagłówek, slider, pojawianie się, liczniki, filtr, akordeon, formularz.

const ograniczRuch = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Nagłówek: cień po przewinięciu ---------- */
const naglowek = document.querySelector<HTMLElement>('[data-naglowek]');
if (naglowek) {
  const ustaw = () => naglowek.classList.toggle('is-przewiniety', window.scrollY > 40);
  ustaw();
  window.addEventListener('scroll', ustaw, { passive: true });
}

/* ---------- Menu mobilne ---------- */
const panel = document.querySelector<HTMLElement>('[data-panel]');
const otworz = document.querySelector<HTMLButtonElement>('[data-menu-otworz]');
if (panel && otworz) {
  const wnetrze = panel.querySelector<HTMLElement>('.panel__wnetrze')!;
  const fokusowalne = () =>
    Array.from(wnetrze.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));

  const otworzMenu = () => {
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('is-otwarty'));
    otworz.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    fokusowalne()[0]?.focus();
  };
  const zamknijMenu = (przywrocFokus = true) => {
    panel.classList.remove('is-otwarty');
    otworz.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    const czas = ograniczRuch ? 0 : 350;
    window.setTimeout(() => (panel.hidden = true), czas);
    if (przywrocFokus) otworz.focus();
  };

  otworz.addEventListener('click', otworzMenu);
  panel.querySelectorAll('[data-menu-zamknij]').forEach((el) => el.addEventListener('click', () => zamknijMenu()));
  panel.querySelectorAll('[data-menu-link]').forEach((el) => el.addEventListener('click', () => zamknijMenu(false)));
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') zamknijMenu();
    if (e.key === 'Tab') {
      const el = fokusowalne();
      const pierwszy = el[0];
      const ostatni = el[el.length - 1];
      if (e.shiftKey && document.activeElement === pierwszy) {
        e.preventDefault();
        ostatni.focus();
      } else if (!e.shiftKey && document.activeElement === ostatni) {
        e.preventDefault();
        pierwszy.focus();
      }
    }
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (m) => {
    if (m.matches && !panel.hidden) zamknijMenu(false);
  });
}

/* ---------- Slider w hero ---------- */
const slider = document.querySelector<HTMLElement>('[data-slider]');
if (slider && slider.closest('section')?.querySelector('[data-pauza]')) {
  const sekcja = slider.closest('section')!;
  const slajdy = Array.from(slider.querySelectorAll<HTMLElement>('[data-slajd]'));
  const kropki = Array.from(sekcja.querySelectorAll<HTMLButtonElement>('[data-kropka]'));
  const pauzaBtn = sekcja.querySelector<HTMLButtonElement>('[data-pauza]')!;
  const podpisNazwa = sekcja.querySelector<HTMLElement>('.hero__podpis-nazwa')!;
  const podpisMiejsce = sekcja.querySelector<HTMLElement>('.hero__podpis-miejsce')!;
  const pojemnik = slider.querySelector<HTMLElement>('[data-slajdy]')!;
  const CZAS = 6000;
  let aktualny = 0;
  let timer: number | undefined;
  let wstrzymanyRecznie = ograniczRuch; // przy ograniczeniu ruchu – bez automatu
  let najechany = false;

  const pokaz = (i: number, przezUzytkownika = false) => {
    aktualny = (i + slajdy.length) % slajdy.length;
    slajdy.forEach((s, n) => {
      const aktywny = n === aktualny;
      s.classList.toggle('is-aktywny', aktywny);
      s.setAttribute('aria-hidden', aktywny ? 'false' : 'true');
    });
    kropki.forEach((k, n) => (n === aktualny ? k.setAttribute('aria-current', 'true') : k.removeAttribute('aria-current')));
    podpisNazwa.textContent = slajdy[aktualny].dataset.podpis ?? '';
    podpisMiejsce.textContent = slajdy[aktualny].dataset.miejsce ?? '';
    pojemnik.setAttribute('aria-live', przezUzytkownika ? 'polite' : 'off');
    if (przezUzytkownika) start();
  };

  const stop = () => window.clearInterval(timer);
  const start = () => {
    stop();
    if (wstrzymanyRecznie || najechany || document.hidden) return;
    timer = window.setInterval(() => pokaz(aktualny + 1), CZAS);
  };

  const ustawPauze = (wstrzymany: boolean) => {
    wstrzymanyRecznie = wstrzymany;
    pauzaBtn.classList.toggle('is-wstrzymany', wstrzymany);
    pauzaBtn.setAttribute(
      'aria-label',
      wstrzymany ? 'Wznów automatyczne przewijanie' : 'Wstrzymaj automatyczne przewijanie',
    );
    wstrzymany ? stop() : start();
  };

  sekcja.querySelector('[data-poprz]')?.addEventListener('click', () => pokaz(aktualny - 1, true));
  sekcja.querySelector('[data-nast]')?.addEventListener('click', () => pokaz(aktualny + 1, true));
  kropki.forEach((k) => k.addEventListener('click', () => pokaz(Number(k.dataset.kropka), true)));
  pauzaBtn.addEventListener('click', () => ustawPauze(!wstrzymanyRecznie));

  // Pauza na najechanie i na fokus wewnątrz
  sekcja.addEventListener('mouseenter', () => { najechany = true; stop(); });
  sekcja.addEventListener('mouseleave', () => { najechany = false; start(); });
  sekcja.addEventListener('focusin', () => { najechany = true; stop(); });
  sekcja.addEventListener('focusout', (e) => {
    if (!sekcja.contains(e.relatedTarget as Node)) { najechany = false; start(); }
  });
  // Klawiatura: strzałki, gdy fokus jest na sterowaniu slidera
  sekcja.querySelector('.hero__sterowanie')?.addEventListener('keydown', (e) => {
    const ev = e as KeyboardEvent;
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); pokaz(aktualny - 1, true); }
    if (ev.key === 'ArrowRight') { ev.preventDefault(); pokaz(aktualny + 1, true); }
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  ustawPauze(wstrzymanyRecznie);
}

/* ---------- Pojawianie się + liczniki ---------- */
document.querySelectorAll<HTMLElement>('[data-reveal-grupa]').forEach((grupa) => {
  grupa.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, i) => {
    el.style.setProperty('--opoznienie', `${Math.min(i, 6) * 90}ms`);
  });
});

const liczniki = document.querySelectorAll<HTMLElement>('[data-licznik]');
const odlicz = (el: HTMLElement) => {
  const cel = Number(el.dataset.licznik);
  const od = Number(el.dataset.od ?? 0);
  if (ograniczRuch) { el.textContent = String(cel); return; }
  const czas = 1600;
  const t0 = performance.now();
  const krok = (t: number) => {
    const p = Math.min(1, (t - t0) / czas);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(od + (cel - od) * e));
    if (p < 1) requestAnimationFrame(krok);
  };
  requestAnimationFrame(krok);
};

if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(
    (wpisy) => {
      wpisy.forEach((w) => {
        if (!w.isIntersecting) return;
        const el = w.target as HTMLElement;
        if (el.hasAttribute('data-licznik')) odlicz(el);
        else el.classList.add('is-widoczny');
        obs.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => obs.observe(el));
  liczniki.forEach((el) => {
    if (!ograniczRuch) el.textContent = el.dataset.od ?? '0';
    obs.observe(el);
  });
} else {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-widoczny'));
}

/* ---------- Filtr realizacji ---------- */
const filtry = document.querySelectorAll<HTMLButtonElement>('[data-filtr]');
const karty = document.querySelectorAll<HTMLElement>('[data-karty-realizacje] [data-kategoria]');
filtry.forEach((btn) =>
  btn.addEventListener('click', () => {
    const kat = btn.dataset.filtr;
    filtry.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    let i = 0;
    karty.forEach((k) => {
      const widoczna = k.dataset.kategoria === kat;
      k.hidden = !widoczna;
      k.classList.remove('is-pojawia');
      if (widoczna && !ograniczRuch) {
        k.style.animationDelay = `${i++ * 60}ms`;
        void k.offsetWidth;
        k.classList.add('is-pojawia');
      }
    });
  }),
);

/* ---------- Akordeon ---------- */
document.querySelectorAll<HTMLElement>('[data-akordeon]').forEach((ak) => {
  ak.querySelectorAll<HTMLButtonElement>('.akordeon__przycisk').forEach((btn) => {
    btn.addEventListener('click', () => {
      const otwarty = btn.getAttribute('aria-expanded') === 'true';
      const panelEl = document.getElementById(btn.getAttribute('aria-controls')!);
      btn.setAttribute('aria-expanded', String(!otwarty));
      if (panelEl) panelEl.hidden = otwarty;
    });
  });
});

/* ---------- Formularz (Web3Forms lub tryb demo) ---------- */
document.querySelectorAll<HTMLFormElement>('[data-formularz]').forEach((form) => {
  const komunikat = form.querySelector<HTMLElement>('[data-komunikat]')!;
  const klucz = form.dataset.klucz ?? '';
  const telefon = form.dataset.telefon ?? '';
  const telHref = 'tel:' + telefon.replace(/\s/g, '');

  const pokazKomunikat = (html: string, blad = false) => {
    komunikat.innerHTML = html;
    komunikat.classList.toggle('is-blad', blad);
    komunikat.hidden = false;
  };

  const sprawdz = (pole: HTMLInputElement | HTMLTextAreaElement) => {
    const ok = pole.type === 'checkbox' ? (pole as HTMLInputElement).checked : pole.checkValidity() && pole.value.trim() !== '';
    const blad = document.getElementById(`${pole.id}-blad`);
    pole.setAttribute('aria-invalid', String(!ok));
    if (blad) blad.hidden = ok;
    return ok;
  };

  const wymagane = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]'));
  wymagane.forEach((p) =>
    p.addEventListener(p.type === 'checkbox' ? 'change' : 'input', () => {
      if (p.getAttribute('aria-invalid')) sprawdz(p);
    }),
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const wyniki = wymagane.map(sprawdz);
    const pierwszyBlad = wymagane[wyniki.indexOf(false)];
    if (pierwszyBlad) {
      pierwszyBlad.focus();
      pokazKomunikat('Uzupełnij zaznaczone pola.', true);
      return;
    }
    const dane = new FormData(form);
    if (dane.get('botcheck')) return; // honeypot

    if (!klucz) {
      pokazKomunikat(
        `To wersja demonstracyjna – formularz niczego nie wysyła. Zadzwoń do biura: <a href="${telHref}">${telefon}</a>.`,
      );
      return;
    }

    const przycisk = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    przycisk.disabled = true;
    dane.append('access_key', klucz);
    try {
      const odp = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: dane });
      const json = await odp.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      pokazKomunikat('Dziękujemy! Zapytanie zostało wysłane – odezwiemy się wkrótce.');
    } catch {
      pokazKomunikat(
        `Nie udało się wysłać formularza. Zadzwoń do nas: <a href="${telHref}">${telefon}</a>.`,
        true,
      );
    } finally {
      przycisk.disabled = false;
    }
  });
});

/* ---------- Aktywny link w nawigacji ---------- */
const linkiNav = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav__lista a'));
if ('IntersectionObserver' in window && linkiNav.length) {
  const mapa = new Map<Element, HTMLAnchorElement>();
  linkiNav.forEach((a) => {
    const id = a.hash.slice(1);
    const sekcja = id && document.getElementById(id);
    if (sekcja) mapa.set(sekcja, a);
  });
  const obsNav = new IntersectionObserver(
    (wpisy) => {
      wpisy.forEach((w) => {
        if (w.isIntersecting) {
          linkiNav.forEach((a) => a.classList.remove('is-aktywny'));
          mapa.get(w.target)?.classList.add('is-aktywny');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  mapa.forEach((_, s) => obsNav.observe(s));
}
