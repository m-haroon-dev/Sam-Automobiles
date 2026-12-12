{{-- Shown while the site is in maintenance mode (php artisan down --render="errors::503").
     Laravel renders it once when the site goes down, so it uses no Vite assets, no database and no session. --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="robots" content="noindex">
    <meta name="theme-color" content="#171a18">
    <title>Back shortly | SAM Automobiles</title>
    <link rel="icon" href="/assets/icon-64.png">
    <link rel="preload" href="/assets/fonts/instrument-serif-normal-c1e7453e.latin.woff2" as="font" type="font/woff2" crossorigin>
    <style>
        @font-face { font-family:'Instrument Serif'; font-style:normal; font-weight:400; font-display:swap; src:url(/assets/fonts/instrument-serif-normal-c1e7453e.latin.woff2) format('woff2'); }
        @font-face { font-family:'Instrument Serif'; font-style:italic; font-weight:400; font-display:swap; src:url(/assets/fonts/instrument-serif-italic-7e0a5618.latin.woff2) format('woff2'); }
        @font-face { font-family:'Outfit'; font-style:normal; font-weight:400; font-display:swap; src:url(/assets/fonts/outfit-normal-3f704e45.latin.woff2) format('woff2'); }
        @font-face { font-family:'Outfit'; font-style:normal; font-weight:500; font-display:swap; src:url(/assets/fonts/outfit-normal-05b877ab.latin.woff2) format('woff2'); }

        *, *::before, *::after { box-sizing:border-box; }
        html, body { margin:0; height:100%; }
        body {
            min-height:100svh; display:flex; flex-direction:column;
            background:#171a18 url(/assets/hero-film/poster.webp) center / cover no-repeat;
            color:#f2f3ee; font:400 17px/1.55 'Outfit', system-ui, sans-serif;
            -webkit-font-smoothing:antialiased; isolation:isolate; position:relative;
        }
        .film { position:fixed; inset:0; z-index:-2; width:100%; height:100%; object-fit:cover; }
        .shade { position:fixed; inset:0; z-index:-1;
            background:linear-gradient(180deg, rgb(15 17 16 / 70%) 0%, rgb(15 17 16 / 45%) 40%, rgb(15 17 16 / 88%) 100%),
                       radial-gradient(120% 80% at 0% 100%, rgb(15 17 16 / 75%), transparent 60%); }
        header, main, footer { width:min(1180px, 100% - 2 * clamp(20px, 5vw, 56px)); margin-inline:auto; }
        header { padding-top:clamp(20px, 4vh, 36px); }
        header img { display:block; width:clamp(120px, 14vw, 168px); height:auto; }
        main { flex:1; display:flex; flex-direction:column; justify-content:flex-end; padding-block:clamp(48px, 10vh, 120px) clamp(28px, 5vh, 48px); }
        .eyebrow { display:inline-flex; align-items:center; gap:10px; margin:0 0 18px; font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase; color:#cbc7ba; }
        .eyebrow::before { content:''; width:8px; height:8px; border-radius:50%; background:#cbc7ba; animation:pulse 1.8s ease-in-out infinite; }
        h1 { margin:0; max-width:12ch; font:400 clamp(3.5rem, 9vw, 8.5rem)/.95 'Instrument Serif', Georgia, serif; letter-spacing:-.025em;
             -webkit-text-stroke:.02em currentColor; paint-order:stroke fill; text-shadow:0 2px 28px rgb(0 0 0 / 35%); }
        h1 em { font-style:italic; }
        .lead { max-width:46ch; margin:22px 0 0; font-size:clamp(17px, 1.6vw, 20px); color:rgb(242 243 238 / 86%); }
        .actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:32px; }
        .btn { display:inline-flex; align-items:center; gap:10px; min-height:52px; padding:0 24px; border-radius:999px; font-weight:500; font-size:16px; text-decoration:none; color:#f2f3ee;
               background:rgb(242 243 238 / 10%); border:1px solid rgb(242 243 238 / 28%); -webkit-backdrop-filter:blur(14px); backdrop-filter:blur(14px); transition:background-color 200ms ease, transform 200ms ease; }
        .btn:hover { background:rgb(242 243 238 / 18%); transform:translateY(-1px); }
        .btn.solid { background:#f2f3ee; color:#20251f; border-color:#f2f3ee; }
        .btn.solid:hover { background:#fff; }
        .btn svg { width:18px; height:18px; flex:none; }
        footer { display:flex; flex-wrap:wrap; gap:8px 32px; padding-block:22px clamp(22px, 4vh, 34px); border-top:1px solid rgb(242 243 238 / 18%); font-size:14px; color:rgb(242 243 238 / 72%); }
        footer address { font-style:normal; }
        @keyframes pulse { 50% { opacity:.35; } }
        @media (max-width:599px) {
            h1 { font-size:clamp(3rem, 15vw, 4.25rem); }
            .actions { flex-direction:column; align-items:stretch; }
            .btn { justify-content:center; }
            footer { flex-direction:column; }
        }
        @media (prefers-reduced-motion:reduce) { .film { display:none; } .eyebrow::before { animation:none; } .btn { transition:none; } }
    </style>
</head>
<body>
    <video class="film" autoplay muted loop playsinline preload="auto" poster="/assets/hero-film/poster.webp" aria-hidden="true" tabindex="-1" disablepictureinpicture disableremoteplayback>
        <source src="/assets/hero-film/garage-720.mp4" type="video/mp4" media="(min-width:768px)">
        <source src="/assets/hero-film/garage-360.mp4" type="video/mp4">
    </video>
    <div class="shade" aria-hidden="true"></div>

    <header>
        <img src="/assets/branding/sam-logo-transparent.webp" width="800" height="400" alt="SAM Automobiles">
    </header>

    <main>
        <p class="eyebrow">Scheduled maintenance</p>
        <h1>We’ll be back <em>shortly</em></h1>
        <p class="lead">Our website is being updated to serve you better. The showroom is open as usual, so call or WhatsApp us about any car.</p>
        <div class="actions">
            <a class="btn solid" href="https://wa.me/923242607773">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.4-.2Z"/></svg>
                WhatsApp us
            </a>
            <a class="btn" href="tel:+923242607773">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m7 3 3 4-2.5 2.5a15 15 0 0 0 7 7L17 14l4 3c-1 5-4 5-7 3A26 26 0 0 1 4 10C2 7 2 4 7 3Z"/></svg>
                +92 324 2607773
            </a>
            <a class="btn" href="tel:+923432724420">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m7 3 3 4-2.5 2.5a15 15 0 0 0 7 7L17 14l4 3c-1 5-4 5-7 3A26 26 0 0 1 4 10C2 7 2 4 7 3Z"/></svg>
                +92 343 2724420
            </a>
        </div>
    </main>

    <footer>
        <address>8 Bangalore Town, Block 7/8, near Awami Markaz, Main Shahrah-e-Faisal, Karachi</address>
        <span>Monday–Saturday, 11 am–7 pm</span>
    </footer>
</body>
</html>
