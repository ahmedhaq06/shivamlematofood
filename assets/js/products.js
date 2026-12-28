/* Shivam Lemato Food — product data and illustrated packet maker */
(function () {
  'use strict';

  const CATEGORIES = [
    { id: 'all', label: 'All flavours' },
    { id: 'chana', label: 'Chana & Matar' },
    { id: 'dal', label: 'Dal & Bhujia' },
    { id: 'namkeen', label: 'Namkeen Mixes' },
    { id: 'munchies', label: 'Munchies & More' }
  ];

  const PRODUCTS = [
    {
      id: 'full-tanki',
      name: 'Full Tanki',
      photo: 'assets/img/products/full-tanki.webp',
      photoW: 537,
      heroPhoto: 'assets/img/hero/full-tanki.webp',
      heroPhotoW: 537,
      fullName: 'Full Tanki',
      packetLines: ['Full', 'Tanki'],
      packetSize: 44,
      typeLabel: 'Jeera crunch',
      category: 'munchies',
      sf: true,
      colourName: 'Orange',
      pack: '20g',
      price: 5,
      shape: 'Kurkure-style jeera sticks',
      ingredients: 'Jeera (cumin) flavoured crunchy snack',
      description: 'A punchy jeera (cumin) crunch in every handful. Light, crackly and made for chai-time.',
      palette: {
        base: '#F47A1F', dark: '#A83E05', light: '#FFC078', seal: '#FFD9A8',
        name: '#FFF8E7', nameStroke: '#7A2A05', badgeBg: '#FFF8E7', badgeInk: '#C91F1A',
        cardBg: '#FFE3CD', cardBg2: '#FFF3E8', tagInk: '#8A3407', motif: 'crisps'
      }
    },
    {
      id: 'mushroom',
      name: 'Mushroom',
      photo: 'assets/img/products/mushroom.webp',
      photoW: 695,
      heroPhoto: 'assets/img/hero/mushroom.webp',
      heroPhotoW: 536,
      fullName: 'Mushroom',
      packetLines: ['Mushroom'],
      packetSize: 36,
      typeLabel: 'Mushroom-shaped crunch',
      category: 'munchies',
      sf: true,
      colourName: 'Green',
      pack: '20g',
      price: null,
      shape: 'Mushroom-shaped',
      ingredients: 'Mushroom-shaped namkeen snack',
      description: 'Fun mushroom shapes with a crisp, masaledaar bite — a snack that is as playful as it is tasty.',
      palette: {
        base: '#3E9B4F', dark: '#1B5C2C', light: '#86D18E', seal: '#CDEBCB',
        name: '#FFF8E7', nameStroke: '#103D1D', badgeBg: '#FFF8E7', badgeInk: '#1B5C2C',
        cardBg: '#DDF2DD', cardBg2: '#EFF9EC', tagInk: '#1B5C2C', motif: 'mushroom'
      }
    },
    {
      id: 'chakna',
      name: 'Chakna',
      photo: 'assets/img/products/chakna.webp',
      photoW: 687,
      heroPhoto: 'assets/img/hero/chakna.webp',
      heroPhotoW: 546,
      fullName: 'Chakna',
      packetLines: ['Chakna'],
      packetSize: 44,
      typeLabel: 'Sev muri',
      category: 'namkeen',
      sf: false,
      colourName: 'Red',
      pack: null,
      price: null,
      shape: 'Sev muri',
      ingredients: 'Puffed rice and sev',
      description: 'Classic sev muri — light puffed rice tossed with crunchy sev for an easy, anytime chakna.',
      palette: {
        base: '#D9342B', dark: '#8B1713', light: '#FF8A73', seal: '#FFD3C4',
        name: '#FFF8E7', nameStroke: '#5B0B08', badgeBg: '#FFF8E7', badgeInk: '#B91C1C',
        cardBg: '#FADBD7', cardBg2: '#FFF0EC', tagInk: '#8B1713', motif: 'sev'
      }
    },
    {
      id: 'hing-chana',
      name: 'Hing Chana',
      photo: 'assets/img/products/hing-chana.webp',
      photoW: 707,
      fullName: 'Hing Chana',
      packetLines: ['Hing', 'Chana'],
      packetSize: 44,
      typeLabel: 'Hing chana',
      category: 'chana',
      sf: true,
      colourName: 'Blue',
      pack: '20g',
      price: 5,
      shape: 'Whole chana',
      ingredients: 'Chana with hing (asafoetida)',
      description: 'Chatpata chana with a hing (asafoetida) kick — crunchy, zesty and hard to stop at one.',
      palette: {
        base: '#2F6FCC', dark: '#153D84', light: '#7DB1F5', seal: '#C9DFFB',
        name: '#FFF8E7', nameStroke: '#0C2859', badgeBg: '#FFF8E7', badgeInk: '#1D4FA3',
        cardBg: '#DCE9FB', cardBg2: '#EEF5FE', tagInk: '#153D84', motif: 'chana'
      }
    },
    {
      id: 'hara-matar',
      name: 'Hara Matar',
      photo: 'assets/img/products/hara-matar.webp',
      photoW: 695,
      fullName: 'Hara Matar',
      packetLines: ['Hara', 'Matar'],
      packetSize: 44,
      typeLabel: 'Green pea namkeen',
      category: 'chana',
      sf: true,
      colourName: 'Green',
      pack: '20g',
      price: 5,
      shape: 'Whole green peas',
      ingredients: 'Green peas (hara matar)',
      description: 'Plump green peas, fried crisp and tossed in a zesty masala — bright, crunchy and totally snackable.',
      palette: {
        base: '#2F9A58', dark: '#155F37', light: '#79D295', seal: '#C4EBCF',
        name: '#FFF8E7', nameStroke: '#0B3B21', badgeBg: '#FFF8E7', badgeInk: '#166534',
        cardBg: '#D9F0DF', cardBg2: '#EEF9F1', tagInk: '#155F37', motif: 'peas'
      }
    },
    {
      id: 'bhujia',
      name: 'Bhujia',
      photo: 'assets/img/products/bhujia.webp',
      photoW: 621,
      fullName: 'Bhujia',
      packetLines: ['Bhujia'],
      packetSize: 42,
      typeLabel: 'Crispy bhujia',
      category: 'dal',
      sf: true,
      colourName: 'Yellow',
      pack: '18g',
      price: null,
      shape: 'Fine sev',
      ingredients: 'Bhujia',
      description: 'Fine, crisp bhujia with a savoury desi masala — the classic topping and the perfect solo munch.',
      palette: {
        base: '#FFC634', dark: '#D08605', light: '#FFE38B', seal: '#FFF0BC',
        name: '#4B1F04', nameStroke: '', badgeBg: '#FFF8E7', badgeInk: '#8A3B05',
        cardBg: '#FFF1C7', cardBg2: '#FFF9E6', tagInk: '#6B3B05', motif: 'bhujia'
      }
    },
    {
      id: 'moong-daal',
      name: 'Moong Daal',
      photo: 'assets/img/products/moong-daal.webp',
      photoW: 656,
      fullName: 'Moong Daal',
      packetLines: ['Moong', 'Daal'],
      packetSize: 41,
      typeLabel: 'Moong dal namkeen',
      category: 'dal',
      sf: false,
      colourName: 'Navy Blue',
      pack: '18g',
      price: null,
      shape: 'Moong dal',
      ingredients: 'Moong dal',
      description: 'Light, crispy moong dal with a simple salted masala — the easy, everyday namkeen for every tea break.',
      palette: {
        base: '#21346D', dark: '#0E1A42', light: '#4B64AD', seal: '#A9B6DF',
        name: '#FFF6DF', nameStroke: '#060B1F', badgeBg: '#FFF6DF', badgeInk: '#B45309',
        cardBg: '#DCE2F4', cardBg2: '#EDF0FA', tagInk: '#21346D', motif: 'moong'
      }
    },
    {
      id: 'mixture',
      name: 'Mixture',
      photo: 'assets/img/products/mixture.webp',
      photoW: 663,
      fullName: 'Mixture',
      packetLines: ['Mixture'],
      packetSize: 39,
      typeLabel: 'Namkeen mixture',
      category: 'namkeen',
      sf: false,
      colourName: 'Red',
      pack: '20g',
      price: null,
      shape: 'Mixed namkeen',
      ingredients: 'Mixed namkeen',
      description: 'A little of everything — a crunchy, chatpata namkeen mix for the ultimate masaledaar handful.',
      palette: {
        base: '#C92F2A', dark: '#7D1412', light: '#F5846B', seal: '#FFC9B8',
        name: '#FFF8E7', nameStroke: '#4E0907', badgeBg: '#FFF8E7', badgeInk: '#A51F1B',
        cardBg: '#F9DAD5', cardBg2: '#FDEEEB', tagInk: '#7D1412', motif: 'mixture'
      }
    },
    {
      id: 'popcorn',
      name: 'Popcorn',
      photo: 'assets/img/products/popcorn.webp',
      photoW: 643,
      fullName: 'Popcorn',
      packetLines: ['Popcorn'],
      packetSize: 38,
      typeLabel: 'Popcorn',
      category: 'munchies',
      sf: false,
      colourName: 'Yellow & White',
      pack: '20g',
      price: null,
      shape: 'Popcorn kernels',
      ingredients: 'Popcorn',
      description: 'Fluffy, crunchy popcorn with a light masaledaar finish — the snack that makes movie nights and chai breaks better.',
      palette: {
        base: '#FFD447', dark: '#E49A12', light: '#FFE996', seal: '#FFF4CD',
        name: '#5B1A0A', nameStroke: '', badgeBg: '#FFF8E7', badgeInk: '#B45309',
        cardBg: '#FFF2C4', cardBg2: '#FFF9E3', tagInk: '#7A3B05', motif: 'popcorn'
      }
    },
    {
      id: 'chura-badam',
      name: 'Chura Badam',
      photo: 'assets/img/products/chura-badam.webp',
      photoW: 700,
      fullName: 'Chura (Chura Badam)',
      packetLines: ['Chura', 'Badam'],
      packetSize: 41,
      typeLabel: 'Chura & badam',
      category: 'munchies',
      sf: false,
      colourName: 'Pink',
      pack: '20g',
      price: null,
      shape: 'Chura flakes with badam',
      ingredients: 'Chura (flattened rice) and badam',
      description: 'Light, crisp chura with badam for a chatpata desi crunch — a simple, tasty companion for evening chai.',
      palette: {
        base: '#EF5D8C', dark: '#A82756', light: '#FFA6C1', seal: '#FFD3DF',
        name: '#FFF8E7', nameStroke: '#65122F', badgeBg: '#FFF8E7', badgeInk: '#B02356',
        cardBg: '#FBDDE8', cardBg2: '#FEEDF3', tagInk: '#8A2146', motif: 'chura'
      }
    },
    {
      id: 'masala-kaju',
      name: 'Masala Kaju',
      photo: 'assets/img/products/masala-kaju.webp',
      photoW: 545,
      heroPhoto: 'assets/img/hero/masala-kaju.webp',
      heroPhotoW: 545,
      fullName: 'Masala Kaju',
      packetLines: ['Masala', 'Kaju'],
      packetSize: 34,
      typeLabel: 'Masala kaju namkeen',
      category: 'munchies',
      sf: false,
      colourName: 'Purple & White',
      pack: '20g',
      price: 5,
      shape: 'Masala-coated cashew pieces',
      ingredients: 'Masala-coated kaju (cashew) snack',
      description: 'Crunchy cashew pieces coated in a punchy masala — light, crispy and made for every chai break.',
      palette: {
        base: '#6A3FA0', dark: '#3B1F68', light: '#A97EDB', seal: '#E4D4F7',
        name: '#FFF8E7', nameStroke: '#2A124D', badgeBg: '#FFF8E7', badgeInk: '#5B2188',
        cardBg: '#EADFF7', cardBg2: '#F6F0FC', tagInk: '#4A2378', motif: 'kaju'
      }
    }
  ];

  const MOTIFS = {
    crisps: `
      <g fill="none" stroke-linecap="round">
        <path d="M24 90 Q30 56 56 36" stroke="#7A3505" stroke-width="16"/><path d="M24 90 Q30 56 56 36" stroke="#FFD66B" stroke-width="11"/>
        <path d="M46 98 Q50 64 86 46" stroke="#7A3505" stroke-width="16"/><path d="M46 98 Q50 64 86 46" stroke="#FFE08A" stroke-width="11"/>
        <path d="M24 56 Q52 42 88 66" stroke="#7A3505" stroke-width="16"/><path d="M24 56 Q52 42 88 66" stroke="#FFC957" stroke-width="11"/>
        <path d="M42 34 Q68 36 94 86" stroke="#7A3505" stroke-width="16"/><path d="M42 34 Q68 36 94 86" stroke="#FFD66B" stroke-width="11"/>
      </g>
      <g fill="#6E3004">
        <circle cx="34" cy="68" r="2.2"/><circle cx="62" cy="56" r="2"/><circle cx="74" cy="80" r="2"/>
        <circle cx="50" cy="84" r="1.8"/><circle cx="54" cy="46" r="1.8"/><circle cx="82" cy="60" r="1.8"/>
      </g>`,
    mushroom: `
      <g stroke="#6B3B12" stroke-width="2.8" stroke-linejoin="round">
        <g transform="translate(37 58) rotate(-8)">
          <rect x="-6" y="-2" width="12" height="25" rx="5.5" fill="#FFF2D9"/>
          <path d="M-20 0 Q-20 -22 0 -22 Q20 -22 20 0 Z" fill="#F27B3B"/>
          <circle cx="-8" cy="-11" r="3.2" fill="#FFE2BD" stroke="none"/><circle cx="6" cy="-13" r="2.5" fill="#FFE2BD" stroke="none"/><circle cx="1" cy="-5" r="2" fill="#FFE2BD" stroke="none"/>
        </g>
        <g transform="translate(82 64) rotate(9)">
          <rect x="-5.5" y="-2" width="11" height="21" rx="5" fill="#FFF2D9"/>
          <path d="M-18 0 Q-18 -19 0 -19 Q18 -19 18 0 Z" fill="#FFD166"/>
          <circle cx="-6" cy="-10" r="2.8" fill="#FFF2D9" stroke="none"/><circle cx="6" cy="-9" r="2.3" fill="#FFF2D9" stroke="none"/>
        </g>
        <g transform="translate(60 88) rotate(2)">
          <rect x="-6" y="-2" width="12" height="20" rx="5" fill="#FFF2D9"/>
          <path d="M-19 0 Q-19 -20 0 -20 Q19 -20 19 0 Z" fill="#FFC857"/>
          <circle cx="-7" cy="-10" r="3" fill="#FFF2D9" stroke="none"/><circle cx="7" cy="-11" r="2.3" fill="#FFF2D9" stroke="none"/>
        </g>
      </g>`,
    sev: `
      <g fill="#FFF3D6" stroke="#A85E12" stroke-width="2.2">
        <ellipse cx="30" cy="38" rx="10" ry="6" transform="rotate(-25 30 38)"/>
        <ellipse cx="74" cy="28" rx="10" ry="6" transform="rotate(20 74 28)"/>
        <ellipse cx="94" cy="68" rx="9" ry="5.5" transform="rotate(-30 94 68)"/>
        <ellipse cx="34" cy="88" rx="10" ry="6" transform="rotate(25 34 88)"/>
        <ellipse cx="86" cy="98" rx="9" ry="5.5" transform="rotate(10 86 98)"/>
      </g>
      <g fill="none" stroke-linecap="round">
        <path d="M44 64 C30 58 36 42 52 46 C68 50 62 70 46 68 C34 66 40 82 58 80" stroke="#7A3505" stroke-width="11"/>
        <path d="M44 64 C30 58 36 42 52 46 C68 50 62 70 46 68 C34 66 40 82 58 80" stroke="#FFC83D" stroke-width="6.5"/>
        <path d="M72 60 Q86 52 92 64 Q96 74 82 78" stroke="#7A3505" stroke-width="11"/>
        <path d="M72 60 Q86 52 92 64 Q96 74 82 78" stroke="#FFB81F" stroke-width="6.5"/>
      </g>`,
    beet: `
      <g stroke="#5E1233" stroke-width="2.8" stroke-linejoin="round">
        <path d="M18 54 Q32 38 50 46 Q64 53 78 41 Q92 30 104 44 Q94 60 78 62 Q62 72 46 64 Q32 57 18 54 Z" fill="#F58CB0"/>
        <path d="M20 84 Q38 68 58 76 Q74 84 94 68 Q102 80 88 92 Q70 102 50 94 Q36 88 20 84 Z" fill="#FFB3CC"/>
        <path d="M42 34 Q54 22 68 28 Q62 42 48 44 Z" fill="#4E9A4F"/>
      </g>
      <g fill="none" stroke="#FFD9E5" stroke-width="2.6" stroke-linecap="round">
        <path d="M34 48 Q44 44 54 48"/><path d="M68 46 Q78 38 90 42"/><path d="M36 80 Q46 74 56 77"/>
      </g>
      <g fill="#8C2149">
        <circle cx="40" cy="61" r="1.8"/><circle cx="66" cy="62" r="1.8"/><circle cx="84" cy="55" r="1.6"/>
        <circle cx="66" cy="88" r="1.8"/><circle cx="84" cy="84" r="1.6"/>
      </g>`,
    chana: `
      <g stroke="#7A4A0A" stroke-width="2.5">
        <circle cx="42" cy="42" r="15" fill="#F5C65C"/>
        <circle cx="74" cy="38" r="13" fill="#FFD77A"/>
        <circle cx="86" cy="64" r="14" fill="#F2B84B"/>
        <circle cx="56" cy="68" r="16" fill="#FFD06B"/>
        <circle cx="30" cy="72" r="12" fill="#F7CB66"/>
        <circle cx="66" cy="92" r="11" fill="#F5C65C"/>
      </g>
      <g fill="none" stroke="#FFF2C2" stroke-width="2.4" stroke-linecap="round" opacity=".9">
        <path d="M34 37 Q38 32 44 32"/><path d="M67 34 Q71 29 77 30"/><path d="M80 59 Q85 55 90 58"/>
        <path d="M49 63 Q55 58 61 60"/><path d="M24 68 Q27 64 32 64"/><path d="M60 88 Q64 84 69 85"/>
      </g>
      <g fill="#7A4A0A">
        <circle cx="46" cy="48" r="1.8"/><circle cx="72" cy="44" r="1.6"/><circle cx="90" cy="70" r="1.7"/>
        <circle cx="58" cy="78" r="1.8"/><circle cx="32" cy="78" r="1.6"/>
      </g>
      <path d="M22 32 Q26 22 38 24 Q34 34 22 32 Z" fill="#3E9147" stroke="#1F5A27" stroke-width="2"/>`,
    chanaBhujia: `
      <g fill="none" stroke-linecap="round">
        <path d="M20 40 Q34 28 46 40 Q56 52 70 40 Q82 30 96 40" stroke="#7A4A0A" stroke-width="10"/><path d="M20 40 Q34 28 46 40 Q56 52 70 40 Q82 30 96 40" stroke="#FFC83D" stroke-width="6"/>
        <path d="M20 102 Q34 90 46 102 Q58 114 72 102 Q84 92 98 102" stroke="#7A4A0A" stroke-width="10"/><path d="M20 102 Q34 90 46 102 Q58 114 72 102 Q84 92 98 102" stroke="#FFD35A" stroke-width="6"/>
        <path d="M24 68 Q40 56 54 68 Q68 80 84 68 Q92 62 98 66" stroke="#7A4A0A" stroke-width="10"/><path d="M24 68 Q40 56 54 68 Q68 80 84 68 Q92 62 98 66" stroke="#FFC83D" stroke-width="6"/>
      </g>
      <g stroke="#7A4A0A" stroke-width="2.5">
        <circle cx="36" cy="56" r="13" fill="#F5C65C"/>
        <circle cx="66" cy="84" r="12" fill="#FFD77A"/>
        <circle cx="86" cy="44" r="11" fill="#F2B84B"/>
      </g>
      <g fill="none" stroke="#FFF2C2" stroke-width="2.2" stroke-linecap="round">
        <path d="M29 52 Q33 47 39 47"/><path d="M60 80 Q64 75 70 76"/><path d="M81 40 Q85 36 90 38"/>
      </g>`,
    peas: `
      <g stroke="#14572B" stroke-width="2.5">
        <circle cx="40" cy="42" r="14" fill="#43B05C"/>
        <circle cx="68" cy="36" r="12" fill="#68C96B"/>
        <circle cx="86" cy="58" r="13" fill="#35A053"/>
        <circle cx="56" cy="64" r="15" fill="#4FBD63"/>
        <circle cx="30" cy="70" r="12" fill="#68C96B"/>
        <circle cx="66" cy="88" r="11" fill="#43B05C"/>
        <circle cx="44" cy="93" r="8" fill="#68C96B"/>
      </g>
      <g fill="none" stroke="#C8F5B0" stroke-width="2.6" stroke-linecap="round">
        <path d="M32 38 Q36 32 43 32"/><path d="M61 33 Q65 28 71 29"/><path d="M80 54 Q85 49 90 53"/>
        <path d="M49 59 Q55 54 62 56"/><path d="M24 66 Q28 62 33 63"/><path d="M61 85 Q65 81 70 82"/>
      </g>
      <path d="M82 26 Q94 20 100 28 Q92 38 82 26 Z" fill="#2F8A4C" stroke="#14572B" stroke-width="2"/>`,
    bhujia: `
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 52 C34 22 86 24 92 50 C98 76 56 86 38 72 C22 60 36 42 58 44 C80 46 84 66 64 72 C50 76 42 64 54 57" stroke="#7A3505" stroke-width="13"/>
        <path d="M22 52 C34 22 86 24 92 50 C98 76 56 86 38 72 C22 60 36 42 58 44 C80 46 84 66 64 72 C50 76 42 64 54 57" stroke="#FFD45A" stroke-width="7.5"/>
        <path d="M24 84 Q40 102 64 98 Q88 94 98 76" stroke="#7A3505" stroke-width="11"/>
        <path d="M24 84 Q40 102 64 98 Q88 94 98 76" stroke="#FFC83D" stroke-width="6"/>
        <path d="M26 34 Q38 18 58 20" stroke="#7A3505" stroke-width="11"/>
        <path d="M26 34 Q38 18 58 20" stroke="#FFE08A" stroke-width="6"/>
      </g>`,
    moong: `
      <g stroke="#5E520A" stroke-width="2.4">
        <ellipse cx="34" cy="38" rx="8.5" ry="12.5" transform="rotate(-32 34 38)" fill="#F2D24B"/>
        <ellipse cx="64" cy="32" rx="8.5" ry="12.5" transform="rotate(14 64 32)" fill="#FFE478"/>
        <ellipse cx="88" cy="48" rx="8.5" ry="12.5" transform="rotate(42 88 48)" fill="#DDBB3A"/>
        <ellipse cx="44" cy="66" rx="8.5" ry="12.5" transform="rotate(24 44 66)" fill="#FFE478"/>
        <ellipse cx="74" cy="70" rx="8.5" ry="12.5" transform="rotate(-22 74 70)" fill="#F2D24B"/>
        <ellipse cx="30" cy="90" rx="8.5" ry="12.5" transform="rotate(58 30 90)" fill="#DDBB3A"/>
        <ellipse cx="58" cy="96" rx="8.5" ry="12.5" transform="rotate(-38 58 96)" fill="#FFE478"/>
        <ellipse cx="92" cy="82" rx="8.5" ry="12.5" transform="rotate(16 92 82)" fill="#F2D24B"/>
      </g>
      <g fill="none" stroke="#FFF6C9" stroke-width="2.2" stroke-linecap="round" opacity=".9">
        <path d="M30 36 Q30 31 33 28"/><path d="M61 32 Q61 27 63 24"/><path d="M86 46 Q88 41 91 39"/>
        <path d="M42 64 Q42 59 44 56"/><path d="M72 68 Q70 63 68 61"/><path d="M88 80 Q90 75 93 73"/>
      </g>`,
    mixture: `
      <g fill="none" stroke-linecap="round">
        <path d="M16 42 Q28 24 44 36 Q56 46 70 32" stroke="#7A3505" stroke-width="10"/><path d="M16 42 Q28 24 44 36 Q56 46 70 32" stroke="#FFC83D" stroke-width="6"/>
        <path d="M34 100 Q48 88 62 96 Q76 104 92 92" stroke="#7A3505" stroke-width="10"/><path d="M34 100 Q48 88 62 96 Q76 104 92 92" stroke="#FFD35A" stroke-width="6"/>
      </g>
      <g stroke="#6B3B12" stroke-width="2.4" stroke-linejoin="round">
        <g transform="translate(82 48) rotate(22)">
          <ellipse cx="-7" cy="0" rx="9" ry="11.5" fill="#E8B06A"/><ellipse cx="8" cy="0" rx="9" ry="11.5" fill="#F3C381"/>
        </g>
        <circle cx="38" cy="74" r="13" fill="#F5C65C"/>
        <path d="M74 72 l9 -7 l11 8 l-8 10 l-12 -2 z" fill="#FFE9B0"/>
        <path d="M42 46 l8 -6 l9 7 l-7 8 l-9 -2 z" fill="#FFE9B0"/>
      </g>
      <g fill="none" stroke="#FFF2C2" stroke-width="2.2" stroke-linecap="round">
        <path d="M31 70 Q35 65 41 65"/>
      </g>
      <g fill="#6B3B12"><circle cx="42" cy="79" r="1.7"/><circle cx="80" cy="50" r="1.6"/></g>
      <path d="M20 88 Q18 74 28 68 Q38 80 20 88 Z" fill="#3E9147" stroke="#1F5A27" stroke-width="2"/>`,
    popcorn: `
      <g stroke="#7A5512" stroke-width="2.5" stroke-linejoin="round">
        <g transform="translate(38 46)">
          <circle cx="-11" cy="2" r="10" fill="#FFF6DF"/><circle cx="2" cy="-8" r="11" fill="#FFFDF5"/>
          <circle cx="13" cy="4" r="10" fill="#FFEFC2"/><circle cx="0" cy="10" r="10" fill="#FFF6DF"/>
          <path d="M-4 6 Q2 12 8 5" fill="none" stroke="#E0A82E" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g transform="translate(82 64) scale(.86)">
          <circle cx="-11" cy="2" r="10" fill="#FFF6DF"/><circle cx="2" cy="-8" r="11" fill="#FFFDF5"/>
          <circle cx="13" cy="4" r="10" fill="#FFEFC2"/><circle cx="0" cy="10" r="10" fill="#FFF6DF"/>
          <path d="M-4 6 Q2 12 8 5" fill="none" stroke="#E0A82E" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g transform="translate(46 88) scale(.78)">
          <circle cx="-11" cy="2" r="10" fill="#FFF6DF"/><circle cx="2" cy="-8" r="11" fill="#FFFDF5"/>
          <circle cx="13" cy="4" r="10" fill="#FFEFC2"/><circle cx="0" cy="10" r="10" fill="#FFF6DF"/>
          <path d="M-4 6 Q2 12 8 5" fill="none" stroke="#E0A82E" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <path d="M92 34 q5 -8 11 -1 q7 3 1 10 q-8 4 -12 -9 z" fill="#FFD447"/>
      </g>`,
    chura: `
      <g stroke="#8A5A1B" stroke-width="2.4" stroke-linejoin="round">
        <path d="M20 42 Q32 30 48 34 Q46 50 32 54 Q20 52 20 42 Z" fill="#FFF1D4"/>
        <path d="M62 26 Q76 22 88 32 Q82 46 66 44 Q58 36 62 26 Z" fill="#FFE6B8"/>
        <path d="M28 76 Q42 64 56 70 Q54 86 38 90 Q26 86 28 76 Z" fill="#FFE6B8"/>
        <path d="M72 60 Q86 56 98 68 Q90 82 74 78 Q64 70 72 60 Z" fill="#FFF1D4"/>
        <g transform="translate(58 52) rotate(-28)">
          <ellipse cx="0" cy="0" rx="8.5" ry="15.5" fill="#C98B4E"/>
          <path d="M0 -12 Q5 0 0 12" fill="none" stroke="#8F5A25" stroke-width="1.8"/>
        </g>
        <g transform="translate(86 94) rotate(25)">
          <ellipse cx="0" cy="0" rx="7.5" ry="13" fill="#D89C5E"/>
          <path d="M0 -10 Q4 0 0 10" fill="none" stroke="#8F5A25" stroke-width="1.8"/>
        </g>
      </g>
      <g fill="none" stroke="#C9925A" stroke-width="2" stroke-linecap="round">
        <path d="M28 42 Q34 38 40 39"/><path d="M70 31 Q76 29 82 32"/><path d="M36 77 Q42 72 48 73"/><path d="M80 65 Q86 64 91 68"/>
      </g>`,
    kaju: `
      <g stroke="#7A4A0A" stroke-width="2.6" stroke-linejoin="round">
        <g transform="translate(42 44) rotate(-28)">
          <path d="M-14 0 C-14 -14 6 -16 16 -6 C22 0 14 8 6 6 C-2 4 -4 10 -10 10 C-16 10 -16 4 -14 0 Z" fill="#F5C65C"/>
          <path d="M-8 -2 Q0 -6 8 -1" fill="none" stroke="#FFF2C2" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g transform="translate(82 34) rotate(24)">
          <path d="M-13 0 C-13 -13 5 -15 15 -6 C21 0 13 8 5 6 C-2 4 -4 9 -9 9 C-15 9 -15 4 -13 0 Z" fill="#FFD77A"/>
          <path d="M-7 -2 Q0 -6 7 -1" fill="none" stroke="#FFF2C2" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g transform="translate(56 76) rotate(8)">
          <path d="M-14 0 C-14 -14 6 -16 16 -6 C22 0 14 8 6 6 C-2 4 -4 10 -10 10 C-16 10 -16 4 -14 0 Z" fill="#E8A84B"/>
          <path d="M-8 -2 Q0 -6 8 -1" fill="none" stroke="#FFE9B0" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g transform="translate(88 84) rotate(-14)">
          <path d="M-10 0 C-10 -10 4 -12 12 -4 C16 0 10 6 4 5 C-1 4 -3 8 -7 8 C-12 8 -12 3 -10 0 Z" fill="#F5C65C"/>
          <path d="M-5 -1 Q0 -5 5 -1" fill="none" stroke="#FFF2C2" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </g>
      <path d="M18 80 Q24 66 38 68 Q34 82 18 80 Z" fill="#3E9147" stroke="#1F5A27" stroke-width="2"/>`
  };

  function escapeXML(value) {
    return String(value).replace(/[<>&"']/g, function (ch) {
      return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[ch];
    });
  }

  let uidCounter = 0;

  function packetSVG(product, options) {
    const p = product.palette;
    const opts = options || {};
    const uid = 'pk' + (++uidCounter);
    const showPrice = product.price != null && opts.priceBadge !== false;
    const size = product.packetSize || 42;
    const lines = product.packetLines || [product.name];
    const strokeAttr = p.nameStroke ? 'stroke="' + p.nameStroke + '" stroke-width="5" paint-order="stroke" stroke-linejoin="round"' : '';

    let nameMarkup;
    if (lines.length > 1) {
      const secondY = 140 + Math.round(size * 0.9);
      nameMarkup = '<text x="140" y="140" text-anchor="middle" font-family="\'Baloo 2\', \'Trebuchet MS\', sans-serif" font-weight="800" font-size="' + size + '" fill="' + p.name + '" ' + strokeAttr + '>'
        + '<tspan x="140" y="140">' + escapeXML(lines[0]) + '</tspan>'
        + '<tspan x="140" y="' + secondY + '">' + escapeXML(lines[1]) + '</tspan></text>';
    } else {
      nameMarkup = '<text x="140" y="158" text-anchor="middle" font-family="\'Baloo 2\', \'Trebuchet MS\', sans-serif" font-weight="800" font-size="' + size + '" fill="' + p.name + '" ' + strokeAttr + '>' + escapeXML(lines[0]) + '</text>';
    }

    const priceBadge = showPrice ? `
      <g transform="translate(227 79) rotate(8)">
        <circle r="22" fill="#FFF8E7" stroke="#7A1410" stroke-width="2.4"/>
        <text x="0" y="-2" text-anchor="middle" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="7.6" letter-spacing=".7" fill="#7A1410">MRP</text>
        <text x="0" y="15" text-anchor="middle" font-family="'Baloo 2', 'Trebuchet MS', sans-serif" font-weight="800" font-size="18" fill="#C91F1A">₹${escapeXML(product.price)}</text>
      </g>` : '';

    return `
    <svg class="packet-svg" viewBox="0 0 280 332" role="presentation" focusable="false" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${p.light}"/>
          <stop offset=".32" stop-color="${p.base}"/>
          <stop offset="1" stop-color="${p.dark}"/>
        </linearGradient>
        <radialGradient id="${uid}-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#fff" stop-opacity=".34"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
        <pattern id="${uid}-seal" width="10" height="24" patternUnits="userSpaceOnUse">
          <rect width="10" height="24" fill="${p.seal}"/>
          <rect x="5" width="5" height="24" fill="#000" opacity=".1"/>
        </pattern>
        <filter id="${uid}-blur" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="5"/>
        </filter>
      </defs>
      <ellipse cx="140" cy="315" rx="92" ry="9" fill="#4A1A0C" opacity=".24" filter="url(#${uid}-blur)"/>
      <g transform="rotate(-4 140 166)">
        <rect x="44" y="32" width="192" height="24" rx="4" fill="url(#${uid}-seal)"/>
        <path d="M46 54 Q38 170 48 284 Q64 295 140 295 Q216 295 232 284 Q242 170 234 54 Z" fill="url(#${uid}-body)" stroke="${p.dark}" stroke-opacity=".45" stroke-width="1.5"/>
        <rect x="48" y="280" width="184" height="21" rx="4" fill="url(#${uid}-seal)"/>
        <path d="M58 66 Q50 170 60 270 Q67 272 67 263 Q58 170 65 70 Z" fill="#fff" opacity=".2"/>
        <path d="M223 66 Q231 170 220 270 Q213 272 213 263 Q222 170 215 70 Z" fill="#000" opacity=".14"/>
        <circle cx="140" cy="186" r="108" fill="url(#${uid}-glow)"/>
        <rect x="56" y="67" width="168" height="33" rx="16.5" fill="${p.badgeBg}" opacity=".97"/>
        <text x="140" y="90.5" text-anchor="middle" font-family="'Baloo 2', 'Trebuchet MS', sans-serif" font-weight="800" font-size="23" fill="${p.badgeInk}">Shivam<tspan font-size="8.6" letter-spacing="1.1" dx="3">LEMATO FOOD</tspan></text>
        ${nameMarkup}
        <circle cx="140" cy="231" r="38" fill="#fff" fill-opacity=".2" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="3 4"/>
        <g transform="translate(100.4 191.4) scale(0.66)">
          ${MOTIFS[p.motif] || ''}
        </g>
        ${priceBadge}
      </g>
    </svg>`;
  }

  function productArt(product, options) {
    if (!product.photo) return packetSVG(product, options);
    const opts = options || {};
    const alt = (product.fullName || product.name) + ' snack pack by Shivam Lemato Food';
    return '<img class="product-photo" src="' + escapeXML(product.photo) + '" alt="' + escapeXML(alt) + '"'
      + ' width="' + product.photoW + '" height="760"'
      + (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"')
      + ' decoding="async" draggable="false">';
  }

  function getProduct(id) {
    return PRODUCTS.find(function (product) { return product.id === id; }) || null;
  }

  function categoryLabel(id) {
    const category = CATEGORIES.find(function (item) { return item.id === id; });
    return category ? category.label : '';
  }

  window.ShivamFoods = {
    PRODUCTS: PRODUCTS,
    CATEGORIES: CATEGORIES,
    getProduct: getProduct,
    categoryLabel: categoryLabel,
    packetSVG: packetSVG,
    productArt: productArt
  };
})();
