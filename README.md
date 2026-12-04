# Alături

Aplicație web mobile-first în limba română pentru ajutor și împrumut între vecini. Include sarcini, obiecte, conturi, mesagerie, portofel de credite, evaluări, niveluri XP și abonamente.

## Pornire cu Docker

Necesită Docker Desktop sau Docker Engine cu Docker Compose v2.

```bash
docker compose up --build -d
```

Deschide [http://localhost:4173](http://localhost:4173). Clientul web și API-ul rulează împreună în containerul `app`; datele persistă în `.data/alaturi.json`, montat din proiect și păstrat la recrearea containerului. Există un container dedicat `db` care montează `.data` și care trebuie pornit pentru datele să fie disponibile în containerul `app`. Imaginea este construită fără conturi sau date locale. Pentru oprire:

```bash
docker compose down
```

Setările opționale se pun în `.env` (poți porni fără el). Pentru Resend sau Stripe, copiază `.env.example` în `.env` și completează valorile necesare. Nu pune `.env`, certificatele sau `.data/alaturi.json` în imagine ori într-un depozit public.

### HTTPS în producție

Pentru HTTPS automat cu Caddy, setează în `.env` un domeniu public cu DNS către server și URL-ul public:

```dotenv
DOMAIN=alaturi.exemplu.ro
APP_BASE_URL=https://alaturi.exemplu.ro
```

Deschide porturile 80 și 443 către server, apoi pornește și proxy-ul HTTPS:

```bash
docker compose --profile production up --build -d
```

Caddy obține și reînnoiește certificatul TLS automat. Aplicația rămâne accesibilă doar pe interfața locală a serverului; Caddy o accesează prin rețeaua Docker. Pentru certificate TLS proprii, montează fișierele în `certs/` și setează `TLS_KEY_PATH=/certs/server.key` și `TLS_CERT_PATH=/certs/server.crt` în `.env`.

### Date persistente și backup

Folderul `.data/` este montat din proiect, astfel încât baza deja existentă rămâne disponibilă după pornirea în Docker. Fă backup oprind mai întâi aplicația și copiind `.data/alaturi.json` într-un loc sigur. `docker compose down` păstrează datele; ștergerea manuală a fișierului `.data/alaturi.json` resetează baza și conturile.

Pentru a verifica serviciile și jurnalele:

```bash
docker compose ps
docker compose logs -f app
```

## Pornire fără Docker

Necesită Node.js 20 sau mai nou. Nu sunt necesare pachete externe.

```bash
npm start
```

Aplicația pornește la `http://localhost:4173`. La prima pornire, serverul creează `.data/alaturi.json`, baza persistentă locală. Nu publica acest fișier: conține datele conturilor și activitatea comunității. `.env` este citit automat, dacă există.

Poți explora anunțurile demonstrative fără cont. Pentru publicare, cereri, mesagerie, evaluări și portofel, creează un cont cu e-mail valid și parolă de minimum 8 caractere. Parolele sunt stocate cu scrypt; sesiunile folosesc cookie-uri HttpOnly, SameSite=Lax și Secure prin HTTPS.

## E-mail pentru resetarea parolei

Aplicația trimite linkuri unice, valabile 60 de minute, prin API-ul Resend. Copiază `.env.example` în `.env` și setează `RESEND_API_KEY`, `EMAIL_FROM` pentru un domeniu verificat și `APP_BASE_URL` la adresa HTTPS publică a aplicației. Endpointul de resetare nu dezvăluie dacă un e-mail este înregistrat. Dacă Resend nu este configurat, interfața afișează un mesaj explicit.

## Stripe și credite

Configurează Stripe în mod test înainte de producție. Creează în Stripe câte un Price pentru pachetele de 50, 120 și 250 credite și un Price recurent pentru abonamentul comunitar. Setează ID-urile în `STRIPE_PRICE_CREDITS_50`, `STRIPE_PRICE_CREDITS_120`, `STRIPE_PRICE_CREDITS_250` și `STRIPE_PRICE_SUBSCRIPTION_SUPPORTER`. Configurează și `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `APP_BASE_URL`, numele și descrierea abonamentului.

Configurează endpointul Stripe `POST /api/stripe/webhook` pentru evenimentele `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.updated` și `customer.subscription.deleted`. Creditele cumpărate sunt adăugate numai după o semnătură webhook validă și confirmarea Stripe; evenimentele repetate sunt ignorate. Abonamentul se activează și se actualizează din aceleași evenimente. Anularea este programată la finalul perioadei în Stripe.

Stripe Checkout găzduiește colectarea datelor de plată; aplicația nu stochează numere de card sau IBAN. Pentru plăți prin debitare SEPA/IBAN, activează metoda disponibilă în contul Stripe și folosește Checkout, astfel încât Stripe să colecteze și să proceseze datele bancare. Disponibilitatea metodei depinde de contul și configurația Stripe.

Fără variabilele Stripe, interfața prezintă un mesaj de configurare și nu simulează taxe sau cumpărări. Nu sunt inventate prețuri sau beneficii de abonament; suma efectivă este cea a Price-ului configurat în Stripe.

## TLS și găzduire

Poți termina TLS direct în Node setând `TLS_KEY_PATH` și `TLS_CERT_PATH`, sau la un reverse proxy HTTPS. Pentru proxy, transmite `X-Forwarded-Proto: https`, setează `APP_BASE_URL` și limitează accesul la portul intern. Baza JSON este destinată prototipurilor și unei singure instanțe; pentru mai multe instanțe, folosește PostgreSQL și backup-uri.