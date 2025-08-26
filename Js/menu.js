/* =========================== [ MENU RESPONSIVO - MenuManager ] =========================== */

/* =========================== [ Classe principal do Menu ] ============================ */
class MenuManager {

    // Elementos principais do menu
    constructor() {

        this.menuToggle = null; // Botão de toggle
        this.menu = null;       // Elemento do menu
        this.isExpanded = false; // Estado do menu (aberto/fechado)
        this.init(); // Inicializa sistema

    }


    /* =========================== [ Inicialização do sistema ] =========================== */
    init() {

        // Aguarda DOM carregar antes de configurar
        if (document.readyState === 'loading') {

            document.addEventListener('DOMContentLoaded', () => this.setup());

        } else {

            this.setup();

        }

    }


    /* =========================== [ Configuração de elementos ] =========================== */
    setup() {

        // Busca elementos do DOM
        this.menuToggle = document.getElementById('menu-toggle');
        this.menu = document.getElementById('menu');

        // Validação dos elementos
        if (!this.menuToggle || !this.menu) {

            console.error('❌ Elementos do menu não encontrados');
            return;

        }

        // Configura eventos
        this.setupEvents();
        console.log('✓ Menu Manager inicializado');

    }


    /* =========================== [ Configuração de eventos ] =========================== */
    setupEvents() {

        // Toggle do menu pelo botão
        this.menuToggle.addEventListener('click', (e) => {

            e.preventDefault();
            this.toggleMenu();

        });

        // Fecha menu ao clicar fora
        document.addEventListener('click', (e) => {

            if (this.isExpanded && !this.menu.contains(e.target) && !this.menuToggle.contains(e.target)) {

                this.closeMenu();

            }

        });

        // Fecha menu ao pressionar ESC
        document.addEventListener('keydown', (e) => {

            if (e.key === 'Escape' && this.isExpanded) {

                this.closeMenu();

            }

        });

        // Fecha menu ao clicar em links do menu
        const menuLinks = this.menu.querySelectorAll('a');
        menuLinks.forEach(link => {

            link.addEventListener('click', () => {

                this.closeMenu();

            });

        });
    }


    /* =========================== [ Controle do estado do menu ] =========================== */
   
    // Alterna entre abrir/fechar menu
    toggleMenu() {

        if (this.isExpanded) {

            this.closeMenu();

        } else {

            this.openMenu();

        }

    }

    // Abre o menu e atualiza acessibilidade
    openMenu() {

        this.menu.classList.add('expanded');
        this.menuToggle.style.transform = 'none'; // Remove rotação do botão
        this.isExpanded = true;
        // Acessibilidade
        this.menuToggle.setAttribute('aria-expanded', 'true');
        this.menu.setAttribute('aria-hidden', 'false');

    }

    // Fecha o menu e atualiza acessibilidade
    closeMenu() {

        this.menu.classList.remove('expanded');
        this.menuToggle.style.transform = 'none';
        this.isExpanded = false;
        // Acessibilidade
        this.menuToggle.setAttribute('aria-expanded', 'false');
        this.menu.setAttribute('aria-hidden', 'true');

    }


    /* =========================== [ API de estado do menu ] =========================== */
    getState() {

        return {

            isExpanded: this.isExpanded,
            hasElements: !!(this.menuToggle && this.menu)

        };

    }

}


/* =========================== [ Inicialização automática ] =========================== */
const menuManager = new MenuManager();


/* =========================== [ API global para debug ] =========================== */
window.menuManager = menuManager;