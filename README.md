# 18F: sito istituzionale (Jekyll + GitHub Pages)

Tutti i contenuti dimostrativi sono **esempi segnaposto**: sostituiscili con dati reali prima di pubblicare.

## Pubblicazione
1. Crea un repository GitHub (per il dominio `UTENTE.github.io` chiamalo così) e carica tutti questi file.
2. *Settings → Pages → Deploy from a branch → main / (root)*.
3. Se il repository non si chiama `UTENTE.github.io`, in `_config.yml` imposta `url` e `baseurl: "/NOME-REPO"`.
4. Imposta `contact_email` in `_config.yml` e le email in `_data/projects.yml`.

Prova locale (opzionale): `bundle install && bundle exec jekyll serve`.

## Aggiungere un progetto
1. In `_data/projects.yml` aggiungi un blocco (copia uno esistente; `id` unico, senza spazi).
2. Crea `_projects/<id>.md` con `project_id: <id>` e la panoramica.
3. Il progetto compare in home, in `/progetti/`, nell'assistenza e ha la pagina `/progetti/<id>/`.

## Notizie
File `_posts/AAAA-MM-GG-titolo.md` con `project: <id>` (omesso = notizia del gruppo) e `type:`. Compaiono nella pagina del progetto e in `/notizie/`. Nota: Jekyll nasconde i post con data futura.

## Documenti
File in `_documents/` con `project` (`<id>` o `18f`), `category`, `date`, `link`. Carica i PDF in `assets/docs/`. Compaiono in `/trasparenza/` e nella pagina del progetto.

## Struttura
`_config.yml` · `_data/projects.yml` · `_layouts/` (default, page, post, project) · `_includes/` (header, footer, project-card, news-list, doc-list) · `_projects/` · `_posts/` · `_documents/` · `assets/css|js` · `index.html`, `trasparenza.html`, `assistenza.html`, `progetti/`, `notizie/`

## Note
- Palette: `#FFFFFF`, `#27864A`, `#174D32` (variabili CSS in `style.css`).
- Il modulo assistenza apre il client email verso il progetto scelto (nessun backend).
- Usa solo il set di plugin di GitHub Pages; la struttura è compatibile con Jekyll Now.
- La distinzione tra 18F, progetti e soggetti giuridici è esplicita nel footer, in assistenza e in ogni pagina progetto. Fai rivedere i testi da un consulente legale.
