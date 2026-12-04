# Vikaa Core - Final

Files: index.html (home), admin.html (admin dashboard), firestore.rules, .nojekyll
CSS aur JavaScript dono pages ke andar hain. assets folder ki zarurat nahi.

## 1. Apni details (index.html)
index.html kholkar CONTACT wali line mein apna PHONE, WHATSAPP aur EMAIL likhein.
WHATSAPP country code ke saath, + aur space ke bina (jaise 919876543210).
Isi se upar wala floating WhatsApp button aur Contact section bhi chalta hai.

## 2. Firebase (project: vikaa-82c18)
1. Authentication > Sign-in method > Google ON.
2. Authentication > Settings > Authorized domains > apna USERNAME.github.io add karein.
3. Firestore Database > Create database.
4. firestore.rules mein PUT_ADMIN_GMAIL_HERE ki jagah apna admin Gmail likhein,
   phir Firestore > Rules mein poora paste karke Publish karein.

## 3. GitHub Pages
Saari files repository ke root mein upload karein (index.html root mein ho).
Settings > Pages > Deploy from a branch > main > /root.

## 4. Use
- Admin: /admin.html par admin Gmail se login. Pehle "Default categories add karein", phir software add karein
  (naam, description, category, demo link, thumbnail image).
- Customer: Google login > naam + mobile save > Open demo.
- Dashboard: unique visitors, page visits, customers, demo clicks, enquiries, sabse zyada dekha gaya demo.

## Login na chale to
- Firebase > Authentication > Sign-in method > Google ON hona chahiye.
- Authorized domains mein USERNAME.github.io (aur custom domain) add karein.
- WhatsApp/Instagram ke andar site na kholein: Chrome ya Safari mein kholein (site khud Chrome ka button dikhati hai).
- Login fail hone par laal box mein error code dikhta hai, wahi bhej dein.


## Important: Demo / Preview only
Website par dikhaye gaye sabhi software pages sirf DEMO / PREVIEW ke liye hain. Inmein kuch features, design, sample data, integrations ya settings limited ho sakti hain. Demo mein dikhne wali kami ko final product ki kami na samjhein. Har customer ka final software uski requirements aur agreed features ke hisab se alag se develop/configure aur test kiya jayega. Delivery ke samay complete READY TO USE product diya jayega. Final features, timeline aur scope development se pehle customer ke saath confirm honge.

## 5. Home page demo thumbnails (Admin)
- Admin dashboard mein `Home page demo thumbnails` section kholein.
- Har built-in demo (Medical, Cosmetic, Bakery, Cloth, School, Clinic, Hardware, Shoe, Mobile, Custom) ke saamne image select karke `Save image` dabayein.
- Image home page ke usi demo card par sab visitors ko dikhegi. `Remove` se default icon thumbnail wapas aa jayega.
- Is feature ke liye updated `firestore.rules` ko Firebase Console > Firestore Database > Rules mein paste karke Publish karna zaroori hai. Rules mein `demoThumbnails` collection ka public read aur admin-only write rule shamil hai.
- Image JPG/PNG/WEBP ho sakti hai; admin page use automatically compress karke save karta hai. Firebase Firestore document size limit ka dhyan rakhte hue image chhoti ki jaati hai.


Demo sample-data protection: Preloaded sample records cannot be deleted or reset from the demo UI. Users can edit records and add new entries. Demo changes are stored in that visitor's own browser using localStorage and do not change other visitors' data or the delivered product. Clearing browser/site data may still erase that browser's local demo changes.


## 6. Professional sector demos (updated)
- School: `demos/school-demo.html` — dashboard, student admission, fee collection, attendance register, printable student ID card, demo role switch (Admin / Teacher / Accountant), and reports.
- Clinic: `demos/clinic-demo.html` — patient register, appointment slots, token ticket generation, queue status, consultation timer, billing, clinic setup, and reports.
- Clinic root shortcut: `clinic-demo.html`.
- Clothing, shoes, hardware, bakery, mobile and custom demos retain their existing workflows and now have separate sector color identities.
- All demo changes use browser localStorage. Demo role switching is not production authentication. Before real customer deployment, configure Firebase Auth, role permissions, database rules, privacy, backups and test each workflow.

## 7. Professional Demo Pack Update — December 2026

Nine industry demos are included: Medical Pharmacy, Cosmetic Beauty Boutique, Bakery Counter, Clothing Fashion Boutique, Shoes Footwear Store, Hardware Trade Counter, Mobile Tech Store, School ERP and Clinic OPD. The general retail demos now include a larger fictional product catalogue (15 records), add/edit flows, billing entries, reports and a demo staff login. School and Clinic sample rosters have been expanded to 15 fictional records. Medical and Cosmetic include expanded medicine/product catalogues and their existing pharmacy / beauty-boutique workflows.

Demo login for the general retail pages: `admin` / `demo123`. This is only a demonstration gate and is not secure production authentication. Medical and Cosmetic retain their own in-demo staff login workflows. School includes role preview; Clinic includes OPD/token workflow. Data remains browser-local. Do not use fictional demo records as real patient, student, or customer information.

The nine demos are separate industry previews, but a final customer deployment still requires real authentication, server-side permissions, data protection, backup, GST/tax configuration and workflow testing. These previews are not a substitute for production security or regulatory compliance.
