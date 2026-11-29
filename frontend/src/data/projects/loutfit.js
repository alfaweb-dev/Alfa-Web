// All data for the L'Outfit project lives in this file.
export const loutfit = {
  id: "loutfit",
  year: "2026",
  duration: { fr: "Projet", en: "Project", ar: "مشروع" },

  technologies: [
    "React",
    "Vite",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
  ],

  link: "https://l-outfit.vercel.app/",
  githubUrl: "https://github.com/ALLALI-Fadoua/l-outfit",

  image: "/projects/loutfit/Loutfit-Home.png",
  logo: "/projects/Loutfit.png",

  gallery: [
    { url: "/projects/loutfit/Loutfit-Home.png", title: { fr: "Page d'accueil", en: "Homepage", ar: "الصفحة الرئيسية" } },
    { url: "/projects/loutfit/Loutfit-Products.png", title: { fr: "Catalogue des produits", en: "Product Catalog", ar: "كتالوج المنتجات" } },
    { url: "/projects/loutfit/Loutfit-Product-Details.jpeg", title: { fr: "Détails du produit", en: "Product Details", ar: "تفاصيل المنتج" } },
    { url: "/projects/loutfit/Loutfit-Favorites.jpeg", title: { fr: "Liste des favoris", en: "Favorites", ar: "المنتجات المفضلة" } },
    { url: "/projects/loutfit/Loutfit-New-Arrivals.jpeg", title: { fr: "Nouveautés", en: "New Arrivals", ar: "وصل حديثاً" } },
    { url: "/projects/loutfit/Loutfit-Sales.jpeg", title: { fr: "Promotions", en: "Special Offers", ar: "العروض والتخفيضات" } },
    { url: "/projects/loutfit/Loutfit-Categories.png", title: { fr: "Catégories de vêtements", en: "Product Categories", ar: "فئات الملابس" } },
    { url: "/projects/loutfit/Loutfit-Visual-Search.jpeg", title: { fr: "Recherche visuelle", en: "Visual Search", ar: "البحث البصري" } },
    { url: "/projects/loutfit/Loutfit-Related-Products.jpeg", title: { fr: "Produits similaires", en: "Similar Products", ar: "منتجات مشابهة" } },
    { url: "/projects/loutfit/Loutfit-Admin.jpeg", title: { fr: "Tableau de bord administrateur", en: "Admin Dashboard", ar: "لوحة تحكم الإدارة" } },
    { url: "/projects/loutfit/Loutfit-Admin-Products.jpeg", title: { fr: "Gestion des produits", en: "Product Management", ar: "إدارة المنتجات" } },
    { url: "/projects/loutfit/Loutfit-Admin-Orders.jpeg", title: { fr: "Gestion des commandes", en: "Order Management", ar: "إدارة الطلبات"}},  
  ],

  translations: {
    fr: {
      name: "L’Outfit",
      category: "Plateforme e-commerce de vêtements pour femmes",

      subtitle:
        "Une destination digitale dédiée à la mode féminine, offrant une expérience de shopping moderne, élégante et intuitive.",

      shortDescription:
        "L’Outfit est une plateforme e-commerce dédiée exclusivement à la vente de vêtements pour femmes. Le projet vise à centraliser différentes collections de mode dans un seul espace numérique, permettant aux clientes de découvrir facilement les articles, parcourir différentes catégories, consulter les détails des produits et retrouver leurs articles préférés. Avec une identité visuelle élégante et une interface moderne, L’Outfit propose une expérience de shopping organisée, accessible et agréable.",

      context:
        "Le projet L’Outfit est né d'un constat concernant les habitudes de shopping en ligne. Aujourd'hui, les clientes doivent souvent parcourir plusieurs pages Instagram, boutiques en ligne et plateformes sociales pour découvrir des vêtements, comparer les articles et trouver des produits correspondant à leurs préférences. Cette dispersion des offres peut rendre la recherche longue et peu pratique. L’Outfit a été imaginé pour répondre à ce besoin en réunissant différentes catégories de vêtements féminins au sein d'une seule plateforme digitale.",

      vision:
        "Développer une destination digitale moderne consacrée à la mode féminine, permettant aux clientes de découvrir et d'explorer facilement différentes collections de vêtements à travers une expérience de shopping élégante, fluide et structurée. L’ambition est de faire de L’Outfit un espace de référence pour la découverte de vêtements féminins en ligne.",

      objective:
        "L'objectif principal de L’Outfit est de simplifier l'expérience d'achat de vêtements féminins en proposant une plateforme centralisée qui rassemble plusieurs catégories de produits dans une interface unique. Le projet cherche également à améliorer la découverte des articles grâce à des outils de recherche, de navigation et de personnalisation de l'expérience utilisateur.",

      problem:
        "L'achat de vêtements en ligne peut devenir compliqué lorsque les produits sont dispersés sur différentes pages et boutiques. Les clientes peuvent rencontrer plusieurs difficultés :",
      
      problemDetails: [
        "Devoir consulter plusieurs boutiques et réseaux sociaux pour trouver les articles recherchés.",
        "Perdre du temps à parcourir des publications et des catalogues désorganisés.",
        "Avoir des difficultés à retrouver un produit déjà consulté.",
        "Manquer d'outils pratiques pour enregistrer les articles intéressants.",
        "Avoir du mal à découvrir de nouveaux produits dans une catégorie précise.",
        "Ne pas disposer d'un espace unique permettant de consulter différentes collections."
      ],

      solution:
        "L’Outfit propose une plateforme e-commerce centralisée qui regroupe différentes catégories de vêtements féminins dans un environnement digital moderne. Les clientes peuvent explorer les collections, consulter les informations des produits, enregistrer leurs favoris et découvrir des articles similaires. La plateforme intègre également des fonctionnalités de recherche et de découverte visuelle afin de rendre le parcours de shopping plus pratique et intuitif.",

      targetAudience: [
        "Femmes intéressées par les achats de vêtements en ligne.",
        "Clientes recherchant différentes catégories de vêtements féminins.",
        "Personnes souhaitant découvrir de nouvelles collections.",
        "Utilisatrices recherchant une expérience de shopping centralisée.",
        "Clientes souhaitant enregistrer et retrouver leurs produits favoris.",
        "Consommatrices intéressées par les nouveautés et les promotions.",
        "Boutiques et vendeurs souhaitant développer leur présence digitale."
      ],

      mainSections: [
        {
          title: "Accueil",
          description:
            "Une page d'accueil élégante présentant l'identité de L’Outfit, les collections disponibles, les nouveautés et les produits mis en avant. Elle permet aux clientes de découvrir rapidement l'univers de la boutique et d'accéder facilement aux principales catégories."
        },
        {
          title: "Catégories",
          description:
            "Un espace organisé permettant de parcourir les différentes catégories de vêtements féminins, notamment les jupes, abayas, vestes, pantalons, manteaux et robes. Cette organisation facilite la navigation et permet de trouver rapidement les articles recherchés."
        },
        {
          title: "Catalogue des produits",
          description:
            "Une interface de présentation des articles disponibles avec leurs images, noms, prix et informations essentielles. Elle permet aux clientes de parcourir les collections et de découvrir les différents produits proposés."
        },
        {
          title: "Détails du produit",
          description:
            "Une page dédiée à chaque article permettant de consulter ses images, ses informations, son prix et les autres détails disponibles avant de prendre une décision d'achat."
        },
        {
          title: "Nouveautés",
          description:
            "Une section consacrée aux derniers articles ajoutés à la plateforme, permettant aux clientes de découvrir les nouvelles collections et les produits récemment disponibles."
        },
        {
          title: "Promotions",
          description:
            "Un espace mettant en avant les articles bénéficiant de réductions et les offres promotionnelles, afin de faciliter la découverte des produits proposés à des prix avantageux."
        },
        {
          title: "Favoris",
          description:
            "Un espace personnel permettant d'enregistrer les articles préférés et de les retrouver facilement sans devoir effectuer une nouvelle recherche."
        },
        {
          title: "Recherche visuelle",
          description:
            "Une fonctionnalité de recherche basée sur les images, pensée pour faciliter la découverte de vêtements à partir d'une référence visuelle."
        },
        {
          title: "Produits similaires",
          description:
            "Une section permettant de découvrir d'autres articles appartenant à la même catégorie que le produit consulté, afin d'élargir les possibilités de découverte."
        },
        {
          title: "Administration",
          description:
            "Un espace de gestion destiné à centraliser les opérations de la boutique, notamment l'organisation des produits, des catégories, des nouveautés et des promotions."
        }
      ],

      challenges: [
        "Créer une identité visuelle élégante et cohérente avec l'univers de la mode féminine.",
        "Concevoir une interface moderne qui met en valeur les produits et leurs visuels.",
        "Organiser efficacement plusieurs catégories de vêtements.",
        "Faciliter la découverte des articles à travers une navigation intuitive.",
        "Concevoir une expérience de recherche de produits simple et pratique.",
        "Intégrer une logique de recherche visuelle basée sur les images.",
        "Mettre en place un système de favoris facile à utiliser.",
        "Proposer des produits similaires en fonction de leur catégorie.",
        "Structurer les différentes sections de la plateforme de manière cohérente.",
        "Garantir une expérience responsive sur ordinateur, tablette et mobile.",
        "Prévoir une architecture flexible permettant l'ajout de nouvelles fonctionnalités e-commerce."
      ],

      features: [
        "Plateforme e-commerce dédiée aux vêtements féminins.",
        "Catalogue de vêtements organisé par catégories.",
        "Catégorie Jupes.",
        "Catégorie Abayas.",
        "Catégorie Vestes.",
        "Catégorie Pantalons.",
        "Catégorie Manteaux.",
        "Catégorie Robes.",
        "Affichage des produits avec leurs images et informations.",
        "Pages détaillées pour les produits.",
        "Section des nouveautés.",
        "Section dédiée aux promotions et aux soldes.",
        "Système de favoris pour enregistrer les articles.",
        "Recherche de produits à partir d'une image.",
        "Affichage de produits similaires selon leur catégorie.",
        "Navigation structurée entre les différentes collections.",
        "Interface adaptée aux appareils mobiles et aux ordinateurs.",
        "Espace d'administration pour la gestion de la boutique."
      ],

      technicalApproach:
        "L’Outfit est conçu comme un projet e-commerce évolutif, avec une architecture permettant de séparer l'expérience de navigation et de shopping des fonctionnalités de gestion de la boutique. Une attention particulière est accordée à l'organisation des données produits, à la structure des catégories, à la gestion des images et à la cohérence de l'interface utilisateur. La conception technique vise à faciliter l'évolution de la plateforme et l'intégration progressive de nouvelles fonctionnalités liées au commerce électronique.",

      results: [
        "Définition d'une identité digitale propre à L’Outfit.",
        "Création d'un univers visuel élégant autour de la mode féminine.",
        "Conception d'une plateforme centralisant différentes catégories de vêtements.",
        "Structuration du parcours de découverte des produits.",
        "Mise en avant des nouveautés et des promotions.",
        "Conception d'une expérience de navigation orientée vers les besoins des clientes.",
        "Intégration d'une approche de recherche visuelle.",
        "Création d'une base de projet pouvant évoluer vers une solution e-commerce plus complète."
      ],

      growthPotential:
        "L’Outfit possède un potentiel d'évolution important dans le domaine du commerce électronique et de la mode féminine. La plateforme pourrait progressivement intégrer davantage de fonctionnalités destinées à améliorer l'expérience d'achat, notamment des outils de filtrage avancés, une gestion plus complète des commandes, des comptes clients personnalisés, des notifications et des outils d'analyse commerciale. À long terme, L’Outfit pourrait devenir une destination digitale complète regroupant différentes collections de vêtements féminins dans un environnement de shopping unifié.",

      roadmap: [
        "Amélioration des filtres par catégorie, prix et caractéristiques des produits.",
        "Recherche avancée avec plusieurs critères.",
        "Amélioration de la recherche visuelle.",
        "Création de comptes clients personnalisés.",
        "Gestion de l'historique des commandes.",
        "Développement d'un panier d'achat complet.",
        "Amélioration du processus de commande.",
        "Gestion avancée des tailles et des variantes disponibles.",
        "Suivi des commandes et des livraisons.",
        "Notifications concernant les nouveautés et les promotions.",
        "Intégration de solutions de paiement en ligne.",
        "Système d'avis et d'évaluations des produits.",
        "Statistiques de vente et tableaux de bord avancés.",
        "Outils de fidélisation des clientes."
      ],

      projectImpact:
        "L’Outfit illustre comment les technologies web peuvent améliorer la manière dont les clientes découvrent et explorent les vêtements en ligne. En regroupant différentes catégories de mode féminine dans une seule plateforme, le projet vise à réduire la dispersion des offres et à rendre la recherche de produits plus simple, organisée et accessible. Il représente également une approche de digitalisation du commerce de la mode, combinant identité visuelle, expérience utilisateur et fonctionnalités e-commerce."
    },

    en: {
      name: "L’Outfit",
      category: "Women's Fashion E-commerce Platform",

      subtitle:
        "A digital fashion destination dedicated to women's clothing, offering a modern, elegant and intuitive shopping experience.",

      shortDescription:
        "L’Outfit is an e-commerce platform exclusively dedicated to women's clothing. The project aims to bring different fashion collections together in one digital destination, allowing customers to explore clothing categories, discover new arrivals, view detailed product information and save their favorite items. With an elegant visual identity and a modern interface, L’Outfit aims to deliver an organized, accessible and enjoyable shopping experience.",

      context:
        "L’Outfit was inspired by the way people currently shop for fashion online. Customers often need to browse multiple Instagram pages, online boutiques and social media platforms to discover clothing, compare products and find items that match their preferences. This fragmented experience can make product discovery time-consuming and inconvenient. L’Outfit was designed to address this challenge by bringing different women's clothing categories together within one centralized digital platform.",

      vision:
        "Build a modern digital destination dedicated to women's fashion, where customers can easily discover and explore different clothing collections through an elegant, seamless and well-organized shopping experience. The long-term vision is to establish L’Outfit as a convenient online destination for discovering women's clothing.",

      objective:
        "The main objective of L’Outfit is to simplify women's online fashion shopping by providing a centralized platform that brings multiple clothing categories together in one place. The project also aims to improve product discovery through practical navigation, search and user experience features.",

      problem:
        "Shopping for clothing online can become inconvenient when products are scattered across different stores and social media pages. Customers may face several difficulties:",

      problemDetails: [
        "Having to visit multiple boutiques and social media accounts to find desired products.",
        "Spending time browsing unorganized posts and product catalogs.",
        "Finding it difficult to locate a previously viewed product.",
        "Lacking convenient tools to save interesting products.",
        "Struggling to discover new items within a specific category.",
        "Not having one centralized place to explore different collections."
      ],

      solution:
        "L’Outfit provides a centralized e-commerce platform that brings different women's clothing categories together in a modern digital environment. Customers can explore collections, view product information, save their favorite items and discover similar products. The platform also incorporates search and visual discovery concepts to make the shopping journey more convenient and intuitive.",

      targetAudience: [
        "Women interested in online clothing shopping.",
        "Customers looking for different women's fashion categories.",
        "People interested in discovering new fashion collections.",
        "Users seeking a centralized shopping experience.",
        "Customers who want to save and revisit favorite products.",
        "Consumers interested in new arrivals and promotional offers.",
        "Fashion boutiques and sellers looking to strengthen their digital presence."
      ],

      mainSections: [
        {
          title: "Home",
          description:
            "An elegant homepage introducing the L’Outfit identity, available collections, new arrivals and featured products. It allows customers to discover the brand's visual universe and quickly access the main shopping categories."
        },
        {
          title: "Categories",
          description:
            "An organized shopping section covering different women's clothing categories, including skirts, abayas, jackets, trousers, coats and dresses. This structure makes navigation easier and helps customers find specific products."
        },
        {
          title: "Product Catalog",
          description:
            "A product browsing interface displaying available items with their images, names, prices and essential information. Customers can explore collections and discover the products offered by the platform."
        },
        {
          title: "Product Details",
          description:
            "A dedicated page for each item, providing its images, description, price and available product information to help customers make informed shopping decisions."
        },
        {
          title: "New Arrivals",
          description:
            "A dedicated section highlighting recently added products and the latest fashion collections available on the platform."
        },
        {
          title: "Sales and Promotions",
          description:
            "A section showcasing discounted products and promotional offers, making it easier for customers to discover items available at reduced prices."
        },
        {
          title: "Favorites",
          description:
            "A personal space where customers can save their preferred products and easily revisit them without having to search again."
        },
        {
          title: "Visual Search",
          description:
            "An image-based product discovery feature designed to help customers find clothing items using a visual reference."
        },
        {
          title: "Similar Products",
          description:
            "A product discovery section displaying other items belonging to the same category as the currently viewed product, helping customers explore additional options."
        },
        {
          title: "Administration",
          description:
            "A management space designed to centralize store operations, including product organization, category management, new arrivals and promotional content."
        }
      ],

      challenges: [
        "Creating an elegant visual identity consistent with women's fashion.",
        "Designing a modern interface that highlights products and their visuals.",
        "Organizing multiple clothing categories efficiently.",
        "Making product discovery simple through intuitive navigation.",
        "Designing a convenient and accessible product search experience.",
        "Integrating an image-based visual search approach.",
        "Implementing an easy-to-use favorites system.",
        "Displaying similar products based on their categories.",
        "Structuring the platform's different sections consistently.",
        "Ensuring a responsive experience across desktop, tablet and mobile devices.",
        "Preparing a flexible architecture that can support future e-commerce features."
      ],

      features: [
        "Women's clothing e-commerce platform.",
        "Product catalog organized by categories.",
        "Skirts category.",
        "Abayas category.",
        "Jackets category.",
        "Trousers category.",
        "Coats category.",
        "Dresses category.",
        "Product images and information display.",
        "Detailed product pages.",
        "New arrivals section.",
        "Sales and promotions section.",
        "Favorites and wishlist functionality.",
        "Image-based product search.",
        "Similar product discovery based on categories.",
        "Structured navigation across collections.",
        "Responsive interface for different devices.",
        "Administration space for store management."
      ],

      technicalApproach:
        "L’Outfit is designed as an evolving e-commerce project, with an architecture that separates the shopping experience from the store management functionalities. Particular attention is given to product data organization, category structure, image management and interface consistency. The technical design aims to make the platform easier to maintain and expand while allowing new e-commerce functionalities to be introduced progressively.",

      results: [
        "Established a distinct digital identity for L’Outfit.",
        "Created an elegant visual universe dedicated to women's fashion.",
        "Designed a platform bringing multiple clothing categories together.",
        "Structured the product discovery journey.",
        "Created dedicated spaces for new arrivals and promotions.",
        "Designed a browsing experience focused on customer needs.",
        "Introduced a visual product discovery approach.",
        "Established a foundation for a more complete e-commerce solution."
      ],

      growthPotential:
        "L’Outfit has significant potential for growth within the women's fashion and e-commerce sector. The platform could progressively introduce additional features to improve the shopping experience, including advanced product filters, comprehensive order management, personalized customer accounts, notifications and business analytics tools. In the long term, L’Outfit could become a complete digital fashion destination bringing different women's clothing collections together within one unified shopping environment.",

      roadmap: [
        "Advanced filtering by category, price and product characteristics.",
        "Enhanced search with multiple criteria.",
        "Improved visual search capabilities.",
        "Personalized customer accounts.",
        "Customer order history.",
        "Complete shopping cart functionality.",
        "Improved checkout experience.",
        "Advanced size and product variant management.",
        "Order and delivery tracking.",
        "Notifications for new arrivals and promotions.",
        "Online payment integration.",
        "Product reviews and ratings.",
        "Sales analytics and advanced dashboards.",
        "Customer loyalty tools."
      ],

      projectImpact:
        "L’Outfit demonstrates how web technologies can improve the way customers discover and explore clothing online. By bringing different women's fashion categories together within one platform, the project aims to reduce the fragmentation of online shopping and make product discovery simpler, more organized and accessible. It also represents an approach to digitalizing fashion retail by combining visual identity, user experience and e-commerce concepts."
    },

    ar: {
      name: "L’Outfit",
      category: "منصة تجارة إلكترونية للملابس النسائية",

      subtitle:
        "وجهة رقمية متخصصة في الملابس النسائية، توفر تجربة تسوق عصرية وأنيقة وسهلة الاستخدام.",

      shortDescription:
        "L’Outfit هي منصة تجارة إلكترونية متخصصة حصريًا في بيع الملابس النسائية. يهدف المشروع إلى جمع مختلف مجموعات الأزياء في فضاء رقمي واحد، مما يسمح للعميلات بتصفح فئات الملابس، اكتشاف المنتجات الجديدة، الاطلاع على تفاصيل المنتجات وحفظ القطع المفضلة لديهن. ومن خلال هوية بصرية أنيقة وواجهة عصرية، تسعى L’Outfit إلى تقديم تجربة تسوق منظمة وسهلة ومريحة.",

      context:
        "جاءت فكرة مشروع L’Outfit من ملاحظة طريقة التسوق عبر الإنترنت، حيث تضطر العميلات غالبًا إلى تصفح العديد من صفحات إنستغرام والمتاجر الإلكترونية ومواقع التواصل الاجتماعي لاكتشاف الملابس ومقارنة المنتجات والعثور على القطع المناسبة لاهتماماتهن. وقد تجعل هذه التجربة المتفرقة عملية البحث طويلة وغير مريحة. لذلك تم التفكير في L’Outfit كمنصة رقمية تجمع مختلف فئات الملابس النسائية في مكان واحد.",

      vision:
        "إنشاء وجهة رقمية عصرية متخصصة في الأزياء النسائية، تسمح للعميلات باكتشاف مختلف مجموعات الملابس وتصفحها بسهولة من خلال تجربة تسوق أنيقة وسلسة ومنظمة. وتتمثل الرؤية المستقبلية في جعل L’Outfit وجهة رقمية مميزة لاكتشاف الملابس النسائية عبر الإنترنت.",

      objective:
        "يتمثل الهدف الأساسي من L’Outfit في تبسيط تجربة التسوق الإلكتروني للملابس النسائية من خلال توفير منصة موحدة تجمع عدة فئات من الملابس في مكان واحد. كما يهدف المشروع إلى تحسين عملية اكتشاف المنتجات من خلال أدوات البحث والتصفح والخصائص التي تسهل تجربة المستخدم.",

      problem:
        "قد تصبح عملية التسوق الإلكتروني للملابس صعبة عندما تكون المنتجات موزعة بين متاجر وصفحات مختلفة. ويمكن أن تواجه العميلات عدة صعوبات:",

      problemDetails: [
        "الحاجة إلى زيارة العديد من المتاجر وصفحات التواصل الاجتماعي للعثور على المنتجات المطلوبة.",
        "إضاعة الوقت في تصفح المنشورات وقوائم المنتجات غير المنظمة.",
        "صعوبة العثور مجددًا على منتج سبق الاطلاع عليه.",
        "غياب أدوات عملية لحفظ المنتجات التي تثير الاهتمام.",
        "صعوبة اكتشاف منتجات جديدة ضمن فئة معينة.",
        "عدم توفر فضاء موحد يسمح بتصفح مجموعات مختلفة من الملابس."
      ],

      solution:
        "تقدم L’Outfit منصة تجارة إلكترونية موحدة تجمع مختلف فئات الملابس النسائية ضمن بيئة رقمية عصرية. تتيح المنصة للعميلات تصفح المجموعات والاطلاع على معلومات المنتجات وحفظ القطع المفضلة واكتشاف منتجات مشابهة. كما تعتمد على مفاهيم البحث والاكتشاف البصري لتسهيل عملية التسوق وجعلها أكثر راحة وسلاسة.",

      targetAudience: [
        "النساء المهتمات بالتسوق الإلكتروني للملابس.",
        "العميلات الباحثات عن فئات متنوعة من الملابس النسائية.",
        "الأشخاص الراغبون في اكتشاف مجموعات أزياء جديدة.",
        "المستخدمات الباحثات عن تجربة تسوق موحدة.",
        "العميلات الراغبات في حفظ المنتجات المفضلة والعودة إليها.",
        "المستهلكات المهتمات بالمنتجات الجديدة والعروض الترويجية.",
        "متاجر الملابس والبائعات الراغبات في تعزيز حضورهن الرقمي."
      ],

      mainSections: [
        {
          title: "الرئيسية",
          description:
            "صفحة رئيسية أنيقة تعرض الهوية البصرية لـ L’Outfit والمجموعات المتوفرة والمنتجات الجديدة والعناصر المميزة. تسمح للعميلات باكتشاف عالم المتجر والوصول بسرعة إلى مختلف الأقسام."
        },
        {
          title: "الفئات",
          description:
            "قسم منظم يتيح تصفح مختلف فئات الملابس النسائية، مثل التنانير والعبايات والسترات والسراويل والمعاطف والفساتين. يساعد هذا التنظيم على تسهيل التصفح والعثور على المنتجات المطلوبة."
        },
        {
          title: "قائمة المنتجات",
          description:
            "واجهة تعرض المنتجات المتوفرة مع صورها وأسمائها وأسعارها ومعلوماتها الأساسية، مما يسمح للعميلات بتصفح المجموعات واكتشاف مختلف القطع."
        },
        {
          title: "تفاصيل المنتج",
          description:
            "صفحة مخصصة لكل منتج تعرض صوره ووصفه وسعره والمعلومات المتوفرة عنه، لمساعدة العميلة على الاطلاع على تفاصيل القطعة قبل اتخاذ قرار الشراء."
        },
        {
          title: "وصل حديثًا",
          description:
            "قسم مخصص لعرض أحدث المنتجات التي تمت إضافتها إلى المنصة، مما يسمح للعميلات باكتشاف آخر مجموعات الملابس والقطع الجديدة."
        },
        {
          title: "التخفيضات والعروض",
          description:
            "فضاء يعرض المنتجات التي تستفيد من التخفيضات والعروض الترويجية، لتسهيل اكتشاف القطع المتوفرة بأسعار مخفضة."
        },
        {
          title: "المفضلة",
          description:
            "مساحة شخصية تسمح بحفظ المنتجات المفضلة والعودة إليها بسهولة دون الحاجة إلى إعادة البحث عنها."
        },
        {
          title: "البحث بالصور",
          description:
            "خاصية لاكتشاف المنتجات انطلاقًا من صورة مرجعية، بهدف تسهيل العثور على الملابس من خلال البحث البصري."
        },
        {
          title: "منتجات مشابهة",
          description:
            "قسم يعرض منتجات أخرى تنتمي إلى نفس فئة المنتج الذي تتم معاينته، مما يساعد العميلة على اكتشاف خيارات إضافية."
        },
        {
          title: "الإدارة",
          description:
            "مساحة مخصصة لإدارة المتجر وتنظيم عملياته، بما في ذلك المنتجات والفئات والمنتجات الجديدة والعروض الترويجية."
        }
      ],

      challenges: [
        "إنشاء هوية بصرية أنيقة تتناسب مع عالم الأزياء النسائية.",
        "تصميم واجهة عصرية تبرز المنتجات وصورها.",
        "تنظيم عدة فئات من الملابس بطريقة فعالة.",
        "تسهيل اكتشاف المنتجات من خلال تصفح بسيط وواضح.",
        "تصميم تجربة بحث عملية وسهلة الاستخدام.",
        "دمج مفهوم البحث البصري اعتمادًا على الصور.",
        "إنشاء نظام سهل لحفظ المنتجات المفضلة.",
        "عرض منتجات مشابهة بناءً على الفئة.",
        "تنظيم مختلف أقسام المنصة بطريقة متناسقة.",
        "ضمان تجربة متجاوبة على الحاسوب واللوح الإلكتروني والهاتف.",
        "تهيئة بنية مرنة تسمح بإضافة خصائص تجارة إلكترونية مستقبلية."
      ],

      features: [
        "منصة تجارة إلكترونية متخصصة في الملابس النسائية.",
        "قائمة منتجات منظمة حسب الفئات.",
        "قسم التنانير.",
        "قسم العبايات.",
        "قسم السترات.",
        "قسم السراويل.",
        "قسم المعاطف.",
        "قسم الفساتين.",
        "عرض صور ومعلومات المنتجات.",
        "صفحات تفصيلية للمنتجات.",
        "قسم المنتجات الجديدة.",
        "قسم التخفيضات والعروض.",
        "نظام حفظ المنتجات في المفضلة.",
        "البحث عن المنتجات باستخدام الصور.",
        "اكتشاف المنتجات المشابهة حسب الفئة.",
        "تصفح منظم لمختلف المجموعات.",
        "واجهة متجاوبة مع مختلف الأجهزة.",
        "مساحة إدارة خاصة بالمتجر."
      ],

      technicalApproach:
        "تم تصميم L’Outfit كمشروع تجارة إلكترونية قابل للتطوير، مع بنية تسمح بالفصل بين تجربة التصفح والتسوق والوظائف الخاصة بإدارة المتجر. تم التركيز على تنظيم بيانات المنتجات وبنية الفئات وإدارة الصور والحفاظ على تناسق واجهة المستخدم. وتهدف المقاربة التقنية إلى تسهيل صيانة المنصة وتطويرها وإضافة خصائص جديدة مرتبطة بالتجارة الإلكترونية بشكل تدريجي.",

      results: [
        "إنشاء هوية رقمية خاصة بمشروع L’Outfit.",
        "تصميم عالم بصري أنيق مخصص للأزياء النسائية.",
        "إنشاء منصة تجمع عدة فئات من الملابس في مكان واحد.",
        "تنظيم تجربة اكتشاف المنتجات.",
        "تخصيص أقسام للمنتجات الجديدة والعروض.",
        "تصميم تجربة تصفح تتمحور حول احتياجات العميلات.",
        "اعتماد مفهوم البحث البصري عن المنتجات.",
        "إنشاء قاعدة مشروع قابلة للتطوير نحو حل تجارة إلكترونية أكثر تكاملًا."
      ],

      growthPotential:
        "تمتلك L’Outfit إمكانيات كبيرة للتطور في مجال الأزياء النسائية والتجارة الإلكترونية. يمكن للمنصة مستقبلًا دمج خصائص إضافية لتحسين تجربة التسوق، مثل الفلاتر المتقدمة وإدارة الطلبات بشكل شامل وحسابات العملاء الشخصية والإشعارات وأدوات تحليل النشاط التجاري. وعلى المدى البعيد، يمكن أن تصبح L’Outfit وجهة رقمية متكاملة تجمع مختلف مجموعات الملابس النسائية ضمن تجربة تسوق موحدة.",

      roadmap: [
        "تحسين الفلاتر حسب الفئة والسعر وخصائص المنتجات.",
        "تطوير البحث المتقدم باستخدام عدة معايير.",
        "تحسين إمكانيات البحث البصري.",
        "إنشاء حسابات شخصية للعملاء.",
        "إضافة سجل الطلبات.",
        "تطوير سلة تسوق متكاملة.",
        "تحسين عملية إتمام الطلب.",
        "إدارة متقدمة للمقاسات والخيارات المختلفة للمنتجات.",
        "تتبع الطلبات وعمليات التوصيل.",
        "إشعارات حول المنتجات الجديدة والعروض.",
        "دمج حلول الدفع الإلكتروني.",
        "إضافة تقييمات وآراء العملاء حول المنتجات.",
        "إحصائيات المبيعات ولوحات تحكم متقدمة.",
        "أدوات لتعزيز ولاء العملاء."
      ],

      projectImpact:
        "يوضح مشروع L’Outfit كيف يمكن لتقنيات الويب تحسين طريقة اكتشاف الملابس وتصفحها عبر الإنترنت. فمن خلال جمع مختلف فئات الأزياء النسائية في منصة واحدة، يسعى المشروع إلى تقليل تشتت المنتجات وجعل عملية البحث أكثر بساطة وتنظيمًا وسهولة في الوصول. كما يمثل المشروع توجهًا نحو رقمنة تجارة الأزياء من خلال الجمع بين الهوية البصرية وتجربة المستخدم ووظائف التجارة الإلكترونية."
    }
  }
};