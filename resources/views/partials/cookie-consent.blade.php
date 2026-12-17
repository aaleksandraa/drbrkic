<div id="ck" class="ck" hidden>
    <div class="ck-dialog" role="dialog" aria-modal="false" aria-labelledby="ck-title" aria-describedby="ck-text">
        <button type="button" id="ck-close" class="ck-x" hidden aria-label="Zatvori">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
            </svg>
        </button>
        <div class="ck-main">
            <div class="ck-copy">
                <h2 id="ck-title">
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="M12 3.2a8.8 8.8 0 1 0 5.9 15.2 3 3 0 0 1-2.1-4 3 3 0 0 1 3.6-2.2A8.8 8.8 0 0 0 12 3.2Z" stroke-linejoin="round" />
                        <circle cx="9" cy="10" r="0.9" fill="currentColor" stroke="none" />
                        <circle cx="12.4" cy="13.4" r="0.9" fill="currentColor" stroke="none" />
                        <circle cx="8.6" cy="14.4" r="0.9" fill="currentColor" stroke="none" />
                    </svg>
                    Kolačići
                </h2>
                <p id="ck-text">
                    Koristimo kolačiće da stranica radi i da vidimo koje se stranice posjećuju.
                    Neophodni i analitika su uključeni. Saglasnost možete odbiti ili povući u svakom trenutku.
                    <a href="/politika-privatnosti#kolacici">Politika privatnosti</a>
                </p>
            </div>
            <div class="ck-actions">
                <button type="button" id="ck-deny">Odbij neobavezne</button>
                <button type="button" id="ck-settings-toggle">Postavke</button>
                <button type="button" id="ck-accept" class="ck-primary">Prihvati sve</button>
            </div>
        </div>
        <div id="ck-settings" class="ck-settings" hidden>
            <label class="ck-row">
                <input type="checkbox" checked disabled>
                <span class="ck-switch" aria-hidden="true"></span>
                <span class="ck-row-copy">
                    <strong>Neophodni</strong>
                    <span>Sesija, zaštita forme i pamćenje ovog izbora. Uvijek uključeni.</span>
                </span>
            </label>
            <label class="ck-row">
                <input id="ck-analytics" type="checkbox" checked>
                <span class="ck-switch" aria-hidden="true"></span>
                <span class="ck-row-copy">
                    <strong>Analitika</strong>
                    <span>Google Analytics putem Tag Managera, anonimna IP adresa, bez oglasa.</span>
                </span>
            </label>
            <button type="button" id="ck-save" class="ck-primary" hidden>Sačuvaj izbor</button>
        </div>
    </div>
