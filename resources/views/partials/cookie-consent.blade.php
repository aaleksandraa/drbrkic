<div id="ck" class="ck" hidden>
    <div class="ck-dialog" role="dialog" aria-modal="true" aria-labelledby="ck-title" aria-describedby="ck-text">
        <div class="ck-main">
            <div class="ck-copy">
                <p class="ck-kicker">Kolačići</p>
                <h2 id="ck-title">Vaš izbor o kolačićima</h2>
                <p id="ck-text">
                    ZU SC „Dr Brkić“ koristi kolačiće u skladu sa Zakonom o zaštiti ličnih podataka Bosne i Hercegovine.
                    Neophodni kolačići drže stranicu u radu. Analitika se uključuje samo ako je prihvatite, a saglasnost možete povući u svakom trenutku.
                </p>
                <p class="ck-links">
                    <a href="/politika-privatnosti#kolacici">Politika privatnosti</a>
                    <span aria-hidden="true">·</span>
                    <a href="mailto:dpo@drbrkic.ba">dpo@drbrkic.ba</a>
                </p>
            </div>
            <div class="ck-side">
                <div class="ck-actions">
                    <button type="button" id="ck-deny">Odbij neobavezne</button>
                    <button type="button" id="ck-accept" class="ck-primary">Prihvati sve</button>
                </div>
                <button type="button" id="ck-settings-toggle" class="ck-text">Podesi</button>
                <button type="button" id="ck-save" class="ck-save" hidden>Sačuvaj izbor</button>
                <button type="button" id="ck-close" class="ck-text" hidden>Zatvori</button>
            </div>
        </div>
        <div id="ck-settings" class="ck-settings" hidden>
            <label class="ck-row">
                <input type="checkbox" checked disabled>
                <span>
                    <strong>Neophodni</strong>
                    <span>Sesija, zaštita forme i pamćenje ovog izbora. Uvijek uključeni.</span>
                </span>
            </label>
            <label class="ck-row">
                <input id="ck-analytics" type="checkbox">
                <span>
                    <strong>Analitika</strong>
                    <span>Google Analytics, anonimna IP adresa, bez oglasa. Samo uz saglasnost.</span>
                </span>
            </label>
        </div>
    </div>
</div>
<style>
    .ck { position: fixed; inset: 0; z-index: 80; display: grid; place-items: end center; padding: max(0.75rem, env(safe-area-inset-bottom)) 0.75rem 0.75rem; background: rgba(8, 28, 26, 0.45); }
    .ck[hidden] { display: none; }
    .ck-dialog { width: min(34rem, 100%); max-height: min(92dvh, 40rem); overflow: auto; border-radius: 1.25rem; background: #f7faf9; color: #14312e; padding: 1.25rem 1.25rem 1rem; box-shadow: 0 24px 70px rgba(8, 33, 30, 0.28); font-family: system-ui, sans-serif; }
    .ck-kicker { margin: 0; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #0a7a72; }
    .ck-dialog h2 { margin: 0.35rem 0 0; font-size: 1.35rem; line-height: 1.2; }
    #ck-text { margin: 0.75rem 0 0; font-size: 0.95rem; line-height: 1.55; color: #3d524f; }
    .ck-settings { display: grid; gap: 0.65rem; margin-top: 1rem; }
    .ck-row { display: flex; gap: 0.75rem; align-items: flex-start; padding: 0.75rem; border: 1px solid #d5e2df; border-radius: 0.85rem; background: #fff; font-size: 0.9rem; line-height: 1.4; }
    .ck-row strong { display: block; color: #14312e; }
    .ck-row span span { color: #3d524f; }
    .ck-row input { margin-top: 0.2rem; width: 1.05rem; height: 1.05rem; accent-color: #0a7a72; }
    .ck-links { display: flex; flex-wrap: wrap; gap: 0.4rem 0.55rem; align-items: center; margin: 0.9rem 0 0; font-size: 0.88rem; }
    .ck-links a { color: #0a7a72; font-weight: 600; }
    .ck-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; margin-top: 1rem; }
    .ck-actions button, .ck-save { min-height: 2.9rem; border-radius: 999px; font: inherit; font-size: 0.92rem; font-weight: 600; cursor: pointer; }
    #ck-deny { border: 1px solid #14312e; background: #fff; color: #14312e; }
    .ck-primary, .ck-save { border: 0; background: #0a7a72; color: #fff; }
    .ck-text, .ck-save { display: block; width: 100%; margin-top: 0.45rem; }
    .ck-text { border: 0; background: transparent; color: #0a7a72; font: inherit; font-size: 0.9rem; font-weight: 600; min-height: 2.5rem; cursor: pointer; }
    @media (max-width: 839px) {
        .ck-dialog { display: flex; flex-direction: column; }
        .ck-main { display: contents; }
        .ck-copy { order: 1; }
        .ck-settings { order: 2; }
        .ck-side { order: 3; }
    }
    @media (max-width: 420px) {
        .ck-actions { grid-template-columns: 1fr; }
    }
    @media (min-width: 840px) {
        .ck { place-items: end stretch; padding: 0; background: rgba(8, 28, 26, 0.28); }
        .ck-dialog { width: 100%; max-width: none; max-height: 70dvh; border-radius: 0; padding: 1.15rem 2rem 1rem; box-shadow: 0 -12px 40px rgba(8, 33, 30, 0.16); }
        .ck-main { display: flex; align-items: center; justify-content: space-between; gap: 2.5rem; }
        .ck-copy { flex: 1; min-width: 0; }
        .ck-side { flex: 0 0 22rem; }
        .ck-dialog h2 { font-size: 1.2rem; }
        #ck-text { margin-top: 0.4rem; }
        .ck-settings { grid-template-columns: 1fr 1fr; margin-top: 0.9rem; }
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
            analytics.checked = current === 'granted';
            settings.hidden = current === null;
            save.hidden = current === null;
            toggle.hidden = false;
            closeBtn.hidden = current === null;
            toggle.textContent = 'Podesi';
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
            toggle.textContent = show ? 'Sakrij postavke' : 'Podesi';
        });

        window.drbrkicCookies = {
            open: open,
            deny: function () { apply('denied'); },
            accept: function () { apply('granted'); }
        };
        if (read() !== 'granted' && read() !== 'denied') open();
    })();
</script>
