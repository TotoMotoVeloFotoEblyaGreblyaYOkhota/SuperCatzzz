import { getCurrentLang, t3 } from './i18n';
import { ActionContext, Hotspot } from './types';

function loc(ru: string, en: string, es: string): string {
  return t3(getCurrentLang(), ru, en, es);
}

/**
 * Extra Gobliins-style pixel-art humor props & bonus mini-puzzles injected into
 * each of the 10 rooms without touching core solution dependencies (zero softlocks!).
 */
const LEVEL_GAG_HOTSPOTS: Record<number, () => Hotspot[]> = {
  1: () => [
    {
      id: 'gag_duck_1',
      name: loc('Резиновая уточка «Кряк-Дипломат»', 'Rubber Duck "Quack Diplomat"', 'Pato de goma «Cuac Diplomático»'),
      visual: 'rubber_duck',
      x: 525,
      y: 575,
      w: 58,
      h: 54,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_sock_1',
      name: loc('Вонючий носок мага', 'Stinky Wizard Sock', 'Calcetín apestoso de mago'),
      visual: 'stinky_sock',
      x: 245,
      y: 495,
      w: 56,
      h: 60,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  2: () => [
    {
      id: 'gag_mug_2',
      name: loc('Кружка кофе «Турбо-Мяу»', 'Turbo-Meow Coffee Mug', 'Taza de café «Turbo-Miau»'),
      visual: 'coffee_mug',
      x: 285,
      y: 552,
      w: 54,
      h: 54,
      zoneId: 'left',
      remoteMagic: true,
    },
    {
      id: 'gag_cheese_2',
      name: loc('Магический сыр «Гауда-64»', 'Magic Cheese "Gouda-64"', 'Queso mágico «Gouda-64»'),
      visual: 'magic_cheese',
      x: 840,
      y: 562,
      w: 58,
      h: 52,
      zoneId: 'right',
      remoteMagic: true,
    },
  ],
  3: () => [
    {
      id: 'gag_duster_3',
      name: loc('Перьевая метёлка от звёздной пыли', 'Stardust Feather Duster', 'Plumero antipolvo estelar'),
      visual: 'feather_duster',
      x: 335,
      y: 555,
      w: 58,
      h: 62,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_mouse_3',
      name: loc('Заводная мышь «Сквик-3000»', 'Wind-up Mouse "Squeak-3000"', 'Ratón de cuerda «Squeak-3000»'),
      visual: 'windup_mouse',
      x: 790,
      y: 565,
      w: 62,
      h: 50,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  4: () => [
    {
      id: 'gag_fish_4',
      name: loc('Механическая рыбка-скелетик', 'Clockwork Fishbone', 'Raspa mecánica de pez'),
      visual: 'fishbone',
      x: 835,
      y: 565,
      w: 64,
      h: 46,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_duck_4',
      name: loc('Оперная уточка (нота фа-диез)', 'Opera Duck (F-sharp)', 'Pato de ópera (Fa sostenido)'),
      visual: 'rubber_duck',
      x: 295,
      y: 568,
      w: 56,
      h: 52,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  5: () => [
    {
      id: 'gag_cheese_5',
      name: loc('Сыр для часовой мышки', 'Clockwork Mouse Cheese', 'Queso para ratón relojero'),
      visual: 'magic_cheese',
      x: 925,
      y: 530,
      w: 58,
      h: 52,
      zoneId: 'right',
      remoteMagic: true,
    },
    {
      id: 'gag_anvil_5',
      name: loc('Казённая наковальня «Бонк»', 'Official "Bonk" Anvil', 'Yunque oficial «Bonk»'),
      visual: 'anvil',
      x: 165,
      y: 525,
      w: 66,
      h: 58,
      zoneId: 'left',
      remoteMagic: true,
    },
  ],
  6: () => [
    {
      id: 'gag_duster_6',
      name: loc('Пыльная метёлка садовника', 'Dusty Gardener Duster', 'Plumero polvoriento de jardín'),
      visual: 'feather_duster',
      x: 285,
      y: 572,
      w: 58,
      h: 60,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_sock_6',
      name: loc('Забытый носок с удобрениями', 'Forgotten Compost Sock', 'Calcetín de compost olvidado'),
      visual: 'stinky_sock',
      x: 625,
      y: 562,
      w: 56,
      h: 58,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  7: () => [
    {
      id: 'gag_mug_7',
      name: loc('Архивный мега-эспрессо', 'Archive Mega-Espresso', 'Mega-espresso del archivo'),
      visual: 'coffee_mug',
      x: 315,
      y: 558,
      w: 54,
      h: 54,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_cheese_7',
      name: loc('Бэкап данных «Гауда-64»', 'Backup "Gouda-64"', 'Copia de seguridad «Gouda-64»'),
      visual: 'magic_cheese',
      x: 440,
      y: 562,
      w: 58,
      h: 52,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  8: () => [
    {
      id: 'gag_anvil_8',
      name: loc('Кибер-наковальня «Звон-Мастер»', 'Cyber-Anvil "Clang-Master"', 'Ciber-yunque «Clang-Master»'),
      visual: 'anvil',
      x: 405,
      y: 535,
      w: 68,
      h: 60,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_sock_8',
      name: loc('Дымящийся носок кузнеца', 'Smoking Blacksmith Sock', 'Calcetín humeante del herrero'),
      visual: 'stinky_sock',
      x: 755,
      y: 552,
      w: 56,
      h: 58,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  9: () => [
    {
      id: 'gag_mouse_9',
      name: loc('Заводная мышь «Баг-404»', 'Wind-up Mouse "Bug-404"', 'Ratón de cuerda «Error-404»'),
      visual: 'windup_mouse',
      x: 215,
      y: 538,
      w: 62,
      h: 50,
      zoneId: 'left',
      remoteMagic: true,
    },
    {
      id: 'gag_duck_9',
      name: loc('Эхо-уточка колодца', 'Echo Well Duck', 'Pato eco del pozo'),
      visual: 'rubber_duck',
      x: 860,
      y: 552,
      w: 56,
      h: 52,
      zoneId: 'right',
      remoteMagic: true,
    },
  ],
  10: () => [
    {
      id: 'gag_sock_10',
      name: loc('Боевой носок последнего шанса', 'Last-Resort Battle Sock', 'Calcetín táctico final'),
      visual: 'stinky_sock',
      x: 295,
      y: 572,
      w: 56,
      h: 58,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_fish_10',
      name: loc('Кибер-рыбка «100% Кот»', 'Cyber-Fish "100% Cat"', 'Ciber-pez «100% Gato»'),
      visual: 'fishbone',
      x: 695,
      y: 566,
      w: 64,
      h: 46,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_duck_10',
      name: loc('Тактическая утка для катапульты', 'Tactical Catapult Duck', 'Pato táctico de catapulta'),
      visual: 'rubber_duck',
      x: 425,
      y: 572,
      w: 56,
      h: 52,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  11: () => [
    {
      id: 'gag_duck_11',
      name: loc('Утка — посол Земли', 'Rubber Duck — Earth Ambassador', 'Pato — Embajador de la Tierra'),
      visual: 'rubber_duck',
      x: 495,
      y: 562,
      w: 58,
      h: 54,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  12: () => [
    {
      id: 'gag_sock_12',
      name: loc('Трофейный носок из гнезда сороки', 'Magpie Nest Trophy Sock', 'Calcetín trofeo del nido de urraca'),
      visual: 'stinky_sock',
      x: 685,
      y: 485,
      w: 54,
      h: 58,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  13: () => [
    {
      id: 'gag_cheese_13',
      name: loc('Сыр-дублёр «Гауда-64»', 'Decoy Cheese "Gouda-64"', 'Queso señuelo «Gouda-64»'),
      visual: 'magic_cheese',
      x: 345,
      y: 565,
      w: 58,
      h: 52,
      zoneId: 'main',
      remoteMagic: true,
    },
    {
      id: 'gag_mouse_13',
      name: loc('Заводная мышь против датчиков', 'Anti-Sensor Wind-up Mouse', 'Ratón de cuerda antisensores'),
      visual: 'windup_mouse',
      x: 565,
      y: 572,
      w: 62,
      h: 50,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  14: () => [
    {
      id: 'gag_fish_14',
      name: loc('Подарочная кибер-рыбка дружбы', 'Friendship Cyber-Fishbone', 'Ciber-raspa de la amistad'),
      visual: 'fishbone',
      x: 445,
      y: 568,
      w: 64,
      h: 46,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
  15: () => [
    {
      id: 'gag_mug_15',
      name: loc('Космический эспрессо командира', 'Commander Space Espresso', 'Espresso espacial del capitán'),
      visual: 'coffee_mug',
      x: 1015,
      y: 515,
      w: 54,
      h: 54,
      zoneId: 'main',
      remoteMagic: true,
    },
  ],
};

export function getLevelGagHotspots(levelId: number): Hotspot[] {
  const fn = LEVEL_GAG_HOTSPOTS[levelId];
  return fn ? fn() : [];
}

/**
 * Intercepts interactions involving Gobliins humor props or bonus item combos.
 * Returns `true` if handled (so the core level handler does not override the joke).
 */
export function handleGobliinsGag(ctx: ActionContext): boolean {
  const { hotspot: hs, cat, spell, skill, itemId, state } = ctx;
  const cx = hs.x + hs.w * 0.5;
  const cy = hs.y + hs.h * 0.5;

  // --- COMBO 1: Using bonus humor items on NPCs / Baskerville / Devices! ---
  if (cat === 'torquemada' && itemId === 'gag_sock_item' && hs.id === 'dog') {
    ctx.removeItem('gag_sock_item');
    state.flags.dog_socked = true;
    ctx.playSound('fizz');
    ctx.playSound('purr_laugh');
    ctx.recordGag(`sock_dog_${state.levelId}`);
    ctx.spawnParticles(cx, cy - 20, '#A3E635', 'stink', 18);
    ctx.spawnParticles(cx, cy - 40, '#93C5FD', 'zzz', 8);
    ctx.say(
      'dog',
      loc(
        'Ммм... пахнет любимыми сапогами хозяина... ХРРР-ХРРР!',
        'Mmm... smells like master’s favorite boots... SNORE!',
        'Mmm... huele a las botas favoritas del amo... ¡RONQUIDO!'
      ),
      6
    );
    return true;
  }

  if (cat === 'torquemada' && itemId === 'gag_mug_item' && (hs.id === 'helper_ginger' || hs.id === 'helper_archivist')) {
    ctx.removeItem('gag_mug_item');
    ctx.playSound('fizz');
    ctx.playSound('purr_laugh');
    ctx.recordGag(`coffee_npc_${state.levelId}`);
    ctx.spawnParticles(cx, cy - 25, '#00E5FF', 'spark', 16);
    ctx.spawnParticles(cx, cy - 40, '#FB7185', 'heart', 6);
    ctx.say(
      'torquemada',
      hs.id === 'helper_ginger'
        ? loc(
            'Архимед залпом выпил эспрессо! Теперь у него уши вибрируют на частоте 5 ГГц!',
            'Archimedes chugged the espresso! His ears are vibrating at 5 GHz!',
            '¡Arquímedes se bebió el espresso! ¡Sus orejas vibran a 5 GHz!'
          )
        : loc(
            'Архивариус подпрыгнул до потолка и крикнул: «7-4-2! Ой, я это вслух сказал?!»',
            'The archivist leaped to the ceiling: "7-4-2! Wait, did I say that out loud?!"',
            '¡El archivero saltó al techo: «7-4-2! ¿Lo dije en voz alta?!»'
          ),
      6
    );
    return true;
  }

  if (cat === 'torquemada' && itemId === 'gag_duster_item' && (hs.id === 'pest_tabby' || hs.id === 'pest_gray')) {
    ctx.playSound('sneeze');
    ctx.recordGag(`duster_sneeze_${state.levelId}`);
    ctx.spawnParticles(cx, cy - 20, '#E2E8F0', 'dust', 22);
    ctx.spawnParticles(cx, cy - 35, '#FDE047', 'star', 8);
    ctx.say(
      'thomas',
      loc(
        'АПЧХИ! У него из усов только что вылетела пыль времён прошлых владельцев башни!',
        'ACHOO! Dust from the tower’s previous owners just blew out of his whiskers!',
        '¡ACHÍS! ¡Le salió polvo de los antiguos dueños de la torre por los bigotes!'
      ),
      5.5
    );
    return true;
  }

  if (cat === 'torquemada' && itemId === 'gag_mouse_item' && (hs.id === 'pest_tabby' || hs.id === 'drone_pug' || hs.id === 'pest_white')) {
    ctx.playSound('squeak');
    ctx.playSound('boing');
    ctx.recordGag(`mouse_prank_${state.levelId}`);
    ctx.spawnParticles(cx, cy - 15, '#FDE047', 'star', 14);
    ctx.spawnParticles(cx, cy - 30, '#00E5FF', 'spark', 10);
    ctx.say(
      'torquemada',
      hs.id === 'drone_pug'
        ? loc(
            'ОШИБКА 404: НЕОПОЗНАННЫЙ ПИСК! Дрон-мопс гоняется за собственным хвостом!',
            'ERROR 404: UNIDENTIFIED SQUEAK! The pug-drone is chasing its own tail!',
            '¡ERROR 404: CHILLIDO NO IDENTIFICADO! ¡El dron-carlino persigue su propia cola!'
          )
        : loc(
            'Вот это дрифт! Он погнался за заводной мышкой и чуть не снёс портрет Ван Гога!',
            'What a drift! He chased the wind-up mouse and nearly knocked down a Van Gogh!',
            '¡Menudo derrape! ¡Persiguió al ratón de cuerda y casi tira un Van Gogh!'
          ),
      5.8
    );
    return true;
  }

  if (cat === 'torquemada' && itemId === 'gag_fish_item' && hs.id === 'helper_white') {
    ctx.removeItem('gag_fish_item');
    ctx.playSound('organ_chord');
    ctx.playSound('purr_laugh');
    ctx.recordGag('fish_diva_4');
    ctx.spawnParticles(cx, cy - 25, '#FB7185', 'heart', 10);
    ctx.spawnParticles(cx, cy - 45, '#FDE047', 'note', 10);
    ctx.say(
      'thomas',
      loc(
        '«Хром с ароматом тунца! Браво!» — Дива Сопрано взяла такую ноту, что треснула кружка в соседней главе.',
        '"Chrome with tuna aroma! Bravo!" Diva Soprano hit a note that cracked a mug next door.',
        '«¡Cromo con aroma a atún! ¡Bravo!» La Diva Soprano cantó tan alto que rajó una taza vecina.'
      ),
      6
    );
    return true;
  }

  if (cat === 'torquemada' && itemId === 'gag_fish_item' && hs.id === 'bio_scanner') {
    ctx.playSound('hack');
    ctx.playSound('purr_laugh');
    ctx.recordGag('fish_scanner_10');
    ctx.spawnParticles(cx, cy - 15, '#7EE081', 'spark', 14);
    ctx.say(
      'torquemada',
      loc(
        'СКАНЕР: «Обнаружен скелет кибер-рыбки. Доступ разрешён: 100% Кот, 0% Налоги!»',
        'SCANNER: "Cyber-fishbone detected. Access granted: 100% Cat, 0% Taxes!"',
        'ESCÁNER: «Raspa ciber-pez detectada. Acceso concedido: 100% Gato, 0% Impuestos»'
      ),
      5.8
    );
    return true;
  }

  // --- COMBO 2: Clicking directly on any of the 20 Gobliins humor hotspots! ---
  if (!hs.id.startsWith('gag_')) return false;

  // Rubber Duck
  if (hs.visual === 'rubber_duck') {
    hs.active = !hs.active;
    ctx.playSound('squeak');
    ctx.recordGag(hs.id);
    ctx.spawnParticles(cx, cy - 22, '#FDE047', 'quack', 4);
    ctx.spawnParticles(cx, cy - 12, '#FDE047', 'star', 10);
    if (cat === 'thomas' && spell === 'enlarge') {
      hs.sizeState = 'large';
      ctx.playSound('enlarge');
      ctx.say(
        'thomas',
        loc(
          'Великая Резиновая Утка! Если Баскервиль наступит на неё, услышит соседний континент.',
          'The Great Rubber Duck! If Baskerville steps on it, the next continent will hear!',
          '¡El Gran Pato de Goma! Si Baskerville lo pisa, lo oirá el continente vecino.'
        )
      );
    } else if (cat === 'thomas' && spell === 'shrink') {
      hs.sizeState = 'small';
      ctx.playSound('shrink');
      ctx.say(
        'thomas',
        loc(
          'Теперь это нано-утка. Пищит ультразвуком и раздражает только соседа-филина.',
          'Now it’s a nano-duck. Only squeaks in ultrasound to annoy the local owl.',
          'Ahora es un nanopato. Solo chilla en ultrasonido para molestar al búho.'
        )
      );
    } else if (state.levelId === 10) {
      ctx.say(
        'torquemada',
        loc(
          'Тактическая утка к запуску НЕ готова — её посадят в музей современного мяу-искусства!',
          'Tactical duck is NOT cleared for launch — it belongs in a modern meow-art museum!',
          'El pato táctico NO está listo para despegar — ¡irá al museo de arte miau!'
        )
      );
    } else if (state.levelId === 9) {
      ctx.say(
        'thomas',
        loc(
          '«КРЯ!» ... Эхо из колодца: «КРЯ! КРЯ! САМ ТЫ КРЯ!» Кажется, там живёт вежливый тролль.',
          '"QUACK!" ... Well echo: "QUACK! QUACK! NO, YOU QUACK!" Sounds like a polite troll lives below.',
          '«¡CUAC!» ... Eco del pozo: «¡CUAC! ¡CUAC! ¡TÚ MÁS!» Parece un trol educado.'
        )
      );
    } else {
      ctx.say(
        cat,
        loc(
          'КРЯ-КРЯ! Любая серьёзная магия обязана начинаться с резиновой уточки!',
          'QUACK-QUACK! Every serious magic spell deserves a rubber ducky!',
          '¡CUAC-CUAC! ¡Todo hechizo serio empieza con un pato de goma!'
        )
      );
    }
    return true;
  }

  // Stinky Wizard Sock
  if (hs.visual === 'stinky_sock') {
    ctx.recordGag(hs.id);
    ctx.spawnParticles(cx, cy - 16, '#A3E635', 'stink', 14);
    if (cat === 'torquemada' && skill === 'paws') {
      hs.hidden = true;
      ctx.addItem({
        id: 'gag_sock_item',
        name: loc('Вонючий носок мага', 'Stinky Wizard Sock', 'Calcetín apestoso'),
        description: loc('Биологическое оружие против сонных псов', 'Bio-weapon for sleepy hounds', 'Arma biológica para perros'),
        icon: 'sock',
      });
      ctx.playSound('pickup');
      ctx.playSound('fizz');
      ctx.say(
        'torquemada',
        loc(
          'Фууу! Берём двумя когтями на вытянутой лапе. Идеальный подарок для Баскервиля!',
          'Ewww! Holding it with two claws at arm’s length. Perfect gift for Baskerville!',
          '¡Puaj! Lo cojo con dos uñas y el brazo estirado. ¡Regalo ideal para Baskerville!'
        )
      );
    } else {
      ctx.playSound('fizz');
      ctx.say(
        'thomas',
        loc(
          'Даже моё заклинание отказалось подлетать ближе! Поручи это Торквемаде и его железным нервам.',
          'Even my spell refused to go near that sock! Leave it to Torquemada’s steel nerves.',
          '¡Hasta mi hechizo se negó a acercarse! Déjaselo a los nervios de acero de Torquemada.'
        )
      );
    }
    return true;
  }

  // Cracked Coffee Mug
  if (hs.visual === 'coffee_mug') {
    ctx.recordGag(hs.id);
    ctx.spawnParticles(cx, cy - 18, '#E0F2FE', 'spark', 12);
    if (cat === 'torquemada' && skill === 'paws') {
      hs.hidden = true;
      ctx.addItem({
        id: 'gag_mug_item',
        name: loc('Кружка кофе «Турбо-Мяу»', 'Turbo-Meow Coffee', 'Café «Turbo-Miau»'),
        description: loc('Бодрит даже сонных котов', 'Wakes up even sleepy cats', 'Despierta hasta a gatos dormidos'),
        icon: 'mug',
      });
      ctx.playSound('pickup');
      ctx.playSound('fizz');
      ctx.say(
        'torquemada',
        loc(
          'Ого, ложка в нём сама растворилась! Отнесём сонным котам — вдруг разболтают секрет.',
          'Whoa, the spoon dissolved on its own! Let’s give it to a sleepy cat.',
          '¡Guau, la cuchara se derritió sola! Llevémoslo a algún gato dormilón.'
        )
      );
    } else {
      ctx.playSound('fizz');
      ctx.say(
        'thomas',
        loc(
          'Если увеличить этот кофе, я начну видеть сквозь время. Лучше пусть Торквемада возьмёт его лапкой.',
          'If I enlarge this coffee, I’ll start seeing through time. Let Torquemada grab it.',
          'Si agrando este café veré el futuro. Mejor que lo coja Torquemada.'
        )
      );
    }
    return true;
  }

  // Magic Cheese
  if (hs.visual === 'magic_cheese') {
    ctx.recordGag(hs.id);
    ctx.playSound('purr_laugh');
    ctx.spawnParticles(cx, cy - 14, '#FDE047', 'star', 12);
    if (cat === 'thomas' && spell === 'enlarge') {
      hs.sizeState = 'large';
      ctx.playSound('enlarge');
      ctx.say(
        'thomas',
        loc(
          'Сырный булыжник «Гауда-64»! Мыши всего королевства только что подали заявление о счастье.',
          'A giant "Gouda-64" boulder! Every mouse in the kingdom just filed for happiness.',
          '¡Una roca gigante de «Gouda-64»! Los ratones del reino lloran de alegría.'
        )
      );
    } else {
      ctx.say(
        cat,
        loc(
          'Официальная резервная копия сервера башни в формате «ГАУДА-64»! Пахнет интригой.',
          'Official tower server backup in "GOUDA-64" format! Smells like intrigue.',
          '¡Copia oficial del servidor de la torre en formato «GOUDA-64»! Huele a intriga.'
        )
      );
    }
    return true;
  }

  // Feather Duster
  if (hs.visual === 'feather_duster') {
    hs.active = !hs.active;
    ctx.recordGag(hs.id);
    if (cat === 'torquemada' && skill === 'paws') {
      hs.hidden = true;
      ctx.addItem({
        id: 'gag_duster_item',
        name: loc('Перьевая метёлка', 'Feather Duster', 'Plumero mágico'),
        description: loc('Вызывает мега-чих у пушистых вредителей', 'Triggers mega-sneezes in fuzzy pests', 'Provoca mega-estornudos'),
        icon: 'duster',
      });
      ctx.playSound('pickup');
      ctx.playSound('sneeze');
      ctx.spawnParticles(cx, cy - 15, '#E2E8F0', 'dust', 14);
      ctx.say(
        'torquemada',
        loc(
          'АПЧХИ! Отличное оружие против вредных котов — щекочет нос с двух шагов!',
          'ACHOO! Great weapon against grumpy cats — tickles noses from two steps away!',
          '¡ACHÍS! ¡Gran arma contra gatos gruñones — hace cosquillas a distancia!'
        )
      );
    } else {
      ctx.playSound('sneeze');
      ctx.spawnParticles(cx, cy - 15, '#E2E8F0', 'dust', 16);
      ctx.say(
        'thomas',
        loc(
          'Магия чистоты! Бесполезно против злодеев, но Торквемада может взять её и пощекотать вредин.',
          'Cleaning magic! Torquemada can pick it up and tickle some pesky cats.',
          '¡Magia de limpieza! Torquemada puede cogerlo para hacer cosquillas a los gatos pesados.'
        )
      );
    }
    return true;
  }

  // Wind-up Mouse
  if (hs.visual === 'windup_mouse') {
    hs.active = !hs.active;
    ctx.recordGag(hs.id);
    ctx.playSound('boing');
    ctx.spawnParticles(cx, cy - 10, '#F5B82E', 'star', 10);
    if (cat === 'torquemada' && skill === 'paws') {
      hs.hidden = true;
      ctx.addItem({
        id: 'gag_mouse_item',
        name: loc('Заводная мышь', 'Wind-up Mouse', 'Ratón de cuerda'),
        description: loc('Сбивает прицел котам и дронам', 'Distracts cats and drones', 'Distrae a gatos y drones'),
        icon: 'mouse',
      });
      ctx.playSound('pickup');
      ctx.playSound('squeak');
      ctx.say(
        'torquemada',
        loc(
          'Пружина на максимуме! Можно пустить под нос ворчливым котам или дрону-мопсу.',
          'Spring wound to the max! Send it scurrying under grumpy cats or the pug-drone.',
          '¡Muelle al máximo! Lánzalo bajo los bigotes de gatos gruñones o del dron-carlino.'
        )
      );
    } else {
      ctx.say(
        'thomas',
        loc(
          'Бжж-сквик! Настоящие маги за мышами не бегают... хотя Торквемаде она точно пригодится.',
          'Bzz-squeak! Real wizards don’t chase mice... though Torquemada could use it.',
          '¡Bzz-ñic! Los magos serios no persiguen ratones... pero a Torquemada le servirá.'
        )
      );
    }
    return true;
  }

  // Clockwork Fishbone
  if (hs.visual === 'fishbone') {
    ctx.recordGag(hs.id);
    if (cat === 'torquemada' && skill === 'paws') {
      hs.hidden = true;
      ctx.addItem({
        id: 'gag_fish_item',
        name: loc('Кибер-рыбка', 'Cyber-Fishbone', 'Ciber-raspa'),
        description: loc('Элитный деликатес для кошек-див и сканеров', 'Gourmet bribe for divas and scanners', 'Soborno gourmet para divas'),
        icon: 'fishbone',
      });
      ctx.playSound('pickup');
      ctx.playSound('purr_laugh');
      ctx.spawnParticles(cx, cy - 12, '#00E5FF', 'spark', 12);
      ctx.say(
        'torquemada',
        loc(
          'Блестит как новая прошивка! Дива Сопрано или биосканер точно оценят такой деликатес.',
          'Shiny as fresh firmware! Diva Soprano or the bio-scanner will love this snack.',
          '¡Brilla como firmware recién instalado! A la Diva Soprano o al escáner les encantará.'
        )
      );
    } else {
      ctx.playSound('purr_laugh');
      ctx.spawnParticles(cx, cy - 12, '#00E5FF', 'star', 10);
      ctx.say(
        'thomas',
        loc(
          'Кто-то съел все пиксели, оставив только скелет. Передай находку Торквемаде!',
          'Someone ate all the pixels and left the skeleton. Let Torquemada grab it!',
          'Alguien se comió los píxeles y dejó solo la raspa. ¡Que la coja Torquemada!'
        )
      );
    }
    return true;
  }

  // Iron Anvil
  if (hs.visual === 'anvil') {
    hs.active = !hs.active;
    ctx.recordGag(hs.id);
    ctx.playSound('bonk');
    ctx.spawnParticles(cx, cy - 28, '#FDE047', 'star', 16);
    if (cat === 'thomas' && spell === 'shrink') {
      hs.sizeState = 'small';
      ctx.playSound('shrink');
      ctx.say(
        'thomas',
        loc(
          'Карманная наковальня для гномов! Теперь весит как два кирпича и один сомнительный план.',
          'A pocket anvil for gnomes! Now it weighs two bricks and one questionable plan.',
          '¡Un yunque de bolsillo para gnomos! Pesa dos ladrillos y un plan dudoso.'
        )
      );
    } else if (cat === 'thomas' && spell === 'enlarge') {
      hs.sizeState = 'large';
      ctx.playSound('enlarge');
      ctx.say(
        'thomas',
        loc(
          'БОНК! Пол подо мной жалобно пискнул «не надо». Лучше не ронять её на лапы!',
          'BONK! The floor underneath squeaked "please don’t". Better keep paws clear!',
          '¡BONK! El suelo bajo nosotros chilló «¡por favor no!». ¡Cuidado con las patas!'
        )
      );
    } else {
      ctx.say(
        'torquemada',
        loc(
          'БОНК!! Классика мультяшной физики — в небе аж три жёлтые звёздочки закружились!',
          'BONK!! Classic cartoon physics — three golden stars just spun around my head!',
          '¡BONK!! ¡Física clásica de dibujos animados — hasta veo tres estrellitas doradas!'
        )
      );
    }
    return true;
  }

  return false;
}
