# VikaaTech Simple – QR / NFC business page

**Ek plan:** Simple, ₹1,500, 3 saal. Google review + social links, digital menu (100 items), contact + map + WhatsApp, Dynamic QR / NFC.
**Hosting + database + login:** sab Firebase (project `vikaatech-7a6c8`). Domain Firebase Hosting se jura hona chahiye (neeche "Apna domain" dekhein).

> Ye code abhi live test nahi hua. Deploy ke baad ek test shop banakar poora flow (request → approve → QR scan → menu edit) khud check karein.

## Folder
- `index.html` company website · `app.html` owner login, dashboard, shop page `/shop/<code>`, QR redirect `/q/<code>`
- `admin.html` admin panel · `app.js` `admin.js` `index.js` scripts · `firebase.json` hosting rewrites + security headers
- `firestore.rules` database rules · `.github/workflows/deploy.yml` auto deploy (GitHub Actions)

## Live address
`https://vikaatech-7a6c8.web.app/` (Firebase Hosting). Owner login: `/app.html`, admin: `/admin`.
Is address par Google login mobile par bhi chalta hai (authorized domain pehle se hota hai).
Update karne ke liye: `firebase deploy --only hosting,firestore --project vikaatech-7a6c8` (hosting = website, firestore = rules).

## Category ke hisaab se alag page (Clinic, Salon, Gym, Coaching ...)
Shop ki **Category** se page, booking form aur dashboard apne aap badal jaate hain:
| Category | Public page | Booking | Dashboard tabs |
|---|---|---|---|
| Clinic, Dental Clinic, Hospital, Diagnostic Lab | Doctors + fee, har doctor ke saamne "Book" | Doctor chuno > din > khaali slot, patient ka naam + umar/problem. Token milta hai | Doctors, Appointments, Queue, Reports, Patients (BP, pulse, bukhar, dawai) |
| Salon, Spa / Beauty Parlour | Services + price + stylist | Kai services ek saath, stylist ke alag slots, token | Services, Bookings, Queue, Reports, Clients |
| Gym, Yoga / Dance Class | Plans & classes, "Book free trial" | Ek plan/class chuno, trainer/batch ke slots | Plans & classes, Class bookings, Reports, Members |
| Coaching Centre, Tuition, School | Courses & demo, "Book demo class" | Course/demo chuno, student ka naam, class/subject | Courses & demo, Demo bookings, Reports, Students |
| Service Provider | Services + charge, "Book a visit" | Kai services, technician ke slots | Services, Visit bookings |
| Restaurant, Retail, Hotel, Other | Menu / products, orders, delivery, UPI | (booking optional) | Info, Links, Products, Orders ... |

Zaroori: booking ke liye shop ke **plan me Booking ON** ho (Admin > Plans). Queue / Reports / Patients ke liye plan me **Token ON** bhi. Clinic aur Salon ke liye shop me Slot+Token apne aap ON ho jaata hai jab plan me Token ho. Plan me Booking OFF ho to dashboard me Doctors/Services tab dikhta hai aur likha aata hai ki plan me booking nahi hai.

## Owner email se login (doctor / shop owner)
Admin > Add shop me ya Shops > Manage > **Owner login** box me owner ka email daalein (Gmail best). Owner apne phone par `/app.html` par usi email se login kare (Google ya email+password, email verify hona chahiye) to shop apne aap uske login se jud jaati hai. Email kabhi public shop page par nahi dikhta (alag collection `ownerLinks`, sirf admin aur wahi email padh sakta hai).
- Email badalne par shop naye email ke login par chali jaati hai, purane owner ka access band.
- Ek email = ek shop. Same email dobara kisi aur shop me nahi lag sakta.
- **Rules publish karna zaroori** (`firestore.rules`), warna ye feature kaam nahi karega.

## 0. HOSTINGER par chalana (bina Firebase CLI / deploy ke)
Website files sirf Hostinger par upload hoti hain. Firebase sirf login + database ke liye hai (browser se chalta hai, deploy nahi karna).
1. Hostinger hPanel > File Manager > domain ka folder (`admin.nearmylocal.in` ka document root, aam taur par `public_html`). Purani files hata dein.
2. Ye files upload karein: `index.html app.html admin.html app.js admin.js index.js theme.css polish.css icons.svg qrcode.min.js` aur `.htaccess` (hidden file, "Show hidden files" ON karein).
3. Firebase Console (project `vikaatech-7a6c8`), sirf ye settings (ek baar):
   - Authentication > Sign-in method: **Email/Password** aur **Google** ON.
   - Authentication > Settings > Authorized domains: `admin.nearmylocal.in`, `nearmylocal.in`.
   - Firestore Database > Create database (production mode). Phir **Rules** tab me `firestore.rules` ka poora text paste karke **Publish**.
4. **Admin banana (popup ke bina):** Firebase Console > Authentication > Users > **Add user** (email + password) > jo **User UID** dikhe use copy karein. Firestore > Start collection `admins` > Document ID = wahi UID, field `ok` = true. Phir `/admin` par usi email-password se login.
5. Admin > Plans > "Add standard packages" > prices badal kar **Save plans**. Admin > Website me WhatsApp number daalein.
6. Test: `/app.html` par naya account banakar page request bhejein, admin se approve karein, owner login karke dashboard dekhein, `/shop/<code>` kholein.
Note: Google login mobile par kabhi fail ho sakta hai (browser ki restriction). Email + password hamesha chalta hai.

## 1. Ek baar ka setup (Firebase Console)
1. **Authentication > Sign-in method:** Google aur Email/Password dono ON.
2. **Authentication > Settings > Authorized domains:** `vikaatech-7a6c8.web.app`, `vikaatech-7a6c8.firebaseapp.com` aur apna domain (jab jodein).
3. **Firestore Database** banayein (production mode). Rules baad me deploy honge (step 2).
4. **Pehla admin:** site deploy hone ke baad `/admin.html` par apne account se login karein, wahan dikha **UID** copy karein. Firestore me collection `admins` banayein, Document ID = wahi UID (field kuch bhi, jaise `ok: true`). Phir page refresh.
5. Admin > **Plans** > **Save plans** (ek baar). Admin > **Website** me WhatsApp number (91XXXXXXXXXX) aur headline save karein.

### Apna domain (admin.nearmylocal.in) aur Google login
- **Sabse theek:** domain ko **Firebase Hosting** se jodein. Firebase Console > Hosting > Add custom domain > domain daalein. Jo DNS records (A / TXT) dikhein wo domain ke DNS (Hostinger DNS Zone) me daalein, purana A/CNAME record hata kar. SSL apne aap lagta hai. Phir `firebase deploy --only hosting,firestore`.
- Firebase Hosting par aate hi code apne aap domain ke apne login handler ka use karta hai (`/__/firebase/init.json` se pata lagata hai). Tab Google Cloud Console > Credentials > "Web client (auto created by Google Service)" me **Authorized redirect URI** `https://<domain>/__/auth/handler` aur **JavaScript origin** `https://<domain>` jodein.
- Firebase Console > Authentication > Settings > **Authorized domains** me domain zaroor ho.
- **Hostinger par hi rakhna ho:** sab files `public_html` me daalein, `.htaccess` bhi (ye `/shop/..`, `/q/..`, `/admin` links chalata hai). Google login wahan kabhi kabhi mobile par fail hota hai; email + password se login pakka chalta hai.
- Firebase ka default address `https://vikaatech-7a6c8.web.app` par Google login hamesha chalta hai.

## 2. Pehli baar deploy (apne computer se)
```
npm i -g firebase-tools
firebase login
firebase deploy --only hosting,firestore --project vikaatech-7a6c8
```
Site: `https://vikaatech-7a6c8.web.app`. Rules bhi isi se publish ho jate hain.

## 3. GitHub se auto deploy (safe tareeka)
1. Repo **private** rakhein. GitHub account par **2FA** ON. `main` branch protect karein (Settings > Branches: pull request zaroori).
2. Google Cloud > IAM > Service Accounts > naya `github-deploy` > JSON key banayein. Role: jitna kam ho sake (Firebase Hosting Admin + Firebase Rules Admin); na chale to hi Firebase Admin dein.
3. GitHub repo > Settings > Secrets and variables > Actions > naya secret `FIREBASE_SERVICE_ACCOUNT` = poori JSON paste. JSON kabhi code, chat ya email me na daalein.
4. Ab har `main` push par site + rules deploy hote hain (Actions tab me dekhein). Key leak ho jaye to turant Cloud me delete karke nayi banayein.

## 4. Roz ka kaam
**Nayi shop:** owner `/app.html` par signup karke page request bhejta hai → Admin > **Requests** → Page URL (code) dekhein/badlein → **Approve and publish**. Expiry 3 saal baad ki apne aap lag jati hai.

**QR / NFC (sirf Dynamic):** link hamesha `https://<aapka-site>/q/<code>`. Admin > Shops > Manage > **Dynamic QR**: Instagram / Facebook / `wa.me/91...` / review / menu PDF ka `https://` link daal kar **Save changes**. Seedha wahi khulta hai. Khali = shop ka page. Link kabhi bhi badal sakte hain, card dobara nahi chhapte. QR image **Download** karein; NFC me wahi `/q/` link likhein (Write to NFC card, Android Chrome).

**Pehle se card chhapwane hon:** har card par alag random code wala `/q/<code>` chhapwayein (jaise `/q/vk7k2m9`, 001/002 nahi). Shop milne par approve karte waqt Page URL me wahi code likhein. Jo card abhi kisi ko nahi diya, wo "page not found" dikhayega.

**Domain:** QR me jo address chhapa hai wo kabhi nahi badalta. Pakka card chhapwane se pehle apna domain Firebase Hosting me jodein (Console > Hosting > Add custom domain) aur Authorized domains me bhi daalein, phir QR usi domain par banayein. Domain ka renewal na bhoolein (3 saal ki service tabhi sachchi hai).

## 5. Admin ke paas kya control hai
- Requests: approve / reject (reason ke saath), URL aur plan chunna.
- Shops: status (active / suspended), plan, expiry date, naam, owner, mobile, WhatsApp, address, timing, map, description, category.
- **Digital menu:** items jodna, badalna (naam, price, description, photo), hatana.
- Links aur Google review (Place ID, sample reviews), Dynamic QR destination, QR download, NFC URL.
- **Logo, cover, menu poster, products + photos**: admin kisi bhi shop ke liye badal sakta hai.
- **Home delivery**: shop ki location (Google Maps link paste / lat-lng / current location) aur radius (1, 2, 3, 4, 5, 7, 10, 15, 20, 25 km ya koi bhi number) admin ya owner dono set kar sakte hain.
- **UPI ID, booking services, slot gap, weekly off, Slot+Token switch** bhi admin se.
- **Plans me features ON/OFF**: UPI, Orders, kg/gram, Home delivery, Booking, Token. Jis plan me feature ON hoga wahi shops use kar payengi. Delivery/orders chahiye to Plans me naya plan (jaise gold) banakar tick karein aur shop ka plan badlein.
- **Rules update zaroori**: `firestore.rules` dobara deploy karein (`firebase deploy --only firestore`).
- Shop delete, Plans (price, validity, limits), Website text, Logs (kisne kya badla).
- Owner apne dashboard se menu, links, logo/cover, contact, hours khud badal sakta hai. Plan, status, expiry, QR link owner nahi badal sakta (rules rokte hain).

## 6. Safety checklist
- Firebase Console > **App Check:** web app ko reCAPTCHA v3 se register karein, site key `APPCHECK_SITE_KEY` me `app.js`, `admin.js`, `index.js` me daalein, test ke baad Firestore par enforcement ON.
- Google Cloud > APIs & Services > Credentials > browser API key ko HTTP referrers tak seemit karein (`vikaatech-7a6c8.web.app/*`, apna domain).
- Authentication me password policy lagayein; sirf apne domains Authorized rakhein.
- Firestore > scheduled backups ON; Google Cloud Billing me budget alert lagayein.
- Admin login ek hi bharose wale account se; admin panel 30 min inactivity par logout ho jata hai.
- Firebase web config / API key public hoti hai, wo chhupani nahi hoti. Suraksha rules + App Check + login se aati hai.

## 7. Limits (sach)
- Firebase free plan ke daily reads/writes aur 1 GB storage limit hote hain. Chhote traffic ke liye kaafi; zyada ho to Blaze lein.
- Menu photos abhi Firestore me compress hokar save hoti hain (document 1 MB limit). 100 se zyada shops ya bhaari photos se pehle photos ko Firebase Storage me le jaana behtar hai.
- Admin ki shops list sab ek saath load karti hai; 200-300 se zyada shops par slow ho sakti hai.
- Code me kuch purane feature (orders, booking, token, reports) ke tukde bache hain par plan me hamesha OFF aur hidden hain.

## 8. Dikkat aaye to
- **Login nahi ho raha:** Sign-in method ON? Domain Authorized? Rules deploy hue? (page par error ka reason dikhta hai). WhatsApp/Instagram ke andar ke browser me Google login nahi chalta, Chrome kholein.
- **Page request nahi ja rahi:** email verify (spam dekhein), phir logout/login.
- **QR scan par page nahi:** shop `active` hai? Code sahi hai? `/q/<code>` aur Page URL same hai?
- **Admin panel khali:** `admins` me apna UID ka document banaya?
