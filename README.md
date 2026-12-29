# Personal Portfolio – Rivaldo Pedro Assis de Deus

## A. Naran Projetu

**Personal Portfolio – Rivaldo Pedro Assis de Deus**

## B. Deskrisaun Projetu

Website portfolio ida-ne'e aprezenta Rivaldo Pedro Assis de Deus nu'udar estudante Computer Engineering iha Universidade Nacional Timor Lorosa'e (UNTL), IT Support Specialist, Networking Enthusiast no Front-End Developer. Website ne'e fahe nia esperiénsia prátika iha IT support, infraestrutura, networking no dezenvolvimentu web.

## C. Objetivu Projetu

Objetivu portfolio ne'e mak atu fahe informasaun profisionál Rivaldo ho maneira klaru no fasil atu asesu. Vizitante bele aprende kona-ba nia perfil, abilidade téknika, esperiénsia servisu, edukasaun, semináriu, lideransa, projetu no informasaun atu kontaktu.

## D. Funsionalidade Prinsipál

- Introdusaun profisionál no lokalizasaun iha Dili, Timor-Leste.
- Seksaun kona-ba perfil, interese no esperiénsia prátika.
- Abilidade téknika iha IT Support, Networking, Programming & Web no Operating Systems & Tools.
- Istória esperiénsia iha Ministry of Finance, STAE, RUFECT no projetu instalasaun rede iha Instituto Superior Dom Bosco.
- Istória edukasaun husi edukasaun bázika to'o Computer Engineering iha UNTL.
- Lista semináriu nasionál iha tinan 2024 no 2025, ho esperiénsia lideransa iha Computer Engineering Student Association.
- Projetu portfolio ho deskrisaun, teknolojia ne'ebé konfirmadu no link ba repositóriu públiku bainhira iha.
- Projetu sira inklui PEMS, RUFECT, Personal Portfolio, Smart Agriculture System, DiliSave, Inventory TCEL no Auditorium Booking. Repositóriu públiku verifikadu: [PEMS](https://github.com/Rival130/PEMS), [Personal Portfolio](https://github.com/Rival130/PORTOFOLIO), [DiliSave](https://github.com/Rival130/DILISAVE), [Inventory TCEL](https://github.com/Rival130/INVENTORY-TCEL) no [Auditorium Booking](https://github.com/Rival130/AUDITORIUM-BOOKING-APP). RUFECT no Smart Agriculture System la iha link repositóriu públiku iha portfolio.
- Link atu kontaktu liuhusi email no atu vizita perfil GitHub.
- Navegasaun ho link ba seksaun no smooth scrolling.
- Layout responsivu ba desktop, tablet no telemóvel.
- Dark/Light Mode ho preferénsia ne'ebé rai iha browser.
- Aksibilidade bázika liuhusi skip link, keyboard navigation, focus state no label ba interactive elements.
- URL antigu `/about/`, `/resume/`, `/services/`, `/portfolio/` no `/contact/` kontinua funsiona, ho redirect ba seksaun relevante iha homepage.

Kartas projetu balu uza ilustrasaun dekorativa, la'ós screenshot husi aplikasaun. CV la iha iha repository, tan ne'e website la hatudu download link ba CV. Link demo la hatudu bainhira demo públiku la disponivel.

## E. Teknolojia ne'ebé Uza

- **Linguajen:** Python, HTML5, CSS3 no JavaScript.
- **Framework:** Django `6.0.x`.
- **UI no ikon:** Bootstrap `5.2.3` no Bootstrap Icons.
- **Database:** SQLite, konfiguradu iha Django ba utilizasaun lokal.
- **Fonts:** Google Fonts (`DM Sans` no `Space Grotesk`), ho fallback lokal.
- **Ferramentas:** Git no GitHub.

Bootstrap no Bootstrap Icons nia ficheiru estátiku inklui ona iha `static/vendor/`. Node.js no npm la presiza atu hala'o website.

## F. Estrutura Diretóriu

```text
.
|-- .env.example
|-- .gitignore
|-- README.md
|-- requirements.txt
|-- manage.py
|-- myapp/
|   |-- settings.py
|   |-- urls.py
|   |-- views.py
|   |-- asgi.py
|   `-- wsgi.py
|-- about/
|   |-- migrations/
|   |-- admin.py
|   |-- apps.py
|   |-- models.py
|   |-- tests.py
|   |-- urls.py
|   `-- views.py
|-- contact/                 # Estrutura hanesan app about/
|-- portfolio/               # Estrutura hanesan app about/
|-- resume/                  # Estrutura hanesan app about/
|-- services/                # Estrutura hanesan app about/
|-- templates/
|   |-- base.html
|   |-- index.html
|   `-- snippets/
|       |-- navbar.html
|       `-- footer.html
`-- static/
    |-- css/
    |   `-- main.css
    |-- img/
    |   |-- RIVALDO_FORMAL.png
    |   `-- favicon.svg
    |-- js/
    |   `-- main.js
    `-- vendor/
        |-- bootstrap/css/bootstrap.min.css
        `-- bootstrap-icons/
            |-- bootstrap-icons.min.css
            `-- fonts/
```

Ficheiru `db.sqlite3`, Python bytecode, virtual environment, `staticfiles/` no ficheiru `.env` la inklui iha Git; Django kria database lokal bainhira ita hala'o migration.

## G. Rekezitu Sistema

- Python `3.12` ka foun liu.
- `pip` atu instala Django no dependénsia sira.
- Git atu klona repository.
- Browser atual atu haree website.
- Node.js la presiza. SQLite mai hamutuk ho Python no Django uza nia ba database lokal.

## H. Instrusaun Instalasaun

1. Klona repository no tama ba pasta projetu:

   ```bash
   git clone https://github.com/Rival130/PORTOFOLIO.git
   cd PORTOFOLIO
   ```

2. Kria no ativa virtual environment. Iha Windows PowerShell:

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

   Iha macOS ka Linux:

   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. Instala dependénsia Python:

   ```bash
   python -m pip install --upgrade pip
   python -m pip install -r requirements.txt
   ```

4. Ba dezenvolvimentu lokal, `DJANGO_DEBUG` hahú ho `True` no Django uza secret ba dezenvolvimentu de'it. Atu kria `DJANGO_SECRET_KEY` lokal:

   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(50))"
   ```

   Iha PowerShell, hatama valor ne'ebé komandu fó:

   ```powershell
   $env:DJANGO_SECRET_KEY = "hatama-valor-segredu-ne'ebe-gera-ona"
   $env:DJANGO_DEBUG = "True"
   $env:DJANGO_ALLOWED_HOSTS = "localhost,127.0.0.1"
   ```

   `settings.py` lee valor sira-ne'e husi process environment. `.env.example` mak ezemplu de'it; Django la lee `.env` automaticamente.

5. Prepara database lokal no hahú server:

   ```bash
   python manage.py migrate
   python manage.py runserver
   ```

   Node.js/npm no `npm install` la presiza, tanba ficheiru Bootstrap iha ona iha `static/vendor/`.

## I. Instrusaun Uza

Depois server hahú, loke `http://127.0.0.1:8000/` iha browser. Uza menu atu asesu seksaun ida-idak. Iha telemóvel, loke menu ho butaun menu. Butaun tema troka entre tema nakukun no tema naroman; website rai preferénsia iha browser ne'ebé uza.

Email link loke aplikasaun email iha komputadór ka telefone. Link GitHub no link projetu públiku loke iha tab foun.

## J. Konfigurasaun no Personalizasaun

- Troka naran, deskrisaun, esperiénsia, edukasaun, abilidade no projetu iha [templates/index.html](templates/index.html).
- Hadia menu no footer iha [templates/snippets/navbar.html](templates/snippets/navbar.html) no [templates/snippets/footer.html](templates/snippets/footer.html).
- Troka imajen perfil iha `static/img/RIVALDO_FORMAL.png`; atualiza `alt` text iha `templates/index.html` bainhira imajen ka nia konteúdu troka.
- Troka favicon iha `static/img/favicon.svg`.
- Hadia layout no kor iha [static/css/main.css](static/css/main.css); hadia interasaun iha [static/js/main.js](static/js/main.js).
- Ajusta secret, `DEBUG`, allowed hosts no konfigurasaun deployment liuhusi environment variables, la'ós liuhusi hatama segredo iha source code.
- Ba projetu ida-idak, aumenta GitHub URL de'it depois verifika katak repositóriu ne'e públiku. La hatama URL demo ne'ebé seidauk verifika.

## K. Deploy Projetu

Repository ne'e seidauk inklui konfigurasaun ba hosting espesífiku. Atu prepara ba deployment:

1. Uza hosting Python ne'ebé suporta Django no WSGI; WSGI entry point mak `myapp.wsgi:application`.
2. Instala dependénsia ho `python -m pip install -r requirements.txt`.
3. Konfigura `DJANGO_SECRET_KEY` ho valor segredu foun, `DJANGO_DEBUG=False` no `DJANGO_ALLOWED_HOSTS` ho domain ne'ebé uza.
4. Uza HTTPS iha hosting. Bainhira `DJANGO_DEBUG=False`, konfigurasaun ativa HTTPS redirect, secure cookie no HSTS. HSTS mos aplika ba subdomain sira; asegura domain no subdomain hotu uza HTTPS molok ativa konfigurasaun ne'e. HSTS preload la ativa automaticamente; ativa `SECURE_HSTS_PRELOAD` de'it depois domain hotu prontu ba HTTPS.
5. Hala'o komandu verifikasaun no prepara database no ficheiru estátiku:

   ```bash
   python manage.py check --deploy
   python manage.py migrate
   python manage.py collectstatic --noinput
   ```

6. Konfigura hosting atu serve ficheiru estátiku husi `staticfiles/`.

`runserver` serve ba dezenvolvimentu de'it, la'ós ba produsaun. Konfigurasaun database atual mak SQLite iha `db.sqlite3`; ba hosting ne'ebé presiza storage persistente ka multi-worker, tenke hili no konfigura database apropriadu antes deploy.

## L. Kontribuisaun

Dezenvolvedór sira bele kontribui liuhusi GitHub: halo fork, kria branch ba mudansa, halo teste ho `python manage.py check` no `python manage.py test myapp`, depois loke Pull Request ida ho deskrisaun kona-ba mudansa. Labele hatama `.env`, database lokal ka segredu iha Pull Request.

## M. Lisensa

Repository ne'e seidauk iha ficheiru `LICENSE` no seidauk hili lisensa ba kódigu portfolio. Tan ne'e, labele assume katak kódigu bele reutiliza livremente.

## N. Kontaktu

- **Email:** [rivaa22102@gmail.com](mailto:rivaa22102@gmail.com)
- **GitHub:** [github.com/Rival130](https://github.com/Rival130)
- **Fatin:** Dili, Timor-Leste.