</div>
<style>
    .ck {
        position: fixed;
        z-index: 80;
        left: 0;
        right: 0;
        bottom: 0;
        font-family: var(--font-sans, system-ui, sans-serif);
        color: #141c1e;
    }
    .ck[hidden],
    .ck-settings[hidden],
    #ck-save[hidden],
    #ck-close[hidden] { display: none !important; }
    .ck-dialog {
        position: relative;
        background: #fff;
        border-top: 1px solid rgba(20, 28, 30, 0.08);
        box-shadow: 0 -10px 36px rgba(8, 33, 30, 0.14);
        max-height: min(92dvh, 40rem);
        overflow: auto;
        padding: 0.95rem 1.25rem 1rem;
        padding-bottom: max(1rem, env(safe-area-inset-bottom));
    }
    .ck-x {
        position: absolute;
        top: 0.55rem;
        right: 0.65rem;
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: #46545a;
        cursor: pointer;
    }
    .ck-x:hover { background: #f3f6f5; color: #141c1e; }
    .ck-x svg { width: 1rem; height: 1rem; }
    .ck-main {
        width: min(72rem, 100%);
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
    }
    .ck-copy { min-width: 0; flex: 1; }
    #ck-title {
        display: flex;
        align-items: center;
        gap: 0.45rem;
        margin: 0;
        font-family: var(--font-display, var(--font-sans, system-ui, sans-serif));
        font-size: 1.02rem;
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 1.2;
    }
    #ck-title svg { width: 1.15rem; height: 1.15rem; flex-shrink: 0; color: #157d70; }
    #ck-text {
        margin: 0.28rem 0 0;
        max-width: 44rem;
        font-size: 0.86rem;
        line-height: 1.45;
        color: #46545a;
    }
    #ck-text a {
        color: #157d70;
        font-weight: 600;
        text-underline-offset: 2px;
        white-space: nowrap;
    }
    .ck-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.45rem;
        flex: 0 0 auto;
    }
    .ck-actions button,
    #ck-save {
        min-height: 2.5rem;
        padding: 0 1rem;
        border-radius: 999px;
        font: inherit;
        font-size: 0.86rem;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
    }
    #ck-deny,
    #ck-settings-toggle {
        border: 1px solid rgba(20, 28, 30, 0.16);
        background: #fff;
        color: #141c1e;
    }
    #ck-deny:hover,
    #ck-settings-toggle:hover { border-color: #157d70; color: #12655c; }
    .ck-primary { border: 0; background: #157d70; color: #fff; }
    .ck-primary:hover { background: #12655c; }
    .ck-settings {
        width: min(72rem, 100%);
        margin: 0.85rem auto 0;
        padding-top: 0.85rem;
        border-top: 1px solid rgba(20, 28, 30, 0.08);
        display: grid;
        grid-template-columns: 1fr 1fr auto;
        gap: 0.6rem;
        align-items: center;
    }
    .ck-row {
        display: flex;
        align-items: flex-start;
        gap: 0.7rem;
        margin: 0;
        padding: 0.7rem 0.8rem;
        border: 1px solid rgba(20, 28, 30, 0.1);
        border-radius: 0.8rem;
        background: #fbfdfc;
        cursor: pointer;
    }
    .ck-row:has(input:disabled) { cursor: default; }
    .ck-row input {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        overflow: hidden;
        clip: rect(0 0 0 0);
        border: 0;
    }
    .ck-switch {
        position: relative;
        flex: 0 0 auto;
        width: 2.35rem;
        height: 1.35rem;
        margin-top: 0.12rem;
        border-radius: 999px;
        background: #d5dedc;
        transition: background 0.15s ease;
    }
    .ck-switch::after {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 1.05rem;
        height: 1.05rem;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 2px rgba(8, 33, 30, 0.25);
        transition: transform 0.15s ease;
    }
    .ck-row input:checked + .ck-switch { background: #157d70; }
    .ck-row input:checked + .ck-switch::after { transform: translateX(1rem); }
    .ck-row input:disabled + .ck-switch { opacity: 0.9; }
    .ck-row input:focus-visible + .ck-switch { outline: 2px solid #157d70; outline-offset: 2px; }
    .ck-row-copy { min-width: 0; }
    .ck-row-copy strong { display: block; font-size: 0.86rem; line-height: 1.3; }
    .ck-row-copy span { display: block; margin-top: 0.12rem; font-size: 0.78rem; line-height: 1.35; color: #46545a; }
    #ck-save { min-width: 9.5rem; }
    @media (max-width: 800px) {
        .ck-dialog { padding: 0.9rem 0.9rem 1rem; }
        .ck-main { flex-direction: column; align-items: stretch; gap: 0.85rem; }
        .ck-actions { display: grid; grid-template-columns: 1fr 1fr; }
        #ck-accept { grid-column: 1 / -1; order: -1; }
        .ck-settings { grid-template-columns: 1fr; }
        #ck-save { width: 100%; }
    }
</style>
<script>
    (function () {
        var key = 'drbrkic-analytics';
        var root = document.getElementById('ck');
        var settings = document.getElementById('ck-settings');
        var analytics = document.getElementById('ck-analytics');
        var save = document.getElementById('ck-save');
        var toggle = document.getElementById('ck-settings-toggle');
        var closeBtn = document.getElementById('ck-close');
        if (!root || !settings || !analytics || !save || !toggle || !closeBtn) return;

        function read() {
            try { return localStorage.getItem(key); } catch (e) { return null; }
        }

        function clearAnalyticsCookies() {
            document.cookie.split(';').forEach(function (part) {
                var name = part.split('=')[0].trim();
                if (name !== '_ga' && name !== '_gid' && name !== '_gat' && name.indexOf('_ga_') !== 0) return;
                var host = location.hostname;
                [host, '.' + host.replace(/^www\./, '')].forEach(function (domain) {
                    document.cookie = name + '=; Max-Age=0; path=/; domain=' + domain;
                });
                document.cookie = name + '=; Max-Age=0; path=/';
            });
        }

        function apply(choice) {
            try { localStorage.setItem(key, choice); } catch (e) {}
            if (choice !== 'granted') clearAnalyticsCookies();
            if (window.gtag) {
                window.gtag('consent', 'update', {
                    analytics_storage: choice,
                    ad_storage: 'denied',
                    ad_user_data: 'denied',
                    ad_personalization: 'denied',
                    functionality_storage: 'denied',
                    personalization_storage: 'denied',
                    security_storage: 'granted'
                });
            }
            root.hidden = true;
            window.dispatchEvent(new CustomEvent('drbrkic-cookies'));
        }

        function open() {
            var current = read();
            var returning = current === 'granted' || current === 'denied';
            analytics.checked = current !== 'denied';
            settings.hidden = !returning;
            save.hidden = !returning;
            toggle.hidden = false;
            closeBtn.hidden = !returning;
            toggle.textContent = returning ? 'Sakrij postavke' : 'Postavke';
            document.getElementById('ck-deny').textContent = current === 'granted' ? 'Povuci saglasnost' : 'Odbij neobavezne';
            root.hidden = false;
        }

        document.getElementById('ck-accept').addEventListener('click', function () { apply('granted'); });
        document.getElementById('ck-deny').addEventListener('click', function () { apply('denied'); });
        save.addEventListener('click', function () { apply(analytics.checked ? 'granted' : 'denied'); });
        closeBtn.addEventListener('click', function () { root.hidden = true; });
        toggle.addEventListener('click', function () {
            var show = settings.hidden;
            settings.hidden = !show;
            save.hidden = !show;
            toggle.textContent = show ? 'Sakrij postavke' : 'Postavke';
        });

        window.drbrkicCookies = {
            open: open,
            deny: function () { apply('denied'); },
            accept: function () { apply('granted'); }
        };
        if (read() !== 'granted' && read() !== 'denied') open();
    })();
</script>
