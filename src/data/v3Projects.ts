import type { V3Lang } from '../locales/v3Copy';
import type { V3LightScrubSpec } from '../components/v3/TactileLightScrub';

export type V3Category = 'Luxury' | 'Brand' | 'Culinary' | 'Print';

export type LocalizedString = Record<V3Lang, string>;
export type LocalizedParagraphs = Record<V3Lang, [string, string]>;

export interface V3Swatch {
  hex: string;
  label: string;
}

export interface V3BeforeAfterPair {
  original: string;
  edited: string;
  beforeLabel?: LocalizedString;
  afterLabel?: LocalizedString;
  caption: LocalizedString;
}

export interface V3Plate {
  src: string;
  width: number;
  height: number;
  caption: LocalizedString;
}

export interface V3Video {
  src: string;
  poster: string;
  vertical?: boolean;
  caption: LocalizedString;
}

export interface V3Project {
  slug: string;
  legacyId: string;
  featuredOrder?: number;
  category: V3Category;
  year: string;
  previewSrc: string;
  title: LocalizedString;
  /** Strictly clean consumer-facing editorial label for Homepage / Archive rows */
  discipline: LocalizedString;
  /** Route-specific localized meta description (70-155 chars, zero telemetry) */
  metaDescription: LocalizedString;
  /** Full case-study narrative rendered strictly on /work/:slug */
  narrative: LocalizedParagraphs;
  /** Full honest provenance & metadata rendered strictly inside /work/:slug <dl> */
  clientType: LocalizedString;
  role: LocalizedString;
  method: LocalizedString;
  deliverables: LocalizedString;
  swatches: V3Swatch[];
  liveUrl?: string;
  liveUrlKind?: 'cmykPdf' | 'bilingualPdf' | 'liveSite';
  figmaUrl?: string;
  tokensUrl?: string;
  repoUrl?: string;
  sourceUrl?: string;
  heroPlate?: V3Plate;
  lightScrub?: V3LightScrubSpec;
  pairs: V3BeforeAfterPair[];
  plates: V3Plate[];
  videos: V3Video[];
}

