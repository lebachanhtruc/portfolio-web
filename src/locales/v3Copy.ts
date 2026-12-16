export type V3Lang = 'en' | 'fr' | 'vi';

export type V3ArchiveFilterId = 'all' | 'Luxury' | 'Brand' | 'Culinary' | 'Print';

export interface V3CopyDictionary {
  meta: {
    homeTitle: string;
    homeDesc: string;
    archiveTitle: string;
    archiveDesc: string;
    cvTitle: string;
    cvDesc: string;
    quoteTitle: string;
    quoteDesc: string;
    caseTitleSuffix: string;
    skipToMain: string;
  };
  header: {
    brandLabel: string;
    brandAria: string;
    role: string;
    navAria: string;
    work: string;
    profile: string;
    langAria: string;
    email: string;
  };
  hero: {
    city: string;
    availability: string;
    languages: string;
    h1Role: string;
    disciplineLine: string;
    watchReel: string;
    disciplines: string[];
    previewTitle: string;
    previewDuration: string;
    previewAria: string;
    marqueePause: string;
    marqueePlay: string;
    marqueePauseAria: string;
    marqueePlayAria: string;
    cinemaCaption: string;
    cinemaPause: string;
    cinemaPlay: string;
    cinemaSoundCta: string;
    cinemaOpenAria: string;
  };
  work: {
    title: string;
    years: string;
    allProjects: string;
    previewCountOf: string;
    openProjectPrefix: string;
  };
  archive: {
    backToWork: string;
    title: string;
    filterAria: string;
    tabs: Record<V3ArchiveFilterId, string>;
    empty: string;
  };
  caseStudy: {
    backToWork: string;
    backToArchive: string;
    metaLabels: {
      clientType: string;
      role: string;
      method: string;
      deliverables: string;
      year: string;
    };
    swatchesLabel: string;
    links: {
      cmykPdf: string;
      bilingualPdf: string;
      liveSite: string;
      figmaSystem: string;
      tokensJson: string;
      sourceCode: string;
      beforeReference: string;
    };
    slider: {
      before: string;
      after: string;
    };
    nextProject: string;
  };
  profile: {
    statement: string;
    p1: string;
    p2: string;
    cvCta: string;
    portraitAlt: string;
    portraitCaption: string;
    colDisciplinesTitle: string;
    colDisciplines: string[];
    colClientsTitle: string;
    colClients: string[];
    colDirectTitle: string;
    cvLinkLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    locationLabel: string;
  };
  footer: {
    copyright: string;
    linkedin: string;
    cv: string;
    email: string;
    city: string;
    lights: string;
    lightsAriaDark: string;
    lightsAriaLight: string;
  };
  reel: {
    title: string;
    close: string;
    chaptersAria: string;
    chapters: string[];
  };
}

