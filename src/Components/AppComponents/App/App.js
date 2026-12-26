import ThemeOverride from '../ThemeCreator/ThemeOverride.js';

export default class App extends HTMLElement {
   constructor() {
      super();
      slice.attachTemplate(this);
      this._mainRouter = null;
      // Titles are not handled here: each route carries `metadata.title` in
      // routes.js and the Router applies it on every navigation (including the
      // first). That map used to live in this component, which meant a route
      // added to routes.js but forgotten here silently degraded to "Slice.js".
   }

   async init() {
      // Re-apply a custom theme saved by a previous visit to the Theme Creator.
      // It has to happen HERE rather than only inside ThemeCreator: this is the
      // shell for `/` and every `/docs*` route, so without it a saved theme
      // would silently vanish on reload everywhere except the editor itself.
      // Runs before the Navbar is built, so the navbar is themed too.
      ThemeOverride.shared().restore();

      // Crear el Navbar persistente (fuera del router)
      const currentTheme = () => slice.stylesManager?.themeManager?.currentTheme || 'LIGHT';
      const logoFor = (theme) => theme === 'DARK' ? '/images/slicejs-mark-accent.svg' : '/images/slicejs-mark-light.svg';

      const themeSelector = await slice.build('ThemeSelector');
      const navbar = await slice.build('Navbar', {
         position: 'fixed',
         variant: 'surface',
         brand: {
            src: logoFor(currentTheme()),
            text: 'Slice.js Components',
            path: '/',
            alt: 'Slice.js',
         },
         items: [
            { text: 'Home', path: '/' },
            { text: 'Components', path: '/docs' },
            // Top-level route (parser/lib/routesSync.js): it renders outside
            // this shell, so without an entry here nothing on the site links
            // to it and it is effectively unreachable.
            { text: 'Theme Creator', path: '/theme-creator' }
         ],
         actions: [themeSelector],
      });

      const syncNavLogo = (themeName) => {
         const img = navbar.querySelector('.slice_nav_brand_img, .logo_container img');
         if (img) {
            img.src = logoFor(themeName || currentTheme());
            img.width = 24;
            img.height = 28;
         }
      };
      syncNavLogo();

      this._onThemeChanged = (event) => {
         syncNavLogo(event?.detail?.themeName || event?.theme);
      };
      document.addEventListener('themeChanged', this._onThemeChanged);
      this._themeSub = slice.events?.subscribe?.('theme:change', (payload) => {
         syncNavLogo(payload?.theme || payload?.themeName);
      }, { component: this });

      // Insertar el Navbar en el contenedor específico
      const navbarContainer = this.querySelector('.app-navbar');
      navbarContainer.appendChild(navbar);

      // Crear el router principal con las vistas
      this._mainRouter = await slice.build('MultiRoute', {
         routes: [
            { path: '/', component: 'VisualLibraryHome', title: 'Slice.js - Home' },
            { path: '/docs', component: 'ComponentsPage', title: 'Components Library' },
            { path: '/docs/${section}', component: 'ComponentsPage' },
            { path: '/docs/${section}/${page}', component: 'ComponentsPage' },
            { path: '/docs/${section}/${page}/${detail}', component: 'ComponentsPage' }
         ]
      });

      // Insertar el router en el contenedor de contenido
      const contentContainer = this.querySelector('.app-content');
      contentContainer.appendChild(this._mainRouter);
   }

   update() {
     if (this._mainRouter && typeof this._mainRouter.renderIfCurrentRoute === 'function') {
       this._mainRouter.renderIfCurrentRoute();
     }
   }

   beforeDestroy() {
     if (this._onThemeChanged) {
       document.removeEventListener('themeChanged', this._onThemeChanged);
       this._onThemeChanged = null;
     }
   }
}

customElements.define('slice-app', App);
