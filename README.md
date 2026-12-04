# 🚀 Portfolio de Roger Colls
 
Portfolio web personal de **Roger Colls Téllez**, estudiant de **Desenvolupament d'Aplicacions Web (DAW)** a La Salle de Gràcia. Hi presento qui sóc, les meves habilitats i els projectes que he desenvolupat durant la formació.
 
🌐 **Demo en directe:** [[https://tu-proyecto.vercel.app](https://tu-proyecto.vercel.app)](https://portfolio-roger-colls-lezwjq5kq-rogers-projects-a9c89994.vercel.app/)
 
---
 
## ✨ Característiques
 
- 🎨 Disseny net i responsive, adaptat a mòbil, tauleta i escriptori
- 🍔 Menú de navegació amb versió hamburguesa per a pantalles petites
- 📍 Enllaç actiu al menú segons la secció on ets (`IntersectionObserver`)
- 🎞️ Animacions d'aparició suau en fer scroll, respectant `prefers-reduced-motion`
- 🧩 Contingut organitzat en components reutilitzables d'Astro
- ♿ Etiquetes semàntiques i atributs d'accessibilitat (`aria-*`, `alt`)
## 🗂️ Seccions
 
| Secció | Contingut |
| --- | --- |
| **Inici** | Presentació, rol i disponibilitat per a pràctiques (FCT) |
| **Sobre mi** | Resum personal, hard skills, soft skills, idiomes i formació |
| **Projectes** | Travel Dashboard, JavaCar i Treball de Recerca sobre IA generativa |
| **Contacte** | Email, LinkedIn i GitHub |
 
## 🛠️ Tecnologies
 
- [Astro](https://astro.build/): framework per generar el web estàtic
- **HTML5**: estructura i semàntica
- **CSS3**: estils amb variables, Grid i Flexbox (sense llibreries)
- **JavaScript vanilla**: interaccions, sense dependències externes
- [pnpm](https://pnpm.io/): gestor de paquets
- [Vercel](https://vercel.com/): desplegament
## 📁 Estructura del projecte
 
```text
Portfolio_Roger_Colls/
├── public/
│   ├── img/
│   │   ├── tdr-ia.jpg
│   │   └── travel-dashboard.png
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.astro
│   │   ├── Contact.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   └── Projects.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── scripts/
│   │   └── main.js
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── pnpm-lock.yaml
```
 
## ⚙️ Instal·lació i ús en local
 
### Requisits
 
- [Node.js](https://nodejs.org/) (versió LTS recomanada)
- [pnpm](https://pnpm.io/installation)
### Passos
 
```bash
# 1. Clona el repositori
git clone https://github.com/rogercolls07/Portfolio_Roger_Colls.git
 
# 2. Entra a la carpeta del projecte
cd Portfolio_Roger_Colls
 
# 3. Instal·la les dependències
pnpm install
 
# 4. Arrenca el servidor de desenvolupament
pnpm dev
```
 
Obre [http://localhost:4321](http://localhost:4321) al navegador.
 
### Comandes disponibles
 
| Comanda | Acció |
| --- | --- |
| `pnpm install` | Instal·la les dependències |
| `pnpm dev` | Inicia el servidor de desenvolupament a `localhost:4321` |
| `pnpm build` | Genera el web final a la carpeta `dist/` |
| `pnpm preview` | Previsualitza en local la build abans de publicar-la |
 
## ☁️ Desplegament
 
El portfolio es desplega a **Vercel**, connectat directament amb aquest repositori de GitHub. Cada `git push` a la branca `main` genera un desplegament nou de manera automàtica.
 
Configuració utilitzada:
 
- **Build command:** `pnpm build`
- **Output directory:** `dist`
## 📌 Projectes destacats
 
- 🌍 **Travel Dashboard**: aplicació web feta amb HTML, CSS i JavaScript vanilla que consulta APIs de meteorologia i divises.
- 🚗 **JavaCar**: sistema de gestió de lloguer de vehicles en Java amb POO avançada i documentació UML.
- 🤖 **Treball de Recerca**: estudi sobre la IA generativa a l'educació, qualificat amb un 10.
## 📫 Contacte
 
- ✉️ Email: [roger.colls@gmail.com](mailto:roger.colls@gmail.com)
- 💼 LinkedIn: [Roger Colls Téllez](https://www.linkedin.com/in/roger-colls-33b5143a9/)
- 💻 GitHub: [@rogercolls07](https://github.com/rogercolls07)
---
 
Fet amb ❤️ per **Roger Colls** utilitzant Astro, HTML, CSS i JavaScript.