export const V3_PROJECTS: V3Project[] = [
  /* ========================================================================
     01–06: SELECTED WORK (FEATURED ON HOMEPAGE /)
     ======================================================================== */
  {
    slug: 'atelier-du-nord',
    legacyId: 'AtelierDuNordFashion360',
    featuredOrder: 1,
    category: 'Luxury',
    year: '2026',
    previewSrc: '/Media/v3/preview-01-atelier.webp',
    title: {
      en: 'Atelier du Nord',
      fr: 'Atelier du Nord',
      vi: 'Atelier du Nord'
    },
    discipline: {
      en: 'Luxury Outerwear & Film',
      fr: 'Mode luxe et film',
      vi: 'Thời trang cao cấp và phim'
    },
    metaDescription: {
      en: 'Atelier du Nord outerwear campaign in Montréal: garment-anchored lookbook, 48-second five-act films, tactile light scrub, and 18×24 CMYK print.',
      fr: 'Campagne manteaux Atelier du Nord à Montréal : lookbook ancré sur le vêtement réel, films 48 s, lumière interactive et affiche vitrine 18×24 CMJN.',
      vi: 'Chiến dịch thời trang Atelier du Nord tại Montréal: lookbook khóa theo áo thật, phim 48 giây 5 hồi, tương tác ánh sáng và poster CMYK 18×24.'
    },
    narrative: {
      en: [
        'Working from ten home photographs of a personal espresso curly shearling jacket on a hanger (inner retail label withheld), I directed a Montréal fall-winter campaign across Old Montréal limestone daylight, indoor travertine light, 48-second five-act films, an interactive light study, and French-first storefront print.',
        'Rather than chasing fast generative volume, the real craft work sat in filtering and consistency: holding six physical tailoring details and one portrait anchor steady across every angle, rejecting over 80% of off-model variations, and carrying accurate color all the way to press-ready CMYK plates.'
      ],
      fr: [
        'À partir de dix photos maison d’une veste courte en lainage bouclé espresso sur cintre (étiquette interne retirée), j’ai dirigé une campagne automne-hiver montréalaise réunissant lumière d’hiver du Vieux-Montréal, galerie sur travertin, films de 48 secondes en cinq actes, étude lumineuse interactive et affiche vitrine.',
        'Loin de chercher le volume automatique, le travail a porté sur la cohérence : maintenir six détails tailleur réels et un portrait de référence fidèles sous chaque angle, écarter plus de 80 % des essais dérivants et tenir la couleur de l’écran jusqu’aux plaques CMJN d’imprimerie.'
      ],
      vi: [
        'Từ 10 tấm ảnh chụp chiếc áo khoác lông cừu xoăn màu nâu espresso treo tại nhà (đã giấu nhãn hãng bên trong cổ), tôi chỉ đạo trọn bộ chiến dịch thu đông Montréal trải dài từ nắng đông trên đá vôi Old Montréal, phòng trưng bày ghế đá travertine, phim 48 giây 5 hồi, khung cuộn ánh sáng trên tà áo đến áp phích cửa tiệm.',
        'Thay vì chạy theo số lượng ảnh sinh nhanh, phần việc cốt lõi nằm ở khâu gạn lọc và giữ chuẩn: khóa đúng 6 chi tiết may mặc thật cùng một gương mặt mẫu xuyên suốt mọi góc máy, loại bỏ hơn 80% bản thử lệch phom và giữ màu sắc đồng nhất từ màn hình ra tới bản in nhà in.'
      ]
    },
    clientType: {
      en: 'Independent Concept Study (Non-Commissioned)',
      fr: 'Étude de concept indépendante (non commanditée)',
      vi: 'Nghiên cứu chiến dịch độc lập (Không ủy quyền)'
    },
    role: {
      en: 'Creative Direction, Garment Fidelity Governance, Film & CMYK Prepress',
      fr: 'Direction créative, gouvernance fidélité vêtement, film et prépresse CMJN',
      vi: 'Chỉ đạo sáng tạo, kiểm định cấu trúc trang phục, dựng phim và chế bản CMYK'
    },
    method: {
      en: 'Real iPhone garment & macro anchors (10 angles, inner retail label withheld), visual direction across Google AI Studio, Google Antigravity, Google Gemini, Midjourney, Google Flow / VEO, HyperFrames, and Figma, finished in Adobe Creative Suite (Lightroom, Illustrator, and Photoshop; native DeviceCMYK PDF/X-4 with 0.250" bleed, 300 PPI, ≤ 200% TAC, 100% K small type).',
      fr: 'Ancrages vêtement réel et macro sur iPhone (10 angles, étiquette interne retirée), direction visuelle via Google AI Studio, Google Antigravity, Google Gemini, Midjourney, Google Flow / VEO, HyperFrames et Figma, finition sous Adobe Creative Suite (Lightroom, Illustrator et Photoshop ; PDF/X-4 DeviceCMYK natif avec fond perdu 0,250 po, 300 PPP, TAC ≤ 200 %, noir pur 100 % K).',
      vi: 'Khóa mỏ neo vật lý từ 10 góc ảnh iPhone chụp áo thật (giấu nhãn cổ bên trong), chỉ đạo hình ảnh qua Google AI Studio, Google Antigravity, Google Gemini, Midjourney, Google Flow / VEO, HyperFrames và Figma, hoàn thiện bằng Adobe Creative Suite (Lightroom, Illustrator và Photoshop; xuất PDF/X-4 DeviceCMYK gốc tràn lề 0.250 inch, 300 PPI, TAC ≤ 200%, chữ nhỏ 100% K).'
    },
    deliverables: {
      en: 'Editorial Hero, Before/After garment proof, 48-frame WebP light scrub, 5-plate lookbook, 48s 5-act 100% live-motion Google Flow films (16:9 & 9:16, 4K→1080p, 24fps, Rec.709, -14.0 LUFS J-cut), 5 French OQLF formats, In-Situ vitrine & monograph boards, W3C tokens JSON, 18" × 24" 300 PPI CMYK print PDF',
      fr: 'Visuel principal, comparatif Avant/Après, séquence WebP 48 images, lookbook 5 planches, films 48 s en 5 actes 100 % animés sous Google Flow (16:9 et 9:16, 4K→1080p, 24 ips, Rec.709, -14,0 LUFS coupe en J), 5 formats OQLF, planches in situ vitrine et monographie, jetons W3C JSON, affiche 18 × 24 po 300 PPP PDF/X-4 CMJN',
      vi: 'Ảnh Hero chủ đạo, đối chiếu Trước/Sau, khung cuộn ánh sáng 48 ảnh WebP, bộ lookbook 5 tấm, cặp phim 48s 5 hồi chuyển động thật trên Google Flow (16:9 và 9:16, 4K→1080p, 24fps, Rec.709, -14.0 LUFS chuyển âm J-cut), 5 ấn phẩm Pháp ngữ OQLF, 2 bảng thực địa tủ kính & monograph, W3C tokens JSON, poster 18×24 inch 300 PPI CMYK PDF/X-4'
    },
    swatches: [
      { hex: '#F2EFE9', label: 'Pierre Calcaire' },
      { hex: '#3B2E25', label: 'Lainage Espresso' },
      { hex: '#8C6B4F', label: 'Sergé Bronze' },
      { hex: '#161514', label: 'Obsidienne' }
    ],
    liveUrl: '/Media/atelier-du-nord/AtelierDuNord_WindowPoster_18x24_PrintReady_CMYK.pdf',
    liveUrlKind: 'cmykPdf',
    tokensUrl: '/Media/atelier-du-nord/atelier_du_nord_tokens.json',
    heroPlate: {
      src: '/Media/atelier-du-nord/after_limestone_hero_v2_4x5.webp',
      width: 1080,
      height: 1350,
      caption: {
        en: 'Old Montréal winter limestone hero — six physical tailoring details locked from real garment references (Δ Hue -0.2°).',
        fr: 'Visuel principal sur pierre calcaire du Vieux-Montréal — six repères tailleur verrouillés d’après le vêtement réel (Δ teinte -0,2°).',
        vi: 'Khung hình chủ đạo trên đá vôi Old Montréal — khóa chuẩn 6 chi tiết may mặc từ áo thật (lệch sắc độ -0.2°).'
      }
    },
    lightScrub: {
      frameDir: '/Media/atelier-du-nord/light-scrub-v2',
      frameCount: 48,
      posterSrc: '/Media/atelier-du-nord/light_scrub_poster_v2_4x5.webp',
      width: 600,
      height: 750,
      eyebrow: {
        en: 'Interactive Material Study · 48-Frame Sequence',
        fr: 'Étude matière interactive · Séquence de 48 images',
        vi: 'Nghiên cứu chất liệu · 48 khung'
      },
      title: {
        en: 'Raking Winter Light Across Espresso Shearling & 45° Bronze Twill',
        fr: 'Lumière rasante sur lainage bouclé espresso et sergé bronze 45°',
        vi: 'Ánh nắng đông lướt qua lông cừu espresso và lót satin chéo 45°'
      },
      hint: {
        en: 'Scroll gently, drag across the lapel, or use the slider to inspect stitch tension and weave.',
        fr: 'Faites défiler, glissez sur le revers ou utilisez le curseur pour inspecter la surpiqûre et le tissage.',
        vi: 'Cuộn trang, kéo ngang trên tà áo hoặc trượt thanh bên dưới để soi độ nổi chỉ diễu và thớ vải.'
      },
      staticToggleOn: {
        en: 'Pause to Still',
        fr: 'Passer en image fixe',
        vi: 'Xem ảnh tĩnh'
      },
      staticToggleOff: {
        en: 'Enable Light Scrub',
        fr: 'Activer le balayage',
        vi: 'Bật xoay ánh sáng'
      },
      sliderLabel: {
        en: 'Optical Camera & Light Position',
        fr: 'Position optique et lumière',
        vi: 'Góc lướt máy quay & ánh sáng'
      },
      phases: [
        {
          en: '01 / 03 · Matte 4-hole tortoiseshell horn button',
          fr: '01 / 03 · Bouton en corne mate à quatre trous',
          vi: '01 / 03 · Nút sừng mờ 4 lỗ'
        },
        {
          en: '02 / 03 · 15 mm lapel top-stitching & 45° bronze twill',
          fr: '02 / 03 · Surpiqûre 15 mm et sergé bronze à 45°',
          vi: '02 / 03 · Đường chỉ diễu 15 mm và lót satin chéo 45°'
        },
        {
          en: '03 / 03 · Dense curly espresso shearling macro weave',
          fr: '03 / 03 · Macro du lainage bouclé espresso dense',
          vi: '03 / 03 · Cận cảnh kết cấu lông cừu xoăn espresso dày'
        }
      ],
      caption: {
        en: 'Interactive Raking-Light Study · 48 WebP frames unpacked from a 1080p Google Flow macro glide (2.71 MB / 2.58 MiB total, static fallback under reduced motion).',
        fr: 'Étude interactive en lumière rasante · 48 images WebP extraites d’un travelling macro 1080p sous Google Flow (2,71 Mo / 2,58 Mio au total, mode fixe automatique si mouvement réduit).',
        vi: 'Khung tương tác xoay ánh sáng trên tà áo · 48 khung WebP giải nén từ cú máy macro 1080p trên Google Flow (tổng 2.71 MB / 2.58 MiB, tự lùi về ảnh tĩnh khi bật giảm chuyển động).'
      }
    },
    pairs: [
      {
        original: '/Media/atelier-du-nord/before_raw_home_v2_4x5.webp',
        edited: '/Media/atelier-du-nord/after_limestone_hero_v2_4x5.webp',
        beforeLabel: { en: 'Raw Home Capture', fr: 'Photo maison brute', vi: 'Ảnh gốc tại nhà' },
        afterLabel: { en: 'Old Montréal Hero', fr: 'Éditorial Vieux-Montréal', vi: 'Hero đá vôi Montréal' },
        caption: {
          en: 'Direct garment anchor comparison: raw home hanger photo vs. winter limestone daylight hero (6/6 construction details locked, Δ Hue -0.2°).',
          fr: 'Comparaison directe du vêtement : photo sur cintre à la maison contre visuel lumière d’hiver dans le Vieux-Montréal (6/6 repères verrouillés, Δ teinte -0,2°).',
          vi: 'Đối chiếu trực tiếp sản phẩm thật: ảnh chụp móc nhựa tại nhà và ảnh hero nắng đông trên đá vôi Old Montréal (khớp 6/6 mỏ neo, lệch sắc độ -0.2°).'
        }
      }
    ],
    plates: [
      {
        src: '/Media/atelier-du-nord/lookbook_02_chiaroscuro_gallery_v2_4x5.webp',
        width: 1080,
        height: 1350,
        caption: {
          en: 'Plate 01 · Sculpted chiaroscuro interior gallery on honed travertine bench (2.86:1 hair-to-concrete separation).',
          fr: 'Planche 01 · Clair-obscur sculpté en galerie intérieure sur banc de travertin adouci (détachement net sur béton minéral).',
          vi: 'Khung hình 01 · Ánh sáng Chiaroscuro tạo khối trong phòng trưng bày ghế đá travertine (độ tách tóc/tường bê tông 2.86:1).'
        }
      },
      {
        src: '/Media/atelier-du-nord/lookbook_03_rear_limestone_v2_4x5.webp',
        width: 1080,
        height: 1350,
        caption: {
          en: 'Plate 02 · Three-quarter rear study at an Old Montréal bronze archway: seamless one-piece shearling back panel and wide folded collar.',
          fr: 'Planche 02 · Étude trois-quarts dos devant un portail en bronze du Vieux-Montréal : panneau dorsal sans couture centrale et large col rabattu.',
          vi: 'Khung hình 02 · Góc ba phần tư sau lưng trước vòm cửa đồng Old Montréal: thân lưng liền một mảnh lông cừu không đường may dọc và cổ vuông gập rộng.'
        }
      },
      {
        src: '/Media/atelier-du-nord/lookbook_04_overhead_flatlay_v2_4x5.webp',
        width: 1080,
        height: 1350,
        caption: {
          en: 'Plate 03 · 90-degree overhead flat-lay on honed Montréal limestone slab with true tabletop gravity.',
          fr: 'Planche 03 · Nature morte à plat à 90° sur dalle de pierre calcaire de Montréal avec gravité réelle.',
          vi: 'Khung hình 03 · Tĩnh vật chụp vuông góc 90° trên phiến đá vôi Montréal theo đúng trọng lực mặt bàn.'
        }
      },
      {
        src: '/Media/atelier-du-nord/lookbook_05_macro_craft_v2_4x5.webp',
        width: 1080,
        height: 1350,
        caption: {
          en: 'Plate 04 · Pure optical macro: curly espresso shearling, 15 mm lapel top-stitching, matte four-hole horn button, and 45° bronze satin twill.',
          fr: 'Planche 04 · Macro optique pure : lainage bouclé espresso, surpiqûre revers 15 mm, bouton corne quatre trous et sergé bronze 45°.',
          vi: 'Khung hình 04 · Cận cảnh quang học thuần túy: lông cừu xoăn espresso, chỉ diễu ve áo 15 mm, nút sừng mờ 4 lỗ và lót satin chéo 45°.'
        }
      },
      {
        src: '/Media/atelier-du-nord/board_01_insitu_vitrine_montreal_v2.webp',
        width: 1920,
        height: 1200,
        caption: {
          en: 'Plate 05 · In-situ street vitrine installation on Rue Saint-Jacques featuring the 18"×24" French-first window poster.',
          fr: 'Planche 05 · Mise en situation en vitrine rue Saint-Jacques présentant l’affiche commerciale 18 × 24 po conforme à l’OQLF.',
          vi: 'Khung hình 05 · Phối cảnh thực địa tủ kính mặt tiền phố Saint-Jacques trưng bày áp phích thương mại 18×24 inch chuẩn Pháp ngữ Québec.'
        }
      },
      {
        src: '/Media/atelier-du-nord/board_02_insitu_monograph_spread_v2.webp',
        width: 1920,
        height: 1200,
        caption: {
          en: 'Plate 06 · Printed campaign monograph spread on honed limestone: five-format omnichannel system and 48-second five-act film contact sheet.',
          fr: 'Planche 06 · Cahier monographique imprimé sur pierre calcaire : système omnicanal en cinq formats et planche contact du film de 48 secondes.',
          vi: 'Khung hình 06 · Ấn phẩm monograph mở phẳng trên bàn đá vôi: hệ thống 5 định dạng đa kênh và bảng contact sheet phim 48 giây 5 hồi.'
        }
      }
    ],
    videos: [
      {
        src: '/Media/atelier-du-nord/atelier-du-nord-campaign-48s-16x9.mp4',
        poster: '/Media/atelier-du-nord/atelier-du-nord-48s-16x9-poster.jpg',
        caption: {
          en: 'Film 01 · 48-second five-act widescreen film built from 100% live-motion Google Flow shots (16:9, 4K→1080p Lanczos, native 24fps, 5.74 Mbps web stream, Rec.709, -14.0 LUFS acoustic J-cut).',
          fr: 'Film 01 · Film grand écran 48 s en cinq actes composé intégralement de plans animés Google Flow (16:9, 4K→1080p Lanczos, 24 ips natif, flux web 5,74 Mbit/s, Rec.709, -14,0 LUFS coupe sonore en J).',
          vi: 'Phim 01 · Bản dựng màn ảnh rộng 48 giây 5 hồi dựng trọn vẹn từ các cảnh quay chuyển động thật trên Google Flow (16:9, xuất 4K hạ chuẩn 1080p Lanczos, 24fps gốc, luồng web 5.74 Mbps, Rec.709, chuyển âm J-cut -14.0 LUFS).'
        }
      },
      {
        src: '/Media/atelier-du-nord/atelier-du-nord-campaign-48s-9x16.mp4',
        poster: '/Media/atelier-du-nord/atelier-du-nord-48s-9x16-poster.jpg',
        vertical: true,
        caption: {
          en: 'Film 02 · 48-second vertical Reels & storefront film built from 100% live-motion Google Flow shots (9:16, 4K→1080p Lanczos, native 24fps, 8.63 Mbps, Reels safe-zone titles, Rec.709, -14.0 LUFS).',
          fr: 'Film 02 · Film vertical Reels et vitrine 48 s composé intégralement de plans animés Google Flow (9:16, 4K→1080p Lanczos, 24 ips natif, 8,63 Mbit/s, titrage zone sûre, Rec.709, -14,0 LUFS).',
          vi: 'Phim 02 · Bản dựng dọc 48 giây cho Reels và màn hình cửa tiệm từ các cảnh quay chuyển động thật trên Google Flow (9:16, xuất 4K hạ chuẩn 1080p Lanczos, 24fps gốc, 8.63 Mbps, chữ vùng an toàn Reels, Rec.709, -14.0 LUFS).'
        }
      }
    ]
  },

  {
    slug: 'lxr-studio',
    legacyId: 'CaseStudyLXRStudio',
    featuredOrder: 2,
    category: 'Luxury',
    year: '2020 / 2022',
    previewSrc: '/Media/v3/preview-02-lxr.webp',
    title: {
      en: 'LXRandCo Studio',
      fr: 'Studio LXRandCo',
      vi: 'Studio LXRandCo'
    },
    discipline: {
      en: 'Luxury Studio Photography',
      fr: 'Photographie studio luxe',
      vi: 'Nhiếp ảnh studio hàng hiệu'
    },
    metaDescription: {
      en: 'In-camera luxury studio photography for LXRandCo in Montréal: 150 to 200 authenticated handbags weekly across Dior, Céline, Gucci, LV, and Hermès.',
      fr: 'Photographie studio luxe chez LXRandCo à Montréal : 150 à 200 sacs authentifiés par semaine pour Dior, Céline, Gucci, LV et Hermès.',
      vi: 'Nhiếp ảnh studio hàng hiệu tại LXRandCo Montréal: chụp 150 đến 200 túi xách kiểm định mỗi tuần cho Dior, Céline, Gucci, LV và Hermès.'
    },
    narrative: {
      en: [
        'At LXRandCo’s Montréal headquarters, maintaining exact leather grain, hardware reflection, and color fidelity across 150 to 200 authenticated pre-owned luxury pieces per week required repeatable strobe engineering and editorial discipline.',
        'Reporting directly to the COO, I earned a 33% merit raise within six months and was promoted to North America Photography Lead after fourteen months, managing two Montréal teammates, directing two US contractor photographers, and aligning visual standards with the Lead Photographer in Japan.'
      ],
      fr: [
        'Au siège social montréalais de LXRandCo, livrer 150 à 200 sacs et accessoires de luxe authentifiés par semaine exigeait un éclairage au flash constant, un rendu exact du grain de cuir et une colorimétrie uniforme sur chaque campagne.',
        'Rattaché directement à la chef de l’exploitation, j’ai obtenu une hausse au mérite de 33 % en six mois puis une promotion comme responsable photo Amérique du Nord en quatorze mois, dirigeant deux équipiers à Montréal, deux photographes aux États-Unis et l’alignement visuel avec le studio du Japon.'
      ],
      vi: [
        'Tại trụ sở chính LXRandCo ở Montréal, việc chụp và hoàn thiện 150 đến 200 túi xách và phụ kiện hàng hiệu đã kiểm định mỗi tuần đòi hỏi hệ thống đèn flash chuẩn xác, giữ nguyên bề mặt da thật và độ đồng nhất màu sắc tuyệt đối.',
        'Báo cáo trực tiếp cho COO, tôi nhận mức tăng lương 33% sau 6 tháng và được thăng chức Photography Lead khu vực Bắc Mỹ sau 14 tháng, trực tiếp quản lý 2 nhân sự tại Montréal, điều phối 2 nhiếp ảnh gia tại Mỹ và đồng bộ tiêu chuẩn hình ảnh với chi nhánh Nhật Bản.'
      ]
    },
    clientType: {
      en: 'In-House Role · LXR (LXRandCo, Inc.)',
      fr: 'Poste interne · LXR (LXRandCo, Inc.)',
      vi: 'Nhân sự chính thức · LXR (LXRandCo, Inc.)'
    },
    role: {
      en: 'Photography Lead, North America (01/2022–06/2022) & Photographer (10/2020–01/2022)',
      fr: 'Responsable photo Amérique du Nord (01/2022–06/2022) et photographe (10/2020–01/2022)',
      vi: 'Photography Lead Bắc Mỹ (01/2022–06/2022) và Nhiếp ảnh gia (10/2020–01/2022)'
    },
    method: {
      en: '100% In-Camera Studio Strobe Lighting & Batch Color QC in Adobe Lightroom and Photoshop (0% AI).',
      fr: 'Photographie 100 % en studio au flash et contrôle couleur en lot sous Adobe Lightroom et Photoshop (0 % IA).',
      vi: '100% chụp đèn flash trực tiếp tại studio và kiểm soát màu sắc hàng loạt bằng Adobe Lightroom và Photoshop (0% AI).'
    },
    deliverables: {
      en: 'Weekly lxrco.com catalog photography (150–200 SKUs/wk) & seasonal campaigns for Dior, Céline, Gucci, Louis Vuitton, Hermès, and Chanel',
      fr: 'Catalogue hebdomadaire lxrco.com (150–200 SKUs/sem.) et campagnes saisonnières Dior, Céline, Gucci, Louis Vuitton, Hermès et Chanel',
      vi: 'Ảnh danh mục hàng tuần cho lxrco.com (150–200 sản phẩm/tuần) và các chiến dịch theo mùa cho Dior, Céline, Gucci, Louis Vuitton, Hermès và Chanel'
    },
    swatches: [
      { hex: '#9E1B24', label: 'Crimson Lacquer' },
      { hex: '#274C9B', label: 'Cobalt Block' },
      { hex: '#C7A66B', label: 'Brushed Brass' },
      { hex: '#161616', label: 'Studio Black' }
    ],
    pairs: [],
    plates: [
      {
        src: '/Media/lxr-editorial/lxr-cny-dior-saddle.webp',
        width: 853,
        height: 1280,
        caption: {
          en: 'Dior Saddle · Lunar New Year studio still life (0% AI).',
          fr: 'Dior Saddle · Nature morte studio Nouvel An lunaire (0 % IA).',
          vi: 'Dior Saddle · Ảnh tĩnh vật studio dịp Tết Âm lịch (0% AI).'
        }
      },
      {
        src: '/Media/lxr-editorial/lxr-cny-lady-dior-wallet.webp',
        width: 853,
        height: 1280,
        caption: {
          en: 'Lady Dior Wallet · Lacquer red and gold hardware study.',
          fr: 'Portefeuille Lady Dior · Étude laque rouge et quincaillerie dorée.',
          vi: 'Ví Lady Dior · Nghiên cứu ánh sáng đỏ sơn mài và khóa kim loại.'
        }
      },
      {
        src: '/Media/lxr-editorial/lxr-cny-lv-murakami.webp',
        width: 1280,
        height: 1280,
        caption: {
          en: 'Louis Vuitton Multicolore · Physical set styling and specular control.',
          fr: 'Louis Vuitton Multicolore · Décor physique en studio et contrôle des reflets.',
          vi: 'Louis Vuitton Multicolore · Dựng bối cảnh thực tế và kiểm soát phản chiếu.'
        }
      },
      {
        src: '/Media/lxr-editorial/lxr-spring-celine-levitation.webp',
        width: 957,
        height: 1280,
        caption: {
          en: 'Céline Luggage · Suspended spring campaign composition.',
          fr: 'Céline Luggage · Composition suspendue pour la campagne printemps.',
          vi: 'Céline Luggage · Bố cục treo tĩnh vật cho chiến dịch mùa xuân.'
        }
      },
      {
        src: '/Media/lxr-editorial/lxr-spring-gucci-bamboo.webp',
        width: 1098,
        height: 1280,
        caption: {
          en: 'Gucci Bamboo · Architectural cobalt color-block set.',
          fr: 'Gucci Bamboo · Décor géométrique bleu cobalt.',
          vi: 'Gucci Bamboo · Bối cảnh khối màu xanh coban kiến trúc.'
        }
      },
      {
        src: '/Media/lxr-editorial/lxr-hand-lv-damier-hermes.webp',
        width: 1600,
        height: 2000,
        caption: {
          en: 'Louis Vuitton Damier & Hermès Cuff · Editorial hand study.',
          fr: 'Louis Vuitton Damier et manchette Hermès · Étude éditoriale portée.',
          vi: 'Louis Vuitton Damier và vòng tay Hermès · Khung hình cận cảnh.'
        }
      },
      {
        src: '/Media/lxr-editorial/lxr-hand-gucci-dionysus.webp',
        width: 1600,
        height: 2000,
        caption: {
          en: 'Gucci Dionysus · Suede texture and silver clasp detail.',
          fr: 'Gucci Dionysus · Détail du suède et du fermoir argenté.',
          vi: 'Gucci Dionysus · Chi tiết da lộn và khóa bạc.'
        }
      },
      {
        src: '/Media/lxr-editorial/lxr-hand-lv-graffiti.webp',
        width: 1600,
        height: 2000,
        caption: {
          en: 'Louis Vuitton Stephen Sprouse Graffiti · Archive studio portrait.',
          fr: 'Louis Vuitton Stephen Sprouse Graffiti · Portrait studio d’archive.',
          vi: 'Louis Vuitton Stephen Sprouse Graffiti · Ảnh tư liệu studio.'
        }
      }
    ],
    videos: []
  },

  {
    slug: 'usinage-dmg',
    legacyId: 'DMGAerospaceRebrand2026',
    featuredOrder: 3,
    category: 'Brand',
    year: '2026',
    previewSrc: '/Media/v3/preview-03-dmg.webp',
    title: {
      en: 'Usinage Mécanique D.M.G.',
      fr: 'Usinage Mécanique D.M.G.',
      vi: 'Usinage Mécanique D.M.G.'
    },
    discipline: {
      en: 'Brand Identity & Editorial',
      fr: 'Identité de marque et édition',
      vi: 'Nhận diện thương hiệu và ấn phẩm'
    },
    metaDescription: {
      en: 'Independent brand identity study for Usinage Mécanique D.M.G. in Montréal-Nord: custom logotype, 10-page bilingual capabilities report, and Figma system.',
      fr: 'Étude d’identité de marque pour Usinage Mécanique D.M.G. à Montréal-Nord : logotype sur mesure, rapport bilingue 10 pages et système Figma.',
      vi: 'Nghiên cứu nhận diện thương hiệu cho Usinage Mécanique D.M.G. tại Montréal-Nord: logotype đặt riêng, báo cáo song ngữ 10 trang và hệ thống Figma.'
    },
    narrative: {
      en: [
        'Usinage Mécanique D.M.G. Inc. is a 54-year-old Montréal-Nord aerospace manufacturer operating 14 CNC machines for Airbus A220 and Bombardier programs. A live audit revealed two conflicting legacy logos, low-contrast navigation, and outdated certification copy.',
        'This independent concept study unifies the brand around the bespoke Evolution M6 D·[Flight-M]·G logotype, a 12-column Swiss bilingual capabilities report, multi-format B2B trade collateral anchored in real aerospace torque-seal red (BAPS 175-005), and a structured Figma token system.'
      ],
      fr: [
        'Usinage Mécanique D.M.G. Inc. est un fabricant aérospatial établi depuis 54 ans à Montréal-Nord, exploitant 14 machines CNC pour les programmes Airbus A220 et Bombardier. Un audit réel a relevé deux logos contradictoires, une navigation à faible contraste et des mentions de certification dépassées.',
        'Cette étude de concept indépendante unifie l’identité autour du logotype sur mesure Evolution M6 D·[Flight-M]·G, d’un rapport de capacités bilingue 10 pages sur grille suisse 12 colonnes, d’imprimés B2B ancrés sur le rouge de scellement de contrôle BAPS 175-005 et d’un système Figma structuré.'
      ],
      vi: [
        'Usinage Mécanique D.M.G. Inc. là nhà máy gia công cơ khí hàng không 54 năm tại Montréal-Nord với 14 máy CNC phục vụ Airbus A220 và Bombardier. Khảo sát thực tế cho thấy doanh nghiệp đang dùng song song hai logo lệch chuẩn, giao diện web thiếu tương phản và nội dung chứng chỉ cũ.',
        'Nghiên cứu tái định vị độc lập này hợp nhất toàn bộ hệ thống bằng logotype đặt riêng Evolution M6 D·[Flight-M]·G, báo cáo năng lực song ngữ 10 trang theo lưới Thụy Sĩ 12 cột, bộ ấn phẩm B2B neo theo màu đỏ kiểm định BAPS 175-005 và hệ thống biến trên Figma.'
      ]
    },
    clientType: {
      en: 'Independent Concept Study (Non-Commissioned, Not Affiliated with Usinage Mécanique D.M.G. Inc.)',
      fr: 'Étude de concept indépendante (non commanditée, sans affiliation avec Usinage Mécanique D.M.G. Inc.)',
      vi: 'Nghiên cứu tái định vị độc lập (Không ủy quyền và không liên kết với Usinage Mécanique D.M.G. Inc.)'
    },
    role: {
      en: 'Brand Audit, Vector Identity, Bilingual Editorial Prepress & Figma System',
      fr: 'Audit de marque, identité vectorielle, prépresse éditorial bilingue et système Figma',
      vi: 'Kiểm toán thương hiệu, thiết kế logo vector, chế bản ấn phẩm song ngữ và hệ thống Figma'
    },
    method: {
      en: 'Hands-on Adobe Illustrator CMYK vector architecture (11 .AI masters, 4.2u micro-etch bridge), 10-page bilingual CMYK editorial (0.125" bleed, ≥302 PPI, OQLF FR/EN), AI-assisted Figma token system (14 variables, 12 components), and Google AI Studio industrial imagery.',
      fr: 'Architecture vectorielle CMJN sous Adobe Illustrator (11 maîtres .AI, pont de gravure 4,2 u), rapport bilingue CMJN 10 pages (fond perdu 0,125 po, ≥302 PPP, OQLF FR/EN), système Figma assisté par IA (14 variables, 12 composants) et imagerie industrielle Google AI Studio.',
      vi: 'Thiết kế vector CMYK trực tiếp bằng Adobe Illustrator (11 file .AI gốc, cầu khắc 4.2u), ấn phẩm song ngữ CMYK 10 trang (bleed 0.125 inch, ≥302 PPI, chuẩn OQLF FR/EN), hệ thống Figma hỗ trợ AI (14 biến, 12 thành phần) và hình ảnh công nghiệp Google AI Studio.'
    },
    deliverables: {
      en: 'Evolution M6 vector kit (11 CMYK .AI), 10-page FR/EN Capabilities PDF, 33"×80" PDF/X-1a trade banner, 4-slide LinkedIn carousel, bilingual 16:9 OEM deck, live Figma system',
      fr: 'Trousse vectorielle Evolution M6 (11 .AI CMJN), PDF de capacités FR/EN 10 pages, bannière 33 × 80 po PDF/X-1a, carrousel LinkedIn 4 vues, présentation OEM 16:9, fichier Figma',
      vi: 'Bộ vector Evolution M6 (11 file .AI CMYK), báo cáo năng lực PDF song ngữ 10 trang, banner 33×80 inch PDF/X-1a, LinkedIn carousel 4 khung, deck OEM 16:9 và tệp Figma sống'
    },
    swatches: [
      { hex: '#0F172A', label: 'Aerospace Slate' },
      { hex: '#D9381E', label: 'BAPS Torque Red' },
      { hex: '#E2E8F0', label: 'Machined Alloy' },
      { hex: '#111110', label: 'Carbon Black' }
    ],
    liveUrl: '/Media/dmg-rebrand/DMG_Capabilities_Report_2026_10p_Bilingual.pdf',
    liveUrlKind: 'bilingualPdf',
    figmaUrl: 'https://www.figma.com/design/faArKccBrvovOGb1Yx9YgY',
    sourceUrl: 'https://www.dmg-inc.ca/',
    pairs: [],
    plates: [
      {
        src: '/Media/dmg-rebrand/dmg-board-01-before-after-identity.webp',
        width: 1920,
        height: 1200,
        caption: {
          en: 'Board 01 · Live brand audit and Evolution M6 D·[Flight-M]·G vector identity.',
          fr: 'Planche 01 · Audit de marque réel et identité vectorielle Evolution M6 D·[Flight-M]·G.',
          vi: 'Bảng 01 · Kiểm toán nhận diện hiện tại và logotype vector Evolution M6 D·[Flight-M]·G.'
        }
      },
      {
        src: '/Media/dmg-rebrand/dmg-board-02-editorial-report-grid.webp',
        width: 1920,
        height: 1200,
        caption: {
          en: 'Board 02 · Ten-page 12-column Swiss bilingual capabilities report spreads.',
          fr: 'Planche 02 · Doubles pages du rapport de capacités bilingue sur grille suisse 12 colonnes.',
          vi: 'Bảng 02 · Các trang đôi báo cáo năng lực song ngữ 10 trang trên lưới Thụy Sĩ 12 cột.'
        }
      },
      {
        src: '/Media/dmg-rebrand/dmg-board-03-b2b-collateral-system.webp',
        width: 1920,
        height: 1200,
        caption: {
          en: 'Board 03 · Trade-show retractable banner (33"×80"), LinkedIn carousel, and 16:9 OEM deck.',
          fr: 'Planche 03 · Bannière de salon 33 × 80 po, carrousel LinkedIn et présentation OEM 16:9.',
          vi: 'Bảng 03 · Banner triển lãm 33×80 inch, bộ LinkedIn carousel và hồ sơ trình chiếu OEM 16:9.'
        }
      },
      {
        src: '/Media/dmg-rebrand/dmg-board-04-figma-tokens-web-redesign.webp',
        width: 1920,
        height: 1200,
        caption: {
          en: 'Board 04 · Figma design variables, reusable components, and WCAG-verified web direction.',
          fr: 'Planche 04 · Variables Figma, composants réutilisables et direction web vérifiée WCAG.',
          vi: 'Bảng 04 · Hệ thống biến Figma, thành phần tái sử dụng và định hướng giao diện đạt chuẩn WCAG.'
        }
      }
    ],
    videos: []
  },

  {
    slug: 'patisserie-dzung',
    legacyId: 'WebsiteDesignPatisserieDzung',
    featuredOrder: 4,
    category: 'Brand',
    year: '2026',
    previewSrc: '/Media/v3/preview-04-dzung.webp',
    title: {
      en: 'Pâtisserie Dzung',
      fr: 'Pâtisserie Dzung',
      vi: 'Pâtisserie Dzung'
    },
    discipline: {
      en: 'Brand System & Web Direction',
      fr: 'Système de marque et direction web',
      vi: 'Hệ thống thương hiệu và định hướng web'
    },
    metaDescription: {
      en: 'Zero-to-one brand system, seasonal posters, packaging QR, and four-language storefront direction for Pâtisserie Dzung in Brossard (4.9 stars, 127 reviews).',
      fr: 'Système de marque, affiches saisonnières, QR emballage et direction web 4 langues pour Pâtisserie Dzung à Brossard (4,9 étoiles, 127 avis).',
      vi: 'Xây dựng hệ thống thương hiệu, poster mùa lễ, mã QR bao bì và định hướng web 4 ngôn ngữ cho Pâtisserie Dzung tại Brossard (4.9 sao, 127 đánh giá).'
    },
    narrative: {
      en: [
        'Built from zero for a Brossard bakery and Vietnamese street-food storefront, this commission spans brand guidelines, seasonal print and 4K window TV posters, offline-to-online packaging QR journeys (/goi-bo), and a four-language ordering website.',
        'By aligning physical counter posters with local Google SEO, Instagram Business, GA4 Consent Mode v2, Microsoft Clarity heatmaps, and a 50/50 Hero CTA experiment under Québec Law 25, the storefront grew to 4.9★ across 127 Google reviews with 74.2% GA4 engagement.'
      ],
      fr: [
        'Bâti de zéro pour une pâtisserie et cuisine de rue vietnamienne à Brossard, ce mandat couvre la charte graphique, les affiches imprimées et TV vitrine 4K, le parcours QR sur emballage (/goi-bo) et un site vitrine en quatre langues.',
        'En reliant les visuels en boutique au référencement local Google, à Instagram Business, à GA4 Consent Mode v2, à Microsoft Clarity et à un test A/B 50/50 conforme à la Loi 25, l’établissement a atteint 4,9★ sur 127 avis Google et 74,2 % d’engagement GA4.'
      ],
      vi: [
        'Xây dựng từ con số 0 cho tiệm bánh và ẩm thực đường phố Việt Nam tại Brossard, dự án bao trọn bộ nhận diện thương hiệu, poster in ấn và màn hình TV 4K tại tiệm, hành trình QR trên bao bì (/goi-bo) cùng website 4 ngôn ngữ.',
        'Nhờ kết nối chặt chẽ giữa hình ảnh tại quầy với Google SEO địa phương, Instagram Business, GA4 Consent Mode v2, bản đồ nhiệt Microsoft Clarity và thử nghiệm A/B 50/50 chuẩn Luật 25 Québec, cửa tiệm đạt 4.9★ với 127 đánh giá Google và tỷ lệ tương tác GA4 đạt 74.2%.'
      ]
    },
    clientType: {
      en: 'Client Commission · Pâtisserie Dzung (Brossard, QC)',
      fr: 'Mandat client · Pâtisserie Dzung (Brossard, QC)',
      vi: 'Dự án khách hàng · Pâtisserie Dzung (Brossard, QC)'
    },
    role: {
      en: 'Creative Direction, Brand System, Print/QR & Visual QA (Non-Coder)',
      fr: 'Direction créative, système de marque, imprimé/QR et contrôle qualité visuel (non-codeur)',
      vi: 'Chỉ đạo sáng tạo, hệ thống thương hiệu, in ấn/QR và kiểm duyệt giao diện (Non-Coder)'
    },
    method: {
      en: 'Hands-on brand kit, photography, and bilingual posters (Illustrator, InDesign, Lightroom, Photoshop); AI-assisted Figma specification (49 variables, 9 Auto-Layout families) and AI-directed 4-language web prototyping & visual QA via Google AI Studio and Google Antigravity.',
      fr: 'Charte graphique, photographie et affiches bilingues (Illustrator, InDesign, Lightroom, Photoshop) ; spécification Figma assistée par IA (49 variables, 9 familles Auto-Layout) et prototypage web 4 langues dirigé par IA avec contrôle qualité visuel via Google AI Studio et Google Antigravity.',
      vi: 'Trực tiếp thiết kế bộ nhận diện, chụp ảnh và poster song ngữ (Illustrator, InDesign, Lightroom, Photoshop); dựng đặc tả Figma hỗ trợ AI (49 biến, 9 nhóm Auto-Layout) cùng chỉ đạo dựng web 4 ngôn ngữ và kiểm duyệt QA qua Google AI Studio và Google Antigravity.'
    },
    deliverables: {
      en: 'Franco-Saigon brand guidelines, 4K TV QR posters, seasonal 4:5/9:16 posters, O2O QR (/goi-bo), 41-dish 4-language website, Figma spec, GA4/Clarity CRO & 4.9★ GBP (127 reviews)',
      fr: 'Guide de marque Franco-Saigon, affiches TV 4K QR, affiches saisonnières 4:5/9:16, QR emballage (/goi-bo), site 41 plats 4 langues, spec Figma, CRO GA4/Clarity et fiche Google 4,9★ (127 avis)',
      vi: 'Bộ quy chuẩn thương hiệu Franco-Saigon, poster TV 4K QR, poster mùa lễ 4:5/9:16, QR bao bì (/goi-bo), website 41 món 4 ngôn ngữ, đặc tả Figma, đo lường GA4/Clarity và hồ sơ Google 4.9★ (127 đánh giá)'
    },
    swatches: [
      { hex: '#1D3C34', label: 'Saigon Jade' },
      { hex: '#C69749', label: 'Warm Brass' },
      { hex: '#F6F1E7', label: 'Rice Paper' },
      { hex: '#2B2118', label: 'Roast Espresso' }
    ],
    liveUrl: 'https://www.patisseriedzung.ca/',
    liveUrlKind: 'liveSite',
    figmaUrl: 'https://www.figma.com/design/9UvKtvpz1mI8no9taz9pFj',
    repoUrl: 'https://github.com/lebachanhtruc/patisserie-dzung',
    pairs: [],
    plates: [
      {
        src: '/Media/quote-showcase/patisserie-dzung-brand-system-2026.webp',
        width: 1920,
        height: 1200,
        caption: {
          en: 'Plate 01 · Brand system board, typography rules, and live 4K storefront TV posters.',
          fr: 'Planche 01 · Système de marque, règles typographiques et affiches TV vitrine 4K.',
          vi: 'Khung hình 01 · Bảng hệ thống thương hiệu, quy chuẩn chữ và poster TV 4K tại tiệm.'
        }
      },
      {
        src: '/Media/quote-showcase/patisserie-dzung-home.jpg',
        width: 1280,
        height: 800,
        caption: {
          en: 'Plate 02 · Four-language storefront homepage (FR / EN / VI / ZH).',
          fr: 'Planche 02 · Page d’accueil quatre langues (FR / EN / VI / ZH).',
          vi: 'Khung hình 02 · Trang chủ cửa hàng bốn ngôn ngữ (FR / EN / VI / ZH).'
        }
      },
      {
        src: '/Media/quote-showcase/patisserie-dzung-menu.jpg',
        width: 1280,
        height: 800,
        caption: {
          en: 'Plate 03 · 41-dish interactive menu catalog with allergen filters and static SEO routes.',
          fr: 'Planche 03 · Catalogue interactif de 41 plats avec filtres allergènes et routes SEO statiques.',
          vi: 'Khung hình 03 · Thực đơn tương tác 41 món có bộ lọc dị ứng và đường dẫn SEO tĩnh.'
        }
      },
      {
        src: '/Media/quote-showcase/patisserie-dzung-catering.jpg',
        width: 1280,
        height: 800,
        caption: {
          en: 'Plate 04 · Catering trays and one-tap order flow.',
          fr: 'Planche 04 · Plateaux traiteur et parcours de commande rapide.',
          vi: 'Khung hình 04 · Dịch vụ đặt tiệc và luồng đặt hàng nhanh.'
        }
      },
      {
        src: '/Media/quote-showcase/patisserie-dzung-instagram.jpg',
        width: 1280,
        height: 800,
        caption: {
          en: 'Plate 05 · Instagram Business visual grid and bilingual Reels cadence (@patisseriedzung).',
          fr: 'Planche 05 · Grille visuelle Instagram Business et rythme de Reels bilingues (@patisseriedzung).',
          vi: 'Khung hình 05 · Bố cục lưới Instagram Business và nhịp đăng Reels song ngữ (@patisseriedzung).'
        }
      }
    ],
    videos: []
  },

  {
    slug: 'lime-shushu',
    legacyId: 'CaseStudyLimeGriffintown',
    featuredOrder: 5,
    category: 'Culinary',
    year: '2022 / 2026',
    previewSrc: '/Media/v3/preview-05-culinary.webp',
    title: {
      en: 'Lime & Shushu Culinary',
      fr: 'Lime et Shushu Culinaire',
      vi: 'Lime & Shushu Ẩm Thực'
    },
    discipline: {
      en: 'Culinary Direction & Campaigns',
      fr: 'Direction culinaire et campagnes',
      vi: 'Chỉ đạo ẩm thực và chiến dịch'
    },
    metaDescription: {
      en: 'On-site culinary photography and campaign art direction for Lime Griffintown and Shushu Group in Montréal, driving +12% year-over-year digital orders.',
      fr: 'Photographie culinaire sur place et campagnes pour Lime Griffintown et Groupe Shushu à Montréal, contribuant à +12 % de commandes numériques.',
      vi: 'Nhiếp ảnh ẩm thực tại quán và chỉ đạo hình ảnh chiến dịch cho Lime Griffintown và Shushu Group tại Montréal, tăng +12% đơn hàng số theo năm.'
    },
    narrative: {
      en: [
        'Across multi-site Montréal hospitality operations generating roughly $2.3M annually and over 20,500 orders, signature Vietnamese dishes needed unmistakable appetite appeal across Uber Eats thumbnails, printed menus, and seasonal social campaigns.',
        'Every dish was photographed live on-site in Griffintown with controlled studio lighting, then paired with non-destructive editorial set compositing that kept 100% of real plated ingredients intact. The broader visual overhaul contributed to +12% year-over-year digital booked orders.'
      ],
      fr: [
        'Au sein d’opérations de restauration multi-sites à Montréal générant environ 2,3 M$ par an et plus de 20 500 commandes, les plats signatures vietnamiens devaient se démarquer autant sur Uber Eats qu’en menu imprimé et sur les réseaux sociaux.',
        'Chaque assiette a été photographiée sur place dans Griffintown au flash contrôlé, puis harmonisée par compositing d’éclairage sans altérer aucun ingrédient réel. Cette refonte visuelle globale a contribué à une hausse de +12 % a/a des commandes numériques.'
      ],
      vi: [
        'Trong quy mô vận hành chuỗi nhà hàng tại Montréal đạt doanh thu khoảng 2,3 triệu CAD mỗi năm với hơn 20.500 đơn hàng, các món Việt đặc trưng cần tạo sức hút rõ ràng trên Uber Eats, thực đơn tại bàn và chiến dịch mạng xã hội.',
        'Mọi món ăn đều được chụp thực tế tại Griffintown với ánh sáng đèn kiểm soát chặt, sau đó kết hợp tinh chỉnh bối cảnh và ánh sáng mà vẫn giữ nguyên 100% nguyên liệu thật trên đĩa. Đợt đồng bộ hình ảnh góp phần thúc đẩy +12% đơn đặt hàng số theo năm.'
      ]
    },
    clientType: {
      en: 'In-House Visual Lead · Lime Griffintown & Shushu Group',
      fr: 'Direction visuelle interne · Lime Griffintown et Groupe Shushu',
      vi: 'Phụ trách hình ảnh nội bộ · Lime Griffintown & Shushu Group'
    },
    role: {
      en: 'Operations Manager & In-House Visual Lead (Photo, Print & Digital Growth)',
      fr: 'Gestionnaire des opérations et direction visuelle interne (photo, imprimé et croissance)',
      vi: 'Quản lý vận hành kiêm phụ trách hình ảnh nội bộ (nhiếp ảnh, in ấn và tăng trưởng số)'
    },
    method: {
      en: 'On-site food styling and strobe photography (Adobe Lightroom & Photoshop) combined with controlled AI backdrop and lighting compositing preserving 100% real plated food.',
      fr: 'Stylisme culinaire et prise de vue au flash sur place (Adobe Lightroom et Photoshop) combinés à un compositing IA d’éclairage et de décor préservant 100 % du plat réel.',
      vi: 'Sắp đặt món ăn và chụp flash trực tiếp tại nhà hàng (Adobe Lightroom & Photoshop) kết hợp ghép ánh sáng và phông nền AI giữ nguyên 100% món ăn thật.'
    },
    deliverables: {
      en: 'Before/After key visuals, signature dish campaign posters, Uber Eats thumbnail library, dine-in menu photography (+12% YoY digital booked orders)',
      fr: 'Visuels Avant/Après, affiches plats signatures, banque de vignettes Uber Eats et photographie de menu en salle (+12 % a/a commandes numériques)',
      vi: 'Bộ đối chiếu Trước/Sau, poster món đặc trưng, thư viện ảnh giao hàng Uber Eats và bộ ảnh thực đơn tại quán (+12% YoY đơn hàng số)'
    },
    swatches: [
      { hex: '#23211E', label: 'Cast Iron' },
      { hex: '#C45A28', label: 'Chili Glaze' },
      { hex: '#5E7443', label: 'Fresh Herb' },
      { hex: '#EFECE6', label: 'Stoneware' }
    ],
    pairs: [
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 6 - food photography and ai poster create/2023 Dec 14 - Chup hinh do an Lime8675.jpg',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 6 - food photography and ai poster create/2023_Dec_14_-_Chup_202607251210.jpeg',
        beforeLabel: { en: 'On-Site Shoot', fr: 'Prise sur place', vi: 'Ảnh chụp tại quán' },
        afterLabel: { en: 'Campaign Poster', fr: 'Affiche campagne', vi: 'Poster chiến dịch' },
        caption: {
          en: 'Comparison 01 · Real restaurant plate retained 1:1 with atmospheric lighting and graphic framing.',
          fr: 'Comparatif 01 · Assiette réelle conservée à l’identique avec éclairage éditorial et cadre graphique.',
          vi: 'Đối chiếu 01 · Giữ nguyên 1:1 đĩa thức ăn thật kết hợp ánh sáng và bố cục poster.'
        }
      },
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 6 - food photography and ai poster create/2023 Dec 14 - Chup hinh do an Lime8785.jpg',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 6 - food photography and ai poster create/2023_Dec_14_-_Chup_202607251213.jpeg',
        beforeLabel: { en: 'On-Site Shoot', fr: 'Prise sur place', vi: 'Ảnh chụp tại quán' },
        afterLabel: { en: 'Campaign Poster', fr: 'Affiche campagne', vi: 'Poster chiến dịch' },
        caption: {
          en: 'Comparison 02 · Signature Griffintown dish elevated for vertical social and window display.',
          fr: 'Comparatif 02 · Plat signature de Griffintown adapté aux réseaux sociaux et écrans vitrine.',
          vi: 'Đối chiếu 02 · Món đặc trưng Griffintown được nâng tầm cho mạng xã hội và màn hình cửa tiệm.'
        }
      }
    ],
    plates: [
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 6 - food photography and ai poster create/I_want_to_2k_202512192022.jpeg',
        width: 714,
        height: 1280,
        caption: {
          en: 'Plate 01 · Lime Griffintown signature dish campaign visual.',
          fr: 'Planche 01 · Visuel de campagne plat signature Lime Griffintown.',
          vi: 'Khung hình 01 · Poster chiến dịch món đặc trưng Lime Griffintown.'
        }
      },
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 6 - food photography and ai poster create/Key_subject_nonnegotiable_2k_202512211347.jpeg',
        width: 714,
        height: 1280,
        caption: {
          en: 'Plate 02 · Real-subject composite preserving authentic plating geometry.',
          fr: 'Planche 02 · Compositing sur sujet réel préservant le dressage authentique.',
          vi: 'Khung hình 02 · Bản ghép từ món thật bảo toàn trọn vẹn tạo hình trên đĩa.'
        }
      }
    ],
    videos: []
  },

  {
    slug: 'montreal-print-archive',
    legacyId: 'CommercialPrintPrePressArchive',
    featuredOrder: 6,
    category: 'Print',
    year: '2019 / 2025',
    previewSrc: '/Media/v3/preview-06-print.webp',
    title: {
      en: 'Montréal Print & Prepress',
      fr: 'Imprimé et prépresse Montréal',
      vi: 'In ấn và chế bản Montréal'
    },
    discipline: {
      en: 'Commercial Print & Prepress',
      fr: 'Prépresse et sérigraphie',
      vi: 'In ấn thương mại và chế bản'
    },
    metaDescription: {
      en: 'Hands-on Montréal commercial print archive: bilingual OQLF packaging, 21-page InDesign workbook, press-sheet impositions, and Pantone 101 C screen films.',
      fr: 'Archive d’imprimés commerciaux à Montréal : emballage bilingue OQLF, cahier 21 pages InDesign, impositions presse et films sérigraphie Pantone 101 C.',
      vi: 'Bộ lưu trữ in ấn thương mại tại Montréal: bao bì song ngữ OQLF, sổ tay 21 trang InDesign, bình bản khổ in và phim in lụa Pantone 101 C.'
    },
    narrative: {
      en: [
        'Grounded in Montréal’s pressroom floor through the DEP in Graphic Design & Printing (Rosemont Technology Center) and practical placements at Imprimerie St Amand and De Feuilles en Feuilles, this archive documents hands-on physical print craft.',
        'Every file was built directly in Adobe Illustrator, InDesign, and Photoshop to survive real offset, digital, and screen-printing tolerances: OQLF bilingual packaging, 21-page corporate workbooks, 12"×18" press-sheet impositions, and Pantone 101 C spot-color film separations.'
      ],
      fr: [
        'Ancrée dans la réalité des ateliers montréalais grâce au DEP en infographie et impression (Centre de technologie Rosemont) et aux stages chez Imprimerie St Amand et De Feuilles en Feuilles, cette archive documente un savoir-faire imprimé concret.',
        'Chaque fichier a été monté directement sous Adobe Illustrator, InDesign et Photoshop selon les tolérances presse offset, numérique et sérigraphie : emballages bilingues OQLF, cahier corporatif de 21 pages, impositions 12 × 18 po et séparations de films Pantone 101 C.'
      ],
      vi: [
        'Bắt nguồn từ thực tiễn xưởng in tại Montréal qua chương trình DEP Thiết kế Đồ họa & In ấn (Rosemont Technology Center) cùng kỳ thực tập tại Imprimerie St Amand và De Feuilles en Feuilles, bộ tư liệu này lưu lại năng lực chế bản in ấn thực chiến.',
        'Toàn bộ tệp được dàn trực tiếp trong Adobe Illustrator, InDesign và Photoshop theo đúng dung sai in offset, in kỹ thuật số và in lụa: bao bì song ngữ chuẩn OQLF, sổ tay 21 trang, bình bản 12×18 inch và tách phim màu pha Pantone 101 C.'
      ]
    },
    clientType: {
      en: 'Commercial Print Placements & Commissions · Imprimerie St Amand · De Feuilles en Feuilles · DEP Rosemont',
      fr: 'Stages et mandats imprimés · Imprimerie St Amand · De Feuilles en Feuilles · DEP Rosemont',
      vi: 'Thực tập xưởng in & dự án thương mại · Imprimerie St Amand · De Feuilles en Feuilles · DEP Rosemont'
    },
    role: {
      en: 'Graphic Designer, Prepress Technician & Print Production',
      fr: 'Infographiste, technicien prépresse et production imprimée',
      vi: 'Thiết kế đồ họa, kỹ thuật chế bản và sản xuất in ấn'
    },
    method: {
      en: '100% Hands-On CMYK & Pantone 101 C Production in Adobe Illustrator, InDesign, and Photoshop (0% AI): bleeds, crop marks, die-lines, 12"×18" press impositions, and silkscreen film positives.',
      fr: 'Production 100 % directe CMJN et Pantone 101 C sous Adobe Illustrator, InDesign et Photoshop (0 % IA) : fonds perdus, traits de coupe, lignes de découpe, impositions 12 × 18 po et positifs de sérigraphie.',
      vi: '100% thiết kế và chế bản thủ công CMYK và Pantone 101 C bằng Adobe Illustrator, InDesign và Photoshop (0% AI): bleed, dấu cắt, khuôn bế, bình bản 12×18 inch và phim dương bản in lụa.'
    },
    deliverables: {
      en: 'OQLF bilingual FR/EN NPN health packaging, 21-page InDesign corporate workbook, 6-panel tri-fold menus, 8-up numbered imposition sheets, Pantone 101 C screen-print films',
      fr: 'Emballage santé bilingue FR/EN (NPN), cahier corporatif 21 pages InDesign, menus dépliants 6 faces, impositions 8-up numérotées et films sérigraphie Pantone 101 C',
      vi: 'Bao bì sản phẩm sức khỏe song ngữ FR/EN (NPN), sổ tay doanh nghiệp 21 trang InDesign, menu gấp 6 mặt, bình bản 8-up đánh số và phim in lụa Pantone 101 C'
    },
    swatches: [
      { hex: '#F4DA40', label: 'Pantone 101 C' },
      { hex: '#009FE3', label: 'Process Cyan' },
      { hex: '#E6007E', label: 'Process Magenta' },
      { hex: '#1D1D1B', label: '100% K Black' }
    ],
    pairs: [],
    plates: [
      {
        src: '/Media/v3/print-pantone-clean.webp',
        width: 1200,
        height: 750,
        caption: {
          en: 'Plate 01 · Pantone 101 C spot-color separation proof and screen-print registration.',
          fr: 'Planche 01 · Épreuve de séparation ton direct Pantone 101 C et repérage sérigraphie.',
          vi: 'Khung hình 01 · Bản tách phim màu pha Pantone 101 C và căn khung in lụa.'
        }
      },
      {
        src: '/Media/print-archive/print-taydo-trifold-mockup.webp',
        width: 1800,
        height: 1200,
        caption: {
          en: 'Plate 02 · Six-panel commercial tri-fold menu printed in Montréal.',
          fr: 'Planche 02 · Menu dépliant commercial 6 faces imprimé à Montréal.',
          vi: 'Khung hình 02 · Menu gấp 6 mặt in thương mại tại Montréal.'
        }
      },
      {
        src: '/Media/print-archive/print-bilingual-packaging-prepress.webp',
        width: 1800,
        height: 1200,
        caption: {
          en: 'Plate 03 · Bilingual FR/EN retail packaging die-line and OQLF labeling prepress.',
          fr: 'Planche 03 · Découpe d’emballage bilingue FR/EN et prépresse conforme OQLF.',
          vi: 'Khung hình 03 · Khuôn bế bao bì bán lẻ song ngữ FR/EN chuẩn nhãn OQLF.'
        }
      },
      {
        src: '/Media/print-archive/print-pure-marketing-workbook.webp',
        width: 1800,
        height: 1200,
        caption: {
          en: 'Plate 04 · 21-page corporate workbook laid out in Adobe InDesign.',
          fr: 'Planche 04 · Cahier corporatif de 21 pages monté sous Adobe InDesign.',
          vi: 'Khung hình 04 · Sổ tay doanh nghiệp 21 trang dàn trang bằng Adobe InDesign.'
        }
      },
      {
        src: '/Media/print-archive/print-prepress-imposition-bistro.webp',
        width: 1800,
        height: 1200,
        caption: {
          en: 'Plate 05 · 12"×18" press-sheet imposition and numbered commercial bistro ticket run.',
          fr: 'Planche 05 · Imposition sur feuille presse 12 × 18 po et tirage numéroté.',
          vi: 'Khung hình 05 · Bình bản khổ in 12×18 inch và tờ in đánh số thứ tự.'
        }
      }
    ],
    videos: []
  },

  /* ========================================================================
     07–14: ARCHIVE PROJECTS (ACCESSIBLE VIA /archive & /work/:slug)
     ======================================================================== */
  {
    slug: 'lxr-luxury-campaigns',
    legacyId: 'CaseStudyLXRLuxury',
    category: 'Luxury',
    year: '2021 / 2025',
    previewSrc: '/Media/v3/preview-07-lxr-luxury.webp',
    title: {
      en: 'LXR Campaign & 35mm Film',
      fr: 'Campagne LXR et film 35 mm',
      vi: 'Chiến dịch LXR & phim 35mm'
    },
    discipline: {
      en: 'Editorial Composites & Vertical Film',
      fr: 'Visuels éditoriaux et film vertical',
      vi: 'Ảnh chiến dịch và phim dọc'
    },
    metaDescription: {
      en: 'Authenticated luxury handbag editorial key visuals and a 28-second vertical 35mm Contact Sheet campaign film shot on Sony A7 III in Montréal.',
      fr: 'Visuels éditoriaux de sacs de luxe authentifiés et film vertical 28 s Planche Contact 35 mm tourné au Sony A7 III à Montréal.',
      vi: 'Key visual túi xách hàng hiệu kiểm định kết hợp phim chiến dịch dọc 28 giây phong cách 35mm Contact Sheet quay bằng Sony A7 III tại Montréal.'
    },
    narrative: {
      en: [
        'Combining authenticated studio packshots from LXRandCo with editorial key visuals and a 28-second vertical behind-the-scenes film cut from handheld Sony A7 III S-Log3 footage shot in Montréal.',
        'Real handbags remain untouched at the pixel level while set architecture, lighting balance, 2-pass video stabilization, S-Log3 to Rec.709 grading, and -14.8 LUFS sound mixing bring the pieces into campaign rotation.'
      ],
      fr: [
        'Association de packshots studio authentifiés réalisés chez LXRandCo avec des visuels de campagne éditoriaux et un film vertical de 28 s monté à partir de rushs Sony A7 III S-Log3 tournés à Montréal.',
        'Les sacs réels conservent toute leur intégrité tandis que le décor, la balance lumineuse, la stabilisation 2 passes, l’étalonnage S-Log3 vers Rec.709 et le mixage à -14,8 LUFS parachèvent la diffusion.'
      ],
      vi: [
        'Kết hợp ảnh chụp túi hiệu thật tại studio LXRandCo với key visual chiến dịch và phim dọc 28 giây dựng từ thước quay Sony A7 III S-Log3 ghi hình tại Montréal.',
        'Chiếc túi thật được giữ nguyên từng chi tiết bề mặt trong khi bối cảnh, cân bằng ánh sáng, chống rung 2 lớp, chỉnh màu S-Log3 sang Rec.709 và mix âm thanh -14.8 LUFS hoàn thiện trọn bộ chiến dịch.'
      ]
    },
    clientType: {
      en: 'LXRandCo Production Archive & TYM Post-Production',
      fr: 'Archive de production LXRandCo et postproduction TYM',
      vi: 'Tư liệu sản xuất LXRandCo & hậu kỳ TYM'
    },
    role: {
      en: 'Photographer, Cinematographer, Colorist & Editor',
      fr: 'Photographe, vidéaste, étalonneur et monteur',
      vi: 'Nhiếp ảnh gia, quay phim, chỉnh màu và dựng phim'
    },
    method: {
      en: 'In-camera studio photography & Sony A7 III S-Log3 capture, Midjourney set ideation, Photoshop real-product compositing (0% SKU distortion), and Premiere Pro Rec.709 grading + audio mix.',
      fr: 'Prise de vue studio et captation Sony A7 III S-Log3, pistes de décor Midjourney, compositing produit réel sous Photoshop (0 % déformation SKU) et étalonnage Rec.709 + mixage sous Premiere Pro.',
      vi: 'Chụp studio thực tế và quay Sony A7 III S-Log3, phát triển bối cảnh Midjourney, ghép túi thật bằng Photoshop (0% méo sản phẩm) và chỉnh màu Rec.709 + mix tiếng trên Premiere Pro.'
    },
    deliverables: {
      en: 'Before/After editorial key visuals (9:16 & 4:5), Lunar New Year poster series, 28s 35mm Contact Sheet campaign film',
      fr: 'Visuels Avant/Après (9:16 et 4:5), série d’affiches Nouvel An lunaire et film 28 s Planche Contact 35 mm',
      vi: 'Bộ ảnh đối chiếu Trước/Sau (9:16 & 4:5), loạt poster Tết Âm lịch và phim dọc 28 giây phong cách Contact Sheet 35mm'
    },
    swatches: [
      { hex: '#8F1D21', label: 'Festival Vermilion' },
      { hex: '#D4B475', label: 'Gold Trim' },
      { hex: '#F3EFE7', label: 'Gallery Paper' }
    ],
    pairs: [
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 12 - product photography at LXR and ai poster create/1_goc_anh_cho_cong_ty_lxrco.jpg',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 12 - product photography at LXR and ai poster create/lxr_bag_editorial_4.jpeg',
        beforeLabel: { en: 'Studio Packshot', fr: 'Packshot studio', vi: 'Ảnh gốc studio' },
        afterLabel: { en: 'Editorial Visual', fr: 'Visuel éditorial', vi: 'Key Visual' },
        caption: {
          en: 'Packshot to editorial key visual with zero leather or monogram distortion.',
          fr: 'Du packshot au visuel éditorial sans aucune déformation du cuir ni du monogramme.',
          vi: 'Từ ảnh packshot studio lên ảnh chiến dịch với độ chuẩn xác tuyệt đối về bề mặt và hoa văn.'
        }
      }
    ],
    plates: [
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 12 - product photography at LXR and ai poster create/lxr_bag_editorial_1.jpeg',
        width: 714,
        height: 1280,
        caption: {
          en: 'Plate 01 · Louis Vuitton Multicolore Lunar New Year key visual.',
          fr: 'Planche 01 · Visuel clé Louis Vuitton Multicolore Nouvel An lunaire.',
          vi: 'Khung hình 01 · Key visual Louis Vuitton Multicolore dịp Tết Âm lịch.'
        }
      },
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 12 - product photography at LXR and ai poster create/lxr_bag_editorial_2.jpeg',
        width: 714,
        height: 1280,
        caption: {
          en: 'Plate 02 · Tradition Réinventée bilingual campaign poster.',
          fr: 'Planche 02 · Affiche de campagne bilingue Tradition Réinventée.',
          vi: 'Khung hình 02 · Poster chiến dịch song ngữ Tradition Réinventée.'
        }
      }
    ],
    videos: [
      {
        src: '/Media/lxr-editorial/lxr-mothers-day-contact-sheet-9x16.mp4',
        poster: '/Media/posters/lxr-mothers-day-contact-sheet.jpg',
        caption: {
          en: 'Film · LXR Mother’s Day 35mm Contact Sheet vertical film (28s, Sony A7 III S-Log3).',
          fr: 'Film · Planche Contact 35 mm fête des Mères LXR (28 s, Sony A7 III S-Log3).',
          vi: 'Phim · Phim dọc 35mm Contact Sheet chiến dịch Ngày của Mẹ LXR (28s, Sony A7 III S-Log3).'
        }
      }
    ]
  },

  {
    slug: 'ai-commercial-tvcs',
    legacyId: 'AICommercialTVCsGoogleFlow',
    category: 'Culinary',
    year: '2026',
    previewSrc: '/Media/v3/preview-08-ai-tvcs.webp',
    title: {
      en: 'Commercial Dish TVCs',
      fr: 'Spots commerciaux culinaires',
      vi: 'TVC quảng cáo ẩm thực'
    },
    discipline: {
      en: 'Vertical Commercial Motion (9:16)',
      fr: 'Motion commercial vertical (9:16)',
      vi: 'Phim quảng cáo dọc (9:16)'
    },
    metaDescription: {
      en: 'Four shipped 20-second vertical 9:16 commercial spots built from real dishes for synchronized Instagram Reels and 4K window displays in Québec.',
      fr: 'Quatre spots commerciaux verticaux 20 s 9:16 créés à partir de plats réels pour diffusion synchronisée sur Instagram Reels et écrans vitrine 4K.',
      vi: 'Bốn phim quảng cáo dọc 20 giây 9:16 sản xuất từ món ăn thật để phát đồng bộ trên Instagram Reels và màn hình TV 4K mặt tiền tại Québec.'
    },
    narrative: {
      en: [
        'Four shipped 20-second vertical commercial spots created for Pâtisserie Dzung to run in sync across Instagram Reels and 90-degree 4K window TV displays without AI fabricating ingredients or corrupting bilingual pricing.',
        'Each spot locks high-resolution First-Frame and Last-Frame keyframes derived from real store dishes, bridges camera motion in Google Flow / VEO, and finishes typography, pacing, and sound design in Adobe Photoshop and Premiere Pro.'
      ],
      fr: [
        'Quatre spots commerciaux verticaux de 20 secondes livrés pour Pâtisserie Dzung afin d’être diffusés simultanément sur Instagram Reels et sur les écrans vitrine 4K à 90 degrés sans altérer les ingrédients ni les prix bilingues.',
        'Chaque spot verrouille des images clés de début et de fin haute résolution issues de plats réels, génère le mouvement sous Google Flow / VEO et termine la typographie, le montage et le son sous Photoshop et Premiere Pro.'
      ],
      vi: [
        'Bốn đoạn phim quảng cáo dọc 20 giây sản xuất thực tế cho Pâtisserie Dzung, phát đồng bộ giữa Instagram Reels và màn hình TV 4K xoay dọc 90 độ ngoài mặt tiền mà không làm sai lệch món ăn hay bảng giá.',
        'Mỗi TVC khóa chặt cặp khung đầu và khung cuối độ phân giải cao từ món ăn thật, tạo chuyển động qua Google Flow / VEO và hoàn thiện chữ, nhịp cắt dựng cùng âm thanh trong Photoshop và Premiere Pro.'
      ]
    },
    clientType: {
      en: 'Client Production · Pâtisserie Dzung × TYM Production',
      fr: 'Production client · Pâtisserie Dzung × TYM Production',
      vi: 'Sản xuất thương mại · Pâtisserie Dzung × TYM Production'
    },
    role: {
      en: 'Director, Keyframe Art Direction, Compositing & Sound Edit',
      fr: 'Réalisation, direction des images clés, compositing et montage sonore',
      vi: 'Đạo diễn hình ảnh, thiết kế khung khóa, ghép cảnh và dựng âm thanh'
    },
    method: {
      en: 'Locked First-Frame → Last-Frame keyframes (1440×2560) via Midjourney & Google AI Studio, motion generation in Google Flow / VEO, real-dish compositing, typography, and audio mastering in Adobe Photoshop & Premiere Pro.',
      fr: 'Paires d’images clés début → fin verrouillées (1440 × 2560) via Midjourney et Google AI Studio, animation sous Google Flow / VEO, compositing de plats réels, typographie et mixage sous Photoshop et Premiere Pro.',
      vi: 'Khóa cặp ảnh khung đầu → khung cuối (1440×2560) bằng Midjourney & Google AI Studio, chuyển động Google Flow / VEO, ghép món thật, chữ và âm thanh trên Adobe Photoshop & Premiere Pro.'
    },
    deliverables: {
      en: 'Four 20s 9:16 multilingual (EN/FR/VI) commercial TVCs deployed on Reels & live 4K TYM Screen displays',
      fr: 'Quatre TVC commerciaux 20 s 9:16 multilingues (FR/EN/VI) diffusés sur Reels et écrans 4K TYM Screen',
      vi: '4 TVC thương mại 20 giây 9:16 đa ngôn ngữ (VI/FR/EN) phát trực tiếp trên Reels và màn hình 4K TYM Screen'
    },
    swatches: [
      { hex: '#C84B24', label: 'Tom Yum Broth' },
      { hex: '#E5B23A', label: 'Butter Corn' },
      { hex: '#141413', label: 'Screen Black' }
    ],
    pairs: [],
    plates: [
      {
        src: '/Media/ai-tvcs/tvc-first-last-frame-pipeline.webp',
        width: 1200,
        height: 711,
        caption: {
          en: 'Production workflow · Locked First-Frame to Last-Frame pipeline preserving real dish geometry.',
          fr: 'Flux de production · Pipeline image de début vers image de fin préservant le plat réel.',
          vi: 'Quy trình sản xuất · Khóa khung đầu sang khung cuối giúp giữ đúng món ăn thực tế.'
        }
      }
    ],
    videos: [
      {
        src: '/Media/ai-tvcs/tvc-lau-thai-tom-yum.mp4',
        poster: '/Media/posters/tvc-lau-thai-tom-yum.jpg',
        caption: {
          en: 'Spot 01 · Tom Yum Hotpot (20s, 9:16).',
          fr: 'Spot 01 · Fondue Tom Yum (20 s, 9:16).',
          vi: 'TVC 01 · Lẩu Thái Tom Yum (20s, 9:16).'
        }
      },
      {
        src: '/Media/ai-tvcs/tvc-bap-xao-tom-kho.mp4',
        poster: '/Media/posters/tvc-bap-xao-tom-kho.jpg',
        caption: {
          en: 'Spot 02 · Sautéed Butter Corn with Dried Shrimp (20s, 9:16).',
          fr: 'Spot 02 · Maïs sauté au beurre et crevettes séchées (20 s, 9:16).',
          vi: 'TVC 02 · Bắp xào bơ tôm khô (20s, 9:16).'
        }
      },
      {
        src: '/Media/ai-tvcs/tvc-xoi-ga-mam-nhi.mp4',
        poster: '/Media/posters/tvc-xoi-ga-mam-nhi.jpg',
        caption: {
          en: 'Spot 03 · Sticky Rice with Caramelized Fish-Sauce Chicken (20s, 9:16).',
          fr: 'Spot 03 · Riz gluant au poulet caramélisé (20 s, 9:16).',
          vi: 'TVC 03 · Xôi gà mắm nhĩ (20s, 9:16).'
        }
      },
      {
        src: '/Media/ai-tvcs/tvc-banh-bong-lan-trung-muoi.mp4',
        poster: '/Media/posters/tvc-banh-bong-lan-trung-muoi.jpg',
        caption: {
          en: 'Spot 04 · Salted Egg Sponge Cake (20s, 9:16).',
          fr: 'Spot 04 · Gâteau éponge aux œufs salés (20 s, 9:16).',
          vi: 'TVC 04 · Bánh bông lan trứng muối (20s, 9:16).'
        }
      }
    ]
  },

  {
    slug: 'shushu-gastronomy',
    legacyId: 'CaseStudyShushuGastronomy',
    category: 'Culinary',
    year: '2022 / 2025',
    previewSrc: '/Media/v3/preview-09-shushu.webp',
    title: {
      en: 'Shushu Group Gastronomy',
      fr: 'Gastronomie Groupe Shushu',
      vi: 'Ẩm thực Shushu Group'
    },
    discipline: {
      en: 'Hospitality Shoot & Art Direction',
      fr: 'Photographie restauration et campagnes',
      vi: 'Nhiếp ảnh nhà hàng và chiến dịch'
    },
    metaDescription: {
      en: 'On-site restaurant photography, menu overhaul, and seasonal campaign key visuals produced across Shushu Group locations in Montréal.',
      fr: 'Photographie sur place en restaurant, refonte de menu et visuels clés saisonniers produits pour les établissements du Groupe Shushu à Montréal.',
      vi: 'Chụp ảnh món ăn trực tiếp tại nhà hàng, làm mới thư viện thực đơn và key visual chiến dịch mùa cho các chi nhánh Shushu Group tại Montréal.'
    },
    narrative: {
      en: [
        'Overhauled menu photography and seasonal campaign visuals across Shushu Group locations in Montréal while kitchen service remained active.',
        'Combining mobile strobe setups on-site with clean Photoshop and Midjourney background refinement delivered consistent high-impact visuals across Uber Eats, dine-in menus, and seasonal launches.'
      ],
      fr: [
        'Refonte complète de la photographie culinaire et des campagnes saisonnières pour les établissements du Groupe Shushu à Montréal sans interrompre le service en cuisine.',
        'L’alliance de prises de vue au flash sur place et d’un raffinement de décor contrôlé sous Photoshop et Midjourney a unifié les visuels Uber Eats, menus en salle et lancements saisonniers.'
      ],
      vi: [
        'Làm mới toàn bộ thư viện ảnh thực đơn và chiến dịch mùa cho các chi nhánh Shushu Group tại Montréal ngay trong nhịp vận hành bếp thực tế.',
        'Kết hợp chụp đèn flash lưu động tại quán cùng xử lý phông nền có kiểm soát trong Photoshop và Midjourney mang lại sự đồng bộ rõ nét trên Uber Eats, thực đơn bàn và chiến dịch theo mùa.'
      ]
    },
    clientType: {
      en: 'In-House Visual Lead · Shushu Group (Montréal)',
      fr: 'Direction visuelle interne · Groupe Shushu (Montréal)',
      vi: 'Phụ trách hình ảnh nội bộ · Shushu Group (Montréal)'
    },
    role: {
      en: 'Food Styling, On-Site Strobe Photography & Campaign Direction',
      fr: 'Stylisme culinaire, photographie au flash sur place et direction de campagne',
      vi: 'Sắp đặt món ăn, chụp flash tại quán và chỉ đạo hình ảnh chiến dịch'
    },
    method: {
      en: 'On-site food photography in Adobe Lightroom & Photoshop paired with controlled AI backdrop refinement keeping real dishes intact.',
      fr: 'Photographie culinaire sur place sous Adobe Lightroom et Photoshop jumelée au raffinement d’arrière-plan IA préservant les plats réels.',
      vi: 'Chụp món ăn trực tiếp tại nhà hàng bằng Lightroom & Photoshop kết hợp tinh chỉnh phông nền AI giữ nguyên món thật.'
    },
    deliverables: {
      en: 'Full Uber Eats & dine-in photo library, Before/After campaign posters, spring and Singapore collaboration key visuals',
      fr: 'Banque photo Uber Eats et salle, affiches Avant/Après et visuels de campagnes printemps et collaborations',
      vi: 'Thư viện ảnh đầy đủ cho Uber Eats và tại quán, poster Trước/Sau cùng bộ ảnh chiến dịch mùa xuân'
    },
    swatches: [
      { hex: '#1B1A19', label: 'Charcoal Slate' },
      { hex: '#D96B27', label: 'Spice Amber' },
      { hex: '#E9E4DC', label: 'Table Linen' }
    ],
    pairs: [
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 10 - food photography and ai poster create/June 17 2023 - SHUSHU TO8262.jpg',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 10 - food photography and ai poster create/June_17_2023_-_SHUSHU_202607251242 (1).jpeg',
        caption: {
          en: 'Comparison 01 · Shushu dining table capture transformed into an editorial poster.',
          fr: 'Comparatif 01 · Prise en salle Shushu transformée en affiche éditoriale.',
          vi: 'Đối chiếu 01 · Ảnh chụp tại bàn Shushu nâng cấp thành poster chiến dịch.'
        }
      },
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 4 - food photography and ai poster create/2025 Nov 06 - SHUSHUTO Spring Menu Set0246.jpg',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 4 - food photography and ai poster create/2025_Nov_06_-_SHUSHUTO_202607251127.jpeg',
        caption: {
          en: 'Comparison 02 · Spring menu set before and after campaign grading.',
          fr: 'Comparatif 02 · Menu de printemps avant et après direction artistique.',
          vi: 'Đối chiếu 02 · Bộ thực đơn mùa xuân trước và sau khi hoàn thiện chiến dịch.'
        }
      },
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 1 - food photography and ai poster create/2024 Jun 05 - SHUSHUTO x Singapore9185.jpg',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 1 - food photography and ai poster create/2024 Jun 05 - SHUSHUTO x Singapore9185- edited.webp',
        caption: {
          en: 'Comparison 03 · Shushu × Singapore special menu key visual.',
          fr: 'Comparatif 03 · Visuel clé menu spécial Shushu × Singapour.',
          vi: 'Đối chiếu 03 · Key visual thực đơn đặc biệt Shushu × Singapore.'
        }
      },
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 1 - food photography and ai poster create/set-1.webp',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 1 - food photography and ai poster create/set-1- edited.webp',
        caption: {
          en: 'Comparison 04 · Overhead platter lighting balance and backdrop cleanup.',
          fr: 'Comparatif 04 · Équilibre lumineux en plongée et finition du décor.',
          vi: 'Đối chiếu 04 · Cân sáng góc chụp từ trên xuống và làm sạch hậu cảnh.'
        }
      }
    ],
    plates: [
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 4 - food photography and ai poster create/2025 Nov 06 - SHUSHUTO Spring Menu Set0229.jpg',
        width: 853,
        height: 1280,
        caption: {
          en: 'Plate 01 · Shushu spring menu on-set strobe capture.',
          fr: 'Planche 01 · Prise de vue au flash sur place pour le menu de printemps.',
          vi: 'Khung hình 01 · Chụp đèn flash trực tiếp cho thực đơn mùa xuân.'
        }
      },
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 4 - food photography and ai poster create/2025_Nov_06_-_SHUSHUTO_202607251117.jpeg',
        width: 714,
        height: 1280,
        caption: {
          en: 'Plate 02 · Spring campaign key visual.',
          fr: 'Planche 02 · Visuel clé de la campagne de printemps.',
          vi: 'Khung hình 02 · Key visual chiến dịch mùa xuân.'
        }
      },
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 4 - food photography and ai poster create/2025 Nov 06 - SHUSHUTO Spring Menu Set0280.jpg',
        width: 853,
        height: 1280,
        caption: {
          en: 'Plate 03 · Cocktail and signature dish studio lighting setup.',
          fr: 'Planche 03 · Mise en lumière cocktail et plat signature.',
          vi: 'Khung hình 03 · Ánh sáng studio cho cocktail và món đặc trưng.'
        }
      },
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 10 - food photography and ai poster create/June_17_2023_-_SHUSHU_202607251244.jpeg',
        width: 714,
        height: 1280,
        caption: {
          en: 'Plate 04 · Editorial gastronomy poster.',
          fr: 'Planche 04 · Affiche éditoriale gastronomique.',
          vi: 'Khung hình 04 · Poster ẩm thực phong cách tạp chí.'
        }
      }
    ],
    videos: []
  },

  {
    slug: 'seasonal-fine-dining',
    legacyId: 'CaseStudySeasonalFineDining',
    category: 'Culinary',
    year: '2021 / 2025',
    previewSrc: '/Media/v3/preview-10-seasonal.webp',
    title: {
      en: 'Seasonal & Tasting Campaigns',
      fr: 'Campagnes saisonnières et dégustation',
      vi: 'Chiến dịch mùa lễ & Fine Dining'
    },
    discipline: {
      en: 'Seasonal Art Direction',
      fr: 'Direction artistique saisonnière',
      vi: 'Chỉ đạo nghệ thuật theo mùa'
    },
    metaDescription: {
      en: 'Valentine, winter holiday, café patio, and fine-dining tasting menu visuals combining on-site restaurant photography with editorial color grading.',
      fr: 'Visuels Saint-Valentin, Fêtes, terrasse café et menu dégustation alliant photographie en restaurant et étalonnage éditorial à Montréal.',
      vi: 'Hình ảnh chiến dịch Valentine, mùa lễ, quán cà phê và thực đơn tasting kết hợp chụp món thật tại quán cùng chỉnh màu biên tập tại Montréal.'
    },
    narrative: {
      en: [
        'Fast-turnaround Valentine’s Day, winter holiday, café patio, and fine-dining tasting visuals built for Montréal hospitality calendars without requiring multi-day studio rentals.',
        'On-site photography of real plates and drinks is paired with controlled atmospheric lighting and cohesive editorial grading for dine-in displays, menus, and social channels.'
      ],
      fr: [
        'Visuels à déploiement rapide pour la Saint-Valentin, les Fêtes, les menus d’été et les soirées dégustation à Montréal sans location de studio lourde.',
        'La photographie sur place des plats et boissons réels est associée à un éclairage d’ambiance contrôlé et à un étalonnage éditorial cohérent pour la salle, les vitrines et les réseaux sociaux.'
      ],
      vi: [
        'Bộ hình triển khai nhanh cho dịp Valentine, mùa lễ cuối năm, quán cà phê và thực đơn tasting tại Montréal với ngân sách tinh gọn mà không cần thuê phim trường lớn.',
        'Ảnh chụp trực tiếp món ăn và thức uống thật được kết hợp cùng ánh sáng không gian và tông màu đồng nhất cho màn hình tại quán, thực đơn và mạng xã hội.'
      ]
    },
    clientType: {
      en: 'Hospitality Campaigns · TYM Production (Montréal)',
      fr: 'Campagnes restauration · TYM Production (Montréal)',
      vi: 'Chiến dịch nhà hàng · TYM Production (Montréal)'
    },
    role: {
      en: 'Photography, Art Direction & Retouching',
      fr: 'Photographie, direction artistique et retouche',
      vi: 'Nhiếp ảnh, chỉ đạo nghệ thuật và hậu kỳ'
    },
    method: {
      en: 'Live restaurant shoots in Adobe Lightroom & Photoshop combined with generative atmospheric lighting and editorial color grading.',
      fr: 'Prises de vue réelles sous Lightroom et Photoshop combinées à un éclairage génératif d’ambiance et un étalonnage éditorial.',
      vi: 'Chụp thực tế tại quán bằng Lightroom & Photoshop kết hợp ánh sáng tạo sinh và chỉnh màu biên tập.'
    },
    deliverables: {
      en: '4K tasting menu poster, Valentine and Holiday Before/After art direction comps, café seasonal campaign visuals',
      fr: 'Affiche dégustation 4K, comparatifs Saint-Valentin et Fêtes et visuels saisonniers café',
      vi: 'Poster thực đơn tasting 4K, bộ đối chiếu Valentine và Giáng sinh cùng hình ảnh chiến dịch mùa'
    },
    swatches: [
      { hex: '#6E1D24', label: 'Velvet Burgundy' },
      { hex: '#233529', label: 'Pine Shadow' },
      { hex: '#D9C8B2', label: 'Warm Candlelight' }
    ],
    pairs: [
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 5 - food photography and ai poster create/VALENTINE 01.webp',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 5 - food photography and ai poster create/VALENTINE_01.png_4K_202607251157 (1).jpeg',
        caption: {
          en: 'Comparison 01 · Valentine’s Day tasting campaign visual.',
          fr: 'Comparatif 01 · Visuel de campagne Saint-Valentin.',
          vi: 'Đối chiếu 01 · Poster chiến dịch lễ Tình nhân.'
        }
      },
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 8 - food photography and ai poster create/Nov 02 2022 -  SHUSHU Notre Dame - NOel and Shushi0027.jpg',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 8 - food photography and ai poster create/Nov_02_2022_-_SHUSHU_202607251231 (1).jpeg',
        caption: {
          en: 'Comparison 02 · Shushu Notre-Dame winter holiday menu visual.',
          fr: 'Comparatif 02 · Visuel du menu des Fêtes Shushu Notre-Dame.',
          vi: 'Đối chiếu 02 · Hình ảnh thực đơn mùa lễ Shushu Notre-Dame.'
        }
      },
      {
        original: '/Media/AI Graphic Design and Photo Shoot/Project 7 - food photography and ai poster create/2021 Jul 04 -  Cafe Backyard3153.jpg',
        edited: '/Media/AI Graphic Design and Photo Shoot/Project 7 - food photography and ai poster create/2021_Jul_04_-_Cafe_202607251226.jpeg',
        caption: {
          en: 'Comparison 03 · Café Backyard summer beverage study.',
          fr: 'Comparatif 03 · Étude boisson estivale Café Backyard.',
          vi: 'Đối chiếu 03 · Hình ảnh thức uống mùa hè Café Backyard.'
        }
      }
    ],
    plates: [
      {
        src: '/Media/AI Graphic Design and Photo Shoot/Project 3 - food photography and ai poster create/Fine_dining_advertisement_tastin…_4K_202607251056.jpeg',
        width: 714,
        height: 1280,
        caption: {
          en: 'Plate 01 · Fine-dining tasting menu 4K campaign poster.',
          fr: 'Planche 01 · Affiche 4K de menu dégustation gastronomique.',
          vi: 'Khung hình 01 · Poster chiến dịch thực đơn tasting chuẩn 4K.'
        }
      }
    ],
    videos: []
  },

  {
    slug: 'digital-menu-4k',
    legacyId: 'DigitalMenu4KAndCommercialAds',
    category: 'Culinary',
    year: '2024 / 2026',
    previewSrc: '/Media/v3/preview-11-digital-menu.webp',
    title: {
      en: '4K Digital Menus & Reels',
      fr: 'Menus numériques 4K et Reels',
      vi: 'Thực đơn số 4K & Reels'
    },
    discipline: {
      en: 'Motion Menus & Short-Form Ads',
      fr: 'Menus animés et capsules sociales',
      vi: 'Thực đơn động và video ngắn'
    },
    metaDescription: {
      en: '4K animated digital counter menu boards and 20 to 30-second vertical dish spotlight reels engineered for clear pricing and fast counter recall.',
      fr: 'Tableaux menus numériques 4K animés et capsules verticales de 20 à 30 s conçus pour une lecture claire des prix au comptoir.',
      vi: 'Bảng thực đơn số 4K chuyển động và video dọc 20 đến 30 giây tối ưu độ rõ giá bán cùng khả năng ghi nhớ món tại quầy.'
    },
    narrative: {
      en: [
        'Replacing static counter printouts with legible 4K animated menu boards and 20 to 30-second vertical dish reels built for walk-in counter conversion and social recall.',
        'Dish photography, motion hierarchy, price readability, and audio-paced editing are unified so screens stay calm and scannable during peak counter queues.'
      ],
      fr: [
        'Remplacement d’affiches statiques au comptoir par des menus animés 4K lisibles et des capsules verticales de 20 à 30 secondes pensées pour stimuler le choix en boutique et sur les réseaux sociaux.',
        'Photographie de plats, hiérarchie animée, lisibilité des prix et montage rythmé travaillent ensemble pour garder l’écran clair même aux heures de pointe.'
      ],
      vi: [
        'Thay thế bảng giá tĩnh tại quầy bằng hệ thống thực đơn động 4K dễ đọc kết hợp video dọc 20 đến 30 giây tăng khả năng ghi nhớ món tại cửa tiệm và mạng xã hội.',
        'Ảnh món ăn, phân cấp chuyển động, độ rõ giá bán và nhịp cắt dựng được tiết chế hợp lý để khách dễ quét thông tin ngay cả trong giờ cao điểm.'
      ]
    },
    clientType: {
      en: 'Commercial Motion Systems · TYM Production',
      fr: 'Systèmes motion commerciaux · TYM Production',
      vi: 'Hệ thống video thương mại · TYM Production'
    },
    role: {
      en: 'Direction, Motion Design & Editing',
      fr: 'Direction, design d’animation et montage',
      vi: 'Đạo diễn, thiết kế chuyển động và dựng phim'
    },
    method: {
      en: 'Real dish shoots paired with controlled motion pacing, layout design, and sound editing in Adobe Premiere Pro & Photoshop.',
      fr: 'Prises de vue réelles associées au montage animé, à la mise en page et au son sous Adobe Premiere Pro et Photoshop.',
      vi: 'Quay chụp món thật kết hợp thiết kế bố cục chuyển động và dựng âm thanh trên Adobe Premiere Pro và Photoshop.'
    },
    deliverables: {
      en: '4K animated counter menu board, 20s dish spotlight reel (Curry Maison), 30s tasting/UGC social cut',
      fr: 'Tableau menu TV 4K animé, capsule plat vedette 20 s (Curry Maison) et montage dégustation 30 s',
      vi: 'Bảng thực đơn TV động 4K, clip món nổi bật 20 giây (Curry Maison) và video trải nghiệm 30 giây'
    },
    swatches: [
      { hex: '#141413', label: 'Display Black' },
      { hex: '#D8A24A', label: 'Menu Gold' },
      { hex: '#F4F1EA', label: 'Legible Type' }
    ],
    pairs: [],
    plates: [],
    videos: [
      {
        src: '/Media/quote-showcase/menu-dong-demo.mp4',
        poster: '/Media/posters/menu-dong-demo.jpg',
        caption: {
          en: 'Motion 01 · 4K animated digital menu board loop.',
          fr: 'Vidéo 01 · Boucle de tableau menu numérique 4K animé.',
          vi: 'Video 01 · Vòng lặp bảng thực đơn số 4K chuyển động.'
        }
      },
      {
        src: '/Media/quote-showcase/clip-influencer-demo.mp4',
        poster: '/Media/posters/clip-influencer-demo.jpg',
        caption: {
          en: 'Motion 02 · 30-second vertical tasting and social ad cut.',
          fr: 'Vidéo 02 · Montage vertical dégustation de 30 secondes.',
          vi: 'Video 02 · Video dọc trải nghiệm ẩm thực 30 giây.'
        }
      },
      {
        src: '/Media/videography and editing/Project 9 - Ai generated Video for public Screen TV/Animated_Curry_Maison_720p.mp4',
        poster: '/Media/posters/Animated_Curry_Maison_720p.jpg',
        caption: {
          en: 'Motion 03 · 20-second dish spotlight reel (Curry Maison).',
          fr: 'Vidéo 03 · Capsule plat vedette 20 secondes (Curry Maison).',
          vi: 'Video 03 · Clip giới thiệu món nổi bật 20 giây (Curry Maison).'
        }
      }
    ]
  },

  {
    slug: 'broadcast-screen-tv',
    legacyId: 'Project9AigeneratedVideoforpublicScreenTV',
    category: 'Culinary',
    year: '2024 / 2025',
    previewSrc: '/Media/v3/preview-12-broadcast-tv.webp',
    title: {
      en: 'Storefront Window TV Loops',
      fr: 'Boucles TV vitrine sur rue',
      vi: 'Chuỗi phát TV mặt tiền'
    },
    discipline: {
      en: 'Window Signage Motion',
      fr: 'Animation pour écrans vitrine',
      vi: 'Video màn hình mặt tiền'
    },
    metaDescription: {
      en: 'High-contrast motion dish loops engineered for 55-inch street-facing window televisions in Montréal with daylight legibility and safe-zone typography.',
      fr: 'Boucles vidéo culinaires à fort contraste conçues pour téléviseurs vitrine 55 po à Montréal avec lisibilité diurne et zones sûres.',
      vi: 'Chuỗi vòng lặp món ăn tương phản cao thiết kế cho màn hình TV mặt tiền 55 inch tại Montréal, rõ nét dưới ánh sáng ban ngày.'
    },
    narrative: {
      en: [
        'Street-facing 55-inch window televisions face harsh daylight glare and fast pedestrian sightlines. These continuous dish motion loops were engineered for high-contrast visibility from across the sidewalk.',
        'Real dish photography is paired with smooth, distraction-free motion loops and overscan-safe bilingual typography verified on live Montréal storefront glass.'
      ],
      fr: [
        'Les téléviseurs vitrine de 55 pouces affrontent l’éblouissement diurne et le passage rapide des piétons. Ces boucles vidéo continues ont été conçues pour rester nettes et contrastées depuis le trottoir.',
        'Des photos de plats réels sont combinées à des mouvements fluides et une typographie bilingue respectant les zones sûres, validés directement sur vitrine à Montréal.'
      ],
      vi: [
        'Màn hình TV 55 inch đặt sau kính mặt tiền phải vượt qua ánh nắng ban ngày và tầm nhìn lướt nhanh của người đi bộ. Chuỗi vòng lặp món ăn này được tối ưu độ tương phản cao để nhìn rõ từ vỉa hè.',
        'Ảnh món thật kết hợp chuyển động mượt mà cùng chữ song ngữ đặt trong vùng an toàn, đã kiểm chứng trực tiếp trên cửa kính tại Montréal.'
      ]
    },
    clientType: {
      en: 'In-Store Deployment · Lime × TYM Production',
      fr: 'Déploiement en boutique · Lime × TYM Production',
      vi: 'Triển khai thực tế · Lime × TYM Production'
    },
    role: {
      en: 'Motion Direction, Typography Safe-Zone Layout & On-Site QA',
      fr: 'Direction motion, mise en page zones sûres et validation sur place',
      vi: 'Chỉ đạo chuyển động, bố cục vùng an toàn và nghiệm thu tại tiệm'
    },
    method: {
      en: 'Real dish assets paired with controlled AI motion loops and high-contrast editing in Adobe Premiere Pro for 55-inch storefront screens.',
      fr: 'Plats réels combinés à des boucles IA maîtrisées et au montage fort contraste sous Adobe Premiere Pro pour écrans vitrine 55 po.',
      vi: 'Tư liệu món thật kết hợp vòng lặp chuyển động AI có kiểm soát và dựng tương phản cao trong Adobe Premiere Pro cho TV mặt tiền 55 inch.'
    },
    deliverables: {
      en: 'Continuous storefront window loops (Phở Beef Soup, Vietnamese Grill) and live 55-inch installation proof',
      fr: 'Boucles vitrine en continu (Soupe Phở, Grillade vietnamienne) et preuve d’installation sur TV 55 po',
      vi: 'Các vòng lặp mặt tiền (Phở Bò, Bún Thịt Nướng) và tư liệu vận hành thực tế trên TV 55 inch'
    },
    swatches: [
      { hex: '#121211', label: 'Window Backing' },
      { hex: '#EAE6DF', label: 'Daylight Ink' }
    ],
    pairs: [],
    plates: [],
    videos: [
      {
        src: '/Media/quote-showcase/real-tv-demo.mp4',
        poster: '/Media/posters/real-tv-demo.jpg',
        caption: {
          en: 'Installation · Live 55-inch storefront window TV display running continuous loop.',
          fr: 'Installation · Téléviseur vitrine 55 po en diffusion continue sur rue.',
          vi: 'Lắp đặt thực tế · Màn hình TV mặt tiền 55 inch phát vòng lặp liên tục.'
        }
      },
      {
        src: '/Media/videography and editing/Project 9 - Ai generated Video for public Screen TV/Pho_Soupe_720p.mp4',
        poster: '/Media/posters/Pho_Soupe_720p.jpg',
        caption: {
          en: 'Loop 01 · Phở Beef Soup storefront motion clip.',
          fr: 'Boucle 01 · Clip vitrine Soupe Phở au bœuf.',
          vi: 'Vòng lặp 01 · Phở Bò.'
        }
      },
      {
        src: '/Media/videography and editing/Project 9 - Ai generated Video for public Screen TV/House Grill Vermicelli Chicken 720p.mp4',
        poster: '/Media/posters/House Grill Vermicelli Chicken 720p.jpg',
        caption: {
          en: 'Loop 02 · House Grill Vermicelli Chicken storefront clip.',
          fr: 'Boucle 02 · Clip vitrine Vermicelles poulet grillé.',
          vi: 'Vòng lặp 02 · Bún gà nướng.'
        }
      }
    ]
  },

  {
    slug: 'tym-screen-signage',
    legacyId: 'TYMScreenRetailSignage',
    category: 'Brand',
    year: '2026',
    previewSrc: '/Media/v3/preview-13-tym-screen.webp',
    title: {
      en: 'TYM Screen v2.0',
      fr: 'TYM Screen v2.0',
      vi: 'TYM Screen v2.0'
    },
    discipline: {
      en: 'Retail TV Signage Platform',
      fr: 'Plateforme d’affichage TV commerce',
      vi: 'Nền tảng hiển thị TV cửa hàng'
    },
    metaDescription: {
      en: 'Dual-portal retail TV signage platform separating a zero-tech owner studio from agency admin, with live 4K preview, QR ROI tracking, and Android TV playback.',
      fr: 'Plateforme d’affichage TV double portail séparant l’espace commerçant du panneau agence, avec aperçu 4K, suivi QR et lecteur Android TV.',
      vi: 'Nền tảng quản trị TV cửa hàng hai cổng tách biệt giao diện chủ tiệm và quản trị, kèm xem trước 4K, theo dõi QR và ứng dụng Android TV.'
    },
    narrative: {
      en: [
        'Small restaurant and retail owners struggled with USB sticks whenever updating vertical 90-degree storefront TVs. TYM Screen v2.0 replaces manual swaps with a dual-portal system separating a zero-tech /studio owner workspace from /admin agency controls.',
        'The platform pairs Obsidian and Daylight counter themes, a bilingual Gemini promo composer with live 4K TV frame preview, QR scan ROI tracking, and a signed Android/Fire TV player (v1.9.0) with offline SHA-256 media caching and 10-minute outage alerts.'
      ],
      fr: [
        'Les restaurateurs et commerçants peinaient avec les clés USB pour mettre à jour leurs téléviseurs vitrine verticaux à 90 degrés. TYM Screen v2.0 remplace ces manipulations par un double portail séparant un espace commerçant /studio zéro-tech du panneau agence /admin.',
        'La plateforme réunit les modes Obsidian et Jour, un compositeur promotionnel bilingue Gemini avec aperçu TV 4K en direct, le suivi des scans QR et un lecteur Android/Fire TV signé (v1.9.0) avec cache hors ligne SHA-256 et alertes coupure.'
      ],
      vi: [
        'Chủ tiệm ăn và bán lẻ thường gặp bất tiện khi phải rút cắm USB mỗi lần đổi nội dung cho TV dọc 90 độ ngoài mặt tiền. TYM Screen v2.0 thay thế hoàn toàn quy trình thủ công bằng hai cổng tách biệt: /studio siêu gọn cho chủ tiệm và /admin cho quản trị.',
        'Hệ thống gồm hai giao diện Obsidian và Daylight, trình soạn khuyến mãi song ngữ bằng Gemini có xem trước trực tiếp trên khung TV 4K, thống kê lượt quét QR và ứng dụng Android/Fire TV đã ký số (v1.9.0) có bộ nhớ đệm ngoại tuyến SHA-256.'
      ]
    },
    clientType: {
      en: 'In-House Product · TYM Production (Live In-Store)',
      fr: 'Produit maison · TYM Production (en exploitation)',
      vi: 'Sản phẩm nội bộ · TYM Production (Đang chạy thực tế tại tiệm)'
    },
    role: {
      en: 'Product Direction, Dual-Portal UX Specs & Visual Acceptance QA (Non-Coder)',
      fr: 'Direction produit, spécifications UX double portail et contrôle qualité d’acceptation (non-codeur)',
      vi: 'Định hướng sản phẩm, đặc tả UX hai cổng và kiểm duyệt nghiệm thu (Non-Coder)'
    },
    method: {
      en: 'AI-directed web & Android/Fire TV prototyping and acceptance QA via Google AI Studio, Google Gemini, and Google Antigravity (non-coder), enforcing 5% TV overscan safe zones, RBAC separation, and Québec Law 25 compliance.',
      fr: 'Prototypage web et Android/Fire TV dirigé par IA avec contrôle qualité d’acceptation via Google AI Studio, Google Gemini et Google Antigravity (non-codeur), zones sûres TV 5 %, séparation RBAC et conformité Loi 25.',
      vi: 'Chỉ đạo dựng sản phẩm web và Android/Fire TV cùng kiểm duyệt QA qua Google AI Studio, Google Gemini và Google Antigravity (non-coder), đảm bảo vùng an toàn TV 5%, phân quyền RBAC và Luật 25 Québec.'
    },
    deliverables: {
      en: 'Dual-portal web app (/studio & /admin), Obsidian & Daylight UI, bilingual Gemini promo + QR ROI composer, signed 90° Android/Fire TV APK v1.9.0 ($0/mo cloud baseline)',
      fr: 'Application double portail (/studio et /admin), modes Obsidian et Jour, compositeur promo Gemini + suivi QR ROI et APK Android/Fire TV 90° v1.9.0 (coût cloud 0 $/mois)',
      vi: 'Ứng dụng web 2 cổng (/studio & /admin), giao diện Obsidian & Daylight, trình tạo khuyến mãi Gemini + đo QR ROI và ứng dụng Android/Fire TV xoay 90° v1.9.0 ($0/tháng nền cloud)'
    },
    swatches: [
      { hex: '#111110', label: 'Obsidian Studio' },
      { hex: '#F3F1EC', label: 'Daylight Counter' },
      { hex: '#EBB03E', label: 'Promo Frame' }
    ],
    liveUrl: 'https://tym-screen.vercel.app/',
    liveUrlKind: 'liveSite',
    repoUrl: 'https://github.com/lebachanhtruc/tym-screen',
    pairs: [],
    plates: [
      {
        src: '/Media/tym-screen-v2/tym-screen-v2-studio-obsidian.webp',
        width: 1440,
        height: 900,
        caption: {
          en: 'Plate 01 · Obsidian /studio owner workspace with live 4K vertical TV preview.',
          fr: 'Planche 01 · Espace commerçant /studio en mode Obsidian avec aperçu TV 4K en direct.',
          vi: 'Khung hình 01 · Giao diện chủ tiệm /studio chế độ Obsidian cùng khung xem trước TV 4K.'
        }
      },
      {
        src: '/Media/tym-screen-v2/tym-screen-v2-daylight-mode.webp',
        width: 1440,
        height: 900,
        caption: {
          en: 'Plate 02 · Daylight high-contrast theme designed for bright storefront counters.',
          fr: 'Planche 02 · Mode Jour à fort contraste conçu pour les comptoirs très éclairés.',
          vi: 'Khung hình 02 · Chế độ Daylight tương phản cao cho quầy bán hàng sáng đèn.'
        }
      },
      {
        src: '/Media/tym-screen-v2/tym-screen-v2-playlists-ai-tvcs.webp',
        width: 1440,
        height: 900,
        caption: {
          en: 'Plate 03 · 9:16 playlist timeline managing live vertical dish TVCs.',
          fr: 'Planche 03 · Liste de lecture 9:16 pilotant les TVC verticaux en boutique.',
          vi: 'Khung hình 03 · Trình quản lý danh sách phát 9:16 cho các TVC dọc.'
        }
      },
      {
        src: '/Media/tym-screen-v2/tym-screen-v2-promo-ai-qr.webp',
        width: 1440,
        height: 900,
        caption: {
          en: 'Plate 04 · Bilingual Gemini promo banner and trackable QR overlay composer.',
          fr: 'Planche 04 · Compositeur bilingue Gemini de bandeaux promo et codes QR traçables.',
          vi: 'Khung hình 04 · Công cụ Gemini tạo thẻ khuyến mãi song ngữ kèm mã QR đo lượt quét.'
        }
      }
    ],
    videos: []
  },

  {
    slug: 'storefront-menus',
    legacyId: 'MenuDesignAndStorefrontBranding',
    category: 'Print',
    year: '2022 / 2025',
    previewSrc: '/Media/v3/preview-14-storefront-menus.webp',
    title: {
      en: 'Menus & Storefront Vinyl',
      fr: 'Menus et vinyle vitrine',
      vi: 'Thực đơn & decal mặt tiền'
    },
    discipline: {
      en: 'Hospitality Print & Signage',
      fr: 'Imprimé restauration et signalétique',
      vi: 'In ấn nhà hàng và biển hiệu'
    },
    metaDescription: {
      en: 'Bilingual dine-in menus, six-panel takeout tri-folds, and custom cut-vinyl storefront glass decals designed, preflighted, and installed across Montréal.',
      fr: 'Menus bilingues en salle, dépliants 6 faces pour emporter et décalques vinyle découpés sur vitrine conçus et posés à Montréal.',
      vi: 'Thực đơn song ngữ tại quán, menu mang về gấp 6 mặt và decal cắt kính mặt tiền được thiết kế, chế bản và lắp đặt thực tế tại Montréal.'
    },
    narrative: {
      en: [
        'Bilingual dine-in menus, six-panel takeout tri-folds (including Somii Sushi Bar), and custom cut-vinyl storefront window decals built for long-term durability and sidewalk legibility across Montréal neighborhoods.',
        'Every layout, fold allowance, bleed margin, and vector cut path was prepared directly in Adobe Illustrator, InDesign, and Photoshop, coordinated with local printers, and verified during on-site glass installation.'
      ],
      fr: [
        'Menus bilingues en salle, dépliants pour emporter 6 faces (dont Somii Sushi Bar) et décalques vinyle découpés sur vitrine conçus pour résister à l’usage quotidien et rester lisibles depuis la rue à Montréal.',
        'Chaque mise en page, tolérance de pliage, fond perdu et tracé de découpe vectoriel a été monté directement sous Illustrator, InDesign et Photoshop, suivi chez l’imprimeur et posé sur place.'
      ],
      vi: [
        'Thực đơn song ngữ tại quán, menu mang về gấp 6 mặt (gồm Somii Sushi Bar) và decal cắt kính mặt tiền thiết kế bền đẹp, rõ nét từ vỉa hè tại nhiều khu vực ở Montréal.',
        'Toàn bộ bố cục, dung sai đường gấp, lề xén và đường cắt vector được thực hiện trực tiếp bằng Adobe Illustrator, InDesign và Photoshop, phối hợp xưởng in và thi công dán kính tận nơi.'
      ]
    },
    clientType: {
      en: 'Hospitality Print Commissions · Montréal Locations',
      fr: 'Mandats imprimés restauration · Établissements de Montréal',
      vi: 'Dự án in ấn nhà hàng · Các cửa tiệm tại Montréal'
    },
    role: {
      en: 'Print Designer, Prepress & On-Site Signage Installation',
      fr: 'Designer imprimé, prépresse et pose de signalétique sur place',
      vi: 'Thiết kế in ấn, chế bản và thi công dán decal thực tế'
    },
    method: {
      en: '100% Hands-On CMYK Layout, Folding Prepress & Cut-Vinyl Vector Production in Adobe Illustrator, InDesign, and Photoshop (0% AI).',
      fr: 'Mise en page CMJN, prépresse de pliage et vecteurs vinyle 100 % directs sous Adobe Illustrator, InDesign et Photoshop (0 % IA).',
      vi: '100% dàn trang CMYK, chế bản đường gấp và cắt vector decal trực tiếp bằng Adobe Illustrator, InDesign và Photoshop (0% AI).'
    },
    deliverables: {
      en: 'Six-panel tri-fold takeout menu (Somii Sushi), laminated dine-in front/inside menus, custom cut-vinyl window decals',
      fr: 'Menu dépliant 6 faces (Somii Sushi), menus salle recto/verso laminés et décalques vinyle vitrine',
      vi: 'Menu gấp 6 mặt (Somii Sushi), thực đơn bàn mặt ngoài/trong cán màng và bộ decal dán kính mặt tiền'
    },
    swatches: [
      { hex: '#1B1A18', label: 'Matte Vinyl Black' },
      { hex: '#D8B36A', label: 'Foil Accent' },
      { hex: '#F4F1EA', label: 'Uncoated Stock' }
    ],
    pairs: [],
    plates: [
      {
        src: '/Media/quote-showcase/somii-menu-matngoai.webp',
        width: 1024,
        height: 764,
        caption: {
          en: 'Plate 01 · Somii Sushi Bar six-panel tri-fold takeout menu.',
          fr: 'Planche 01 · Menu dépliant 6 faces pour emporter Somii Sushi Bar.',
          vi: 'Khung hình 01 · Thực đơn mang về gấp 6 mặt Somii Sushi Bar.'
        }
      },
      {
        src: '/Media/quote-showcase/menu-tinh-demo.webp',
        width: 1500,
        height: 1000,
        caption: {
          en: 'Plate 02 · Dine-in and counter menu front cover layout.',
          fr: 'Planche 02 · Maquette recto de menu salle et comptoir.',
          vi: 'Khung hình 02 · Bố cục mặt ngoài thực đơn tại quán.'
        }
      },
      {
        src: '/Media/quote-showcase/menu-tinh-trong.webp',
        width: 1275,
        height: 850,
        caption: {
          en: 'Plate 03 · Structured bilingual inside spread typography.',
          fr: 'Planche 03 · Mise en page intérieure bilingue structurée.',
          vi: 'Khung hình 03 · Bố cục trang trong song ngữ rõ ràng.'
        }
      },
      {
        src: '/Media/quote-showcase/decal-kinh-demo.jpg',
        width: 1280,
        height: 960,
        caption: {
          en: 'Plate 04 · Custom storefront glass vinyl decal installed on-site.',
          fr: 'Planche 04 · Pose sur place de décalques vinyle sur vitrine.',
          vi: 'Khung hình 04 · Decal kính mặt tiền thi công lắp đặt thực tế.'
        }
      }
    ],
    videos: []
  }
];

export const V3_FEATURED_PROJECTS: V3Project[] = V3_PROJECTS.filter(
  (project): project is V3Project & { featuredOrder: number } =>
    typeof project.featuredOrder === 'number'
).sort((a, b) => a.featuredOrder - b.featuredOrder);

export function getV3ProjectBySlug(slug: string | null | undefined): V3Project | undefined {
  if (!slug) return undefined;
  return V3_PROJECTS.find((p) => p.slug === slug);
}

export function getNextV3Project(currentSlug: string): V3Project {
  const idx = V3_PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return V3_PROJECTS[0];
  return V3_PROJECTS[(idx + 1) % V3_PROJECTS.length];
}