export const V3_COPY: Record<V3Lang, V3CopyDictionary> = {
  en: {
    meta: {
      homeTitle: 'Truc Le | Creative & Visual Director, Montréal',
      homeDesc:
        'Ba Chanh Truc Le, Creative and Visual Director in Montréal. Selected work across luxury photography, brand systems, commercial film, and print.',
      archiveTitle: 'Archive (14) | Truc Le, Montréal',
      archiveDesc:
        'Complete 14-project archive of Truc Le in Montréal spanning luxury studio photography, brand identity, culinary campaigns, retail signage, and print.',
      cvTitle: 'Profile & CV | Ba Chanh Truc Le',
      cvDesc:
        'Career profile, capabilities, and printable CV of Ba Chanh Truc Le in Montréal across creative direction, photography, brand systems, and print.',
      quoteTitle: 'Services & Quotation | TYM Production',
      quoteDesc:
        'Commercial creative production services and interactive quotation calculator by TYM Production in Montréal and South Shore, Québec.',
      caseTitleSuffix: 'Truc Le',
      skipToMain: 'Skip to main content'
    },
    header: {
      brandLabel: 'TRUC LE',
      brandAria: 'Truc Le, return to top',
      role: 'Creative & Visual Director',
      navAria: 'Primary',
      work: 'Work',
      profile: 'Profile',
      langAria: 'Language selection',
      email: 'Email'
    },
    hero: {
      city: 'Montréal, QC',
      availability: 'Available for select roles & commissions',
      languages: 'EN · FR · VI',
      h1Role: 'Creative & Visual Director',
      disciplineLine: 'Brand systems, luxury studio photography, commercial film, and print.',
      watchReel: 'Watch Showreel ↗',
      disciplines: [
        'Art Direction',
        'Luxury & Culinary Studio',
        'Brand & Print Systems',
        'Commercial Film & Web'
      ],
      previewTitle: 'Showreel 2026',
      previewDuration: '00:46',
      previewAria: 'Showreel 2026 00:46, play full reel with sound',
      marqueePause: 'Pause',
      marqueePlay: 'Play',
      marqueePauseAria: 'Pause scrolling name banner',
      marqueePlayAria: 'Play scrolling name banner',
      cinemaCaption: 'Selected direction across luxury, hospitality, brand systems, and commercial film.',
      cinemaPause: 'Pause loop',
      cinemaPlay: 'Play loop',
      cinemaSoundCta: 'Play with sound ↗',
      cinemaOpenAria: 'Open full 2026 Showreel with sound'
    },
    work: {
      title: 'Selected Work',
      years: '2020 / 2026',
      allProjects: 'All Projects / Archive (14)',
      previewCountOf: 'of',
      openProjectPrefix: 'Open case study:'
    },
    archive: {
      backToWork: 'Back to Work',
      title: 'Archive',
      filterAria: 'Filter projects by discipline',
      tabs: {
        all: 'All',
        Luxury: 'Luxury',
        Brand: 'Brand & Web',
        Culinary: 'Culinary & Motion',
        Print: 'Print'
      },
      empty: 'No projects in this category.'
    },
    caseStudy: {
      backToWork: 'Back to Work',
      backToArchive: 'Back to Archive',
      metaLabels: {
        clientType: 'Type / Client',
        role: 'Role',
        method: 'Method',
        deliverables: 'Deliverables',
        year: 'Year'
      },
      swatchesLabel: 'Color references',
      links: {
        cmykPdf: 'Print-Ready PDF ↗',
        bilingualPdf: '10-Page Bilingual PDF ↗',
        liveSite: 'Visit Live Site ↗',
        figmaSystem: 'Open Figma System ↗',
        tokensJson: 'Design Tokens JSON ↗',
        sourceCode: 'GitHub Repository ↗',
        beforeReference: 'Original Website (Before) ↗'
      },
      slider: {
        before: 'Original',
        after: 'Final'
      },
      nextProject: 'Next Project'
    },
    profile: {
      statement: 'From Saigon to Montréal, shaping visual work built to hold up in studio, print, and motion.',
      p1: 'I left Saigon at 25 and spent nearly ten years building my craft in Montréal across commercial printmaking, luxury studio direction, and multi-site hospitality operations. Before launching my independent practice under TYM Production, I led North America product photography at LXRandCo.',
      p2: 'My work combines hands-on studio lighting, Adobe Illustrator, InDesign, Lightroom, and Photoshop with AI-directed commercial video, web prototyping, and visual QA. Every case study states its exact scope, authorship, and production method transparently.',
      cvCta: 'Full Profile & CV ↗',
      portraitAlt: 'Monochrome portrait of Ba Chanh Truc Le overlooking the city skyline',
      portraitCaption: 'Ba Chanh Truc Le · Montréal, QC',
      colDisciplinesTitle: 'Disciplines',
      colDisciplines: [
        'Creative & Art Direction',
        'Luxury & Culinary Photography',
        'Brand Identity & Print Prepress',
        'Commercial Film & Retail Signage',
        'Web Direction & Visual QA'
      ],
      colClientsTitle: 'Selected Clients & Studies',
      colClients: [
        'LXRandCo (North America)',
        'Pâtisserie Dzung',
        'Lime Griffintown & Shushu Group',
        'Imprimerie St Amand',
        'Atelier du Nord (Study)',
        'Usinage Mécanique D.M.G. (Study)'
      ],
      colDirectTitle: 'Direct & CV',
      cvLinkLabel: 'Full Profile & CV (Print PDF)',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      locationLabel: 'Montréal, QC · Open to roles & commissions'
    },
    footer: {
      copyright: '© 2026 Truc Le · TYM Production',
      linkedin: 'LinkedIn',
      cv: 'CV',
      email: 'Email',
      city: 'Montréal',
      lights: 'Lights',
      lightsAriaDark: 'Lights, switch to light mode',
      lightsAriaLight: 'Lights, switch to dark mode'
    },
    reel: {
      title: 'Showreel 2026 (00:46)',
      close: 'Close',
      chaptersAria: 'Showreel chapters',
      chapters: [
        '01 Luxury Studio',
        '02 Culinary Campaigns',
        '03 Digital Menus',
        '04 Retail Signage',
        '05 Brand & Print'
      ]
    }
  },
  fr: {
    meta: {
      homeTitle: 'Truc Le | Directeur créatif et visuel, Montréal',
      homeDesc:
        'Ba Chanh Truc Le, directeur créatif et visuel à Montréal. Projets choisis en photographie luxe, identité de marque, film commercial et prépresse.',
      archiveTitle: 'Archives (14) | Truc Le, Montréal',
      archiveDesc:
        'Archive complète de 14 projets de Truc Le à Montréal : photographie luxe, identité de marque, campagnes culinaires, affichage TV et prépresse.',
      cvTitle: 'Profil et CV | Ba Chanh Truc Le',
      cvDesc:
        'Parcours, compétences et CV imprimable de Ba Chanh Truc Le à Montréal en direction créative, photographie studio, marque et impression.',
      quoteTitle: 'Services et soumission | TYM Production',
      quoteDesc:
        'Services de production créative commerciale et calculateur de soumission par TYM Production à Montréal et sur la Rive-Sud.',
      caseTitleSuffix: 'Truc Le',
      skipToMain: 'Aller au contenu principal'
    },
    header: {
      brandLabel: 'TRUC LE',
      brandAria: 'Truc Le, retour en haut',
      role: 'Directeur créatif et visuel',
      navAria: 'Navigation principale',
      work: 'Projets',
      profile: 'Profil',
      langAria: 'Choix de la langue',
      email: 'Courriel'
    },
    hero: {
      city: 'Montréal, QC',
      availability: 'Disponible pour postes et mandats choisis',
      languages: 'FR · EN · VI',
      h1Role: 'Directeur créatif et visuel',
      disciplineLine: 'Identité de marque, studio luxe, film commercial et prépresse.',
      watchReel: 'Voir la bande démo ↗',
      disciplines: [
        'Direction artistique',
        'Studio luxe et culinaire',
        'Marque et prépresse',
        'Film commercial et web'
      ],
      previewTitle: 'Bande démo 2026',
      previewDuration: '00:46',
      previewAria: 'Bande démo 2026 00:46, lire avec le son',
      marqueePause: 'Pause',
      marqueePlay: 'Lecture',
      marqueePauseAria: 'Pause, bandeau défilant',
      marqueePlayAria: 'Lecture, bandeau défilant',
      cinemaCaption: 'Sélection de projets en luxe, restauration, identité de marque et film commercial.',
      cinemaPause: 'Mettre en pause',
      cinemaPlay: 'Relancer la boucle',
      cinemaSoundCta: 'Lire avec son ↗',
      cinemaOpenAria: 'Ouvrir la bande démo 2026 complète avec son'
    },
    work: {
      title: 'Projets choisis',
      years: '2020 / 2026',
      allProjects: 'Tous les projets / Archives (14)',
      previewCountOf: 'sur',
      openProjectPrefix: 'Ouvrir l’étude de cas :'
    },
    archive: {
      backToWork: 'Retour aux projets',
      title: 'Archives',
      filterAria: 'Filtrer les projets par discipline',
      tabs: {
        all: 'Tous',
        Luxury: 'Luxe',
        Brand: 'Marque et web',
        Culinary: 'Culinaire et mouvement',
        Print: 'Imprimé'
      },
      empty: 'Aucun projet dans cette catégorie.'
    },
    caseStudy: {
      backToWork: 'Retour aux projets',
      backToArchive: 'Retour aux archives',
      metaLabels: {
        clientType: 'Type / Client',
        role: 'Rôle',
        method: 'Méthode',
        deliverables: 'Livrables',
        year: 'Année'
      },
      swatchesLabel: 'Repères chromatiques',
      links: {
        cmykPdf: 'PDF prêt pour presse ↗',
        bilingualPdf: 'Rapport PDF bilingue 10 pages ↗',
        liveSite: 'Visiter le site en direct ↗',
        figmaSystem: 'Ouvrir le système Figma ↗',
        tokensJson: 'Jetons de design JSON ↗',
        sourceCode: 'Dépôt GitHub ↗',
        beforeReference: 'Site d’origine (Avant) ↗'
      },
      slider: {
        before: 'Original',
        after: 'Final'
      },
      nextProject: 'Projet suivant'
    },
    profile: {
      statement: 'De Saigon à Montréal, une pratique visuelle conçue pour tenir en studio, en impression et à l’écran.',
      p1: 'Arrivé au Canada à 25 ans, j’ai passé près de dix ans à bâtir mon métier à Montréal entre imprimerie commerciale, photographie studio haut de gamme et direction visuelle en restauration. Avant de fonder ma pratique indépendante avec TYM Production, j’ai dirigé l’équipe photo Amérique du Nord chez LXRandCo.',
      p2: 'Mon approche réunit l’éclairage studio et les logiciels Adobe (Illustrator, InDesign, Lightroom, Photoshop) avec la réalisation vidéo assistée par IA, le prototypage web et le contrôle qualité visuel. Chaque étude de cas précise clairement le mandat, le rôle et la méthode de production.',
      cvCta: 'Profil complet et CV ↗',
      portraitAlt: 'Portrait monochrome de Ba Chanh Truc Le surplombant la ville',
      portraitCaption: 'Ba Chanh Truc Le · Montréal, QC',
      colDisciplinesTitle: 'Disciplines',
      colDisciplines: [
        'Direction créative et artistique',
        'Photographie luxe et culinaire',
        'Identité et prépresse imprimé',
        'Film commercial et affichage TV',
        'Direction web et contrôle qualité'
      ],
      colClientsTitle: 'Clients et études choisis',
      colClients: [
        'LXRandCo (Amérique du Nord)',
        'Pâtisserie Dzung',
        'Lime Griffintown et Groupe Shushu',
        'Imprimerie St Amand',
        'Atelier du Nord (Étude)',
        'Usinage Mécanique D.M.G. (Étude)'
      ],
      colDirectTitle: 'Contact et CV',
      cvLinkLabel: 'Profil complet et CV (PDF imprimable)',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      locationLabel: 'Montréal, QC · Ouvert aux postes et mandats'
    },
    footer: {
      copyright: '© 2026 Truc Le · TYM Production',
      linkedin: 'LinkedIn',
      cv: 'CV',
      email: 'Courriel',
      city: 'Montréal',
      lights: 'Lumière',
      lightsAriaDark: 'Lumière, activer le mode clair',
      lightsAriaLight: 'Lumière, activer le mode sombre'
    },
    reel: {
      title: 'Bande démo 2026 (00:46)',
      close: 'Fermer',
      chaptersAria: 'Chapitres de la bande démo',
      chapters: [
        '01 Studio luxe',
        '02 Campagnes culinaires',
        '03 Menus numériques',
        '04 Affichage vitrine',
        '05 Marque et imprimé'
      ]
    }
  },
  vi: {
    meta: {
      homeTitle: 'Lê Bá Chánh Trực | Giám đốc sáng tạo, Montréal',
      homeDesc:
        'Lê Bá Chánh Trực, giám đốc sáng tạo và hình ảnh tại Montréal. Tuyển chọn nhiếp ảnh cao cấp, nhận diện thương hiệu, phim quảng cáo và in ấn.',
      archiveTitle: 'Lưu trữ (14) | Lê Bá Chánh Trực',
      archiveDesc:
        'Kho lưu trữ đầy đủ 14 dự án của Lê Bá Chánh Trực tại Montréal gồm nhiếp ảnh hàng hiệu, thương hiệu, ẩm thực, màn hình TV và chế bản in.',
      cvTitle: 'Hồ sơ & CV | Lê Bá Chánh Trực',
      cvDesc:
        'Hồ sơ nghề nghiệp, năng lực chuyên môn và bản CV in PDF của Lê Bá Chánh Trực tại Montréal về chỉ đạo sáng tạo, nhiếp ảnh và in ấn.',
      quoteTitle: 'Dịch vụ & Báo giá | TYM Production',
      quoteDesc:
        'Dịch vụ sản xuất hình ảnh thương mại và công cụ tính báo giá tương tác của TYM Production tại Montréal và bờ Nam Québec.',
      caseTitleSuffix: 'Trực Lê',
      skipToMain: 'Đi tới nội dung chính'
    },
    header: {
      brandLabel: 'TRUC LE',
      brandAria: 'Truc Le, quay về đầu trang',
      role: 'Giám đốc sáng tạo và hình ảnh',
      navAria: 'Điều hướng chính',
      work: 'Dự án',
      profile: 'Hồ sơ',
      langAria: 'Chọn ngôn ngữ',
      email: 'Email'
    },
    hero: {
      city: 'Montréal, QC',
      availability: 'Sẵn sàng cho vị trí chính thức và dự án chọn lọc',
      languages: 'VI · EN · FR',
      h1Role: 'Giám đốc sáng tạo và hình ảnh',
      disciplineLine: 'Hệ thống thương hiệu, nhiếp ảnh cao cấp, phim quảng cáo và in ấn.',
      watchReel: 'Xem Showreel ↗',
      disciplines: [
        'Chỉ đạo nghệ thuật',
        'Studio hàng hiệu & ẩm thực',
        'Thương hiệu & chế bản in',
        'Phim quảng cáo & web'
      ],
      previewTitle: 'Showreel 2026',
      previewDuration: '00:46',
      previewAria: 'Showreel 2026 00:46, phát toàn bộ có âm thanh',
      marqueePause: 'Tạm dừng',
      marqueePlay: 'Chạy tiếp',
      marqueePauseAria: 'Tạm dừng dải chữ chạy',
      marqueePlayAria: 'Chạy tiếp dải chữ',
      cinemaCaption: 'Tuyển chọn hình ảnh trong lĩnh vực thời trang cao cấp, ẩm thực, thương hiệu và phim quảng cáo.',
      cinemaPause: 'Tạm dừng vòng lặp',
      cinemaPlay: 'Chạy lại vòng lặp',
      cinemaSoundCta: 'Xem có âm thanh ↗',
      cinemaOpenAria: 'Mở trọn bộ Showreel 2026 có âm thanh'
    },
    work: {
      title: 'Dự án tiêu biểu',
      years: '2020 / 2026',
      allProjects: 'Tất cả dự án / Lưu trữ (14)',
      previewCountOf: 'trên',
      openProjectPrefix: 'Mở nghiên cứu dự án:'
    },
    archive: {
      backToWork: 'Quay lại dự án',
      title: 'Lưu trữ',
      filterAria: 'Lọc dự án theo lĩnh vực',
      tabs: {
        all: 'Tất cả',
        Luxury: 'Cao cấp',
        Brand: 'Thương hiệu & Web',
        Culinary: 'Ẩm thực & Chuyển động',
        Print: 'In ấn'
      },
      empty: 'Không có dự án trong mục này.'
    },
    caseStudy: {
      backToWork: 'Quay lại dự án',
      backToArchive: 'Quay lại lưu trữ',
      metaLabels: {
        clientType: 'Loại hình / Khách hàng',
        role: 'Vai trò',
        method: 'Phương pháp',
        deliverables: 'Hạng mục bàn giao',
        year: 'Năm'
      },
      swatchesLabel: 'Bảng màu tham chiếu',
      links: {
        cmykPdf: 'Tải PDF chuẩn in ↗',
        bilingualPdf: 'Đọc báo cáo PDF song ngữ 10 trang ↗',
        liveSite: 'Xem website thực tế ↗',
        figmaSystem: 'Mở hệ thống Figma ↗',
        tokensJson: 'Xem tệp Design Tokens JSON ↗',
        sourceCode: 'Mã nguồn GitHub ↗',
        beforeReference: 'Website gốc (Trước) ↗'
      },
      slider: {
        before: 'Ảnh gốc',
        after: 'Hoàn thiện'
      },
      nextProject: 'Dự án tiếp theo'
    },
    profile: {
      statement: 'Từ Sài Gòn đến Montréal, xây dựng hình ảnh vững chắc từ phòng chụp, nhà in đến màn hình.',
      p1: 'Rời Sài Gòn năm 25 tuổi, tôi có gần mười năm làm nghề tại Montréal qua xưởng in thương mại, phòng chụp thời trang cao cấp và vận hành hình ảnh cho chuỗi ẩm thực. Trước khi phát triển hoạt động độc lập cùng TYM Production, tôi phụ trách vai trò Photography Lead khu vực Bắc Mỹ tại LXRandCo.',
      p2: 'Công việc của tôi kết hợp thực hành ánh sáng studio và bộ công cụ Adobe (Illustrator, InDesign, Lightroom, Photoshop) cùng chỉ đạo sản xuất phim AI, dựng mẫu web và kiểm duyệt hình ảnh. Mỗi trang dự án đều ghi rõ phạm vi, vai trò thật và quy trình thực hiện.',
      cvCta: 'Hồ sơ đầy đủ & CV ↗',
      portraitAlt: 'Chân dung đen trắng Lê Bá Chánh Trực nhìn ra toàn cảnh thành phố',
      portraitCaption: 'Lê Bá Chánh Trực · Montréal, QC',
      colDisciplinesTitle: 'Chuyên môn',
      colDisciplines: [
        'Chỉ đạo sáng tạo & nghệ thuật',
        'Nhiếp ảnh hàng hiệu & ẩm thực',
        'Nhận diện & chế bản in ấn',
        'Phim quảng cáo & màn hình TV',
        'Định hướng web & kiểm duyệt hình ảnh'
      ],
      colClientsTitle: 'Khách hàng & dự án tiêu biểu',
      colClients: [
        'LXRandCo (Bắc Mỹ)',
        'Pâtisserie Dzung',
        'Lime Griffintown & Shushu Group',
        'Imprimerie St Amand',
        'Atelier du Nord (Nghiên cứu)',
        'Usinage Mécanique D.M.G. (Nghiên cứu)'
      ],
      colDirectTitle: 'Liên hệ & CV',
      cvLinkLabel: 'Hồ sơ đầy đủ & CV (Bản in PDF)',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      locationLabel: 'Montréal, QC · Sẵn sàng cho vị trí & dự án'
    },
    footer: {
      copyright: '© 2026 Truc Le · TYM Production',
      linkedin: 'LinkedIn',
      cv: 'CV',
      email: 'Email',
      city: 'Montréal',
      lights: 'Ánh sáng',
      lightsAriaDark: 'Ánh sáng, chuyển sang giao diện sáng',
      lightsAriaLight: 'Ánh sáng, chuyển sang giao diện tối'
    },
    reel: {
      title: 'Showreel 2026 (00:46)',
      close: 'Đóng',
      chaptersAria: 'Các phân đoạn Showreel',
      chapters: [
        '01 Studio hàng hiệu',
        '02 Chiến dịch ẩm thực',
        '03 Thực đơn số',
        '04 Màn hình cửa tiệm',
        '05 Thương hiệu & in ấn'
      ]
    }
  }
};
