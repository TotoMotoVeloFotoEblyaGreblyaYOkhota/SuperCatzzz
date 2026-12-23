import { getCurrentLang, t3 } from './i18n';
import { ActionContext, LevelDefinition } from './types';

function loc(ru: string, en: string, es: string): string {
  return t3(getCurrentLang(), ru, en, es);
}

/**
 * Chapters 11–15: «Звёздный Визит» — Alien Cats, Flying Saucer,
 * Diamond Cat Figurine, and the Happy Ending of Part 1!
 */
export const ALIEN_TRANSLATIONS: {
  en: Record<string, string>;
  es: Record<string, string>;
} = {
  en: {
    'Первое Мяу-контактное': 'First Meow Contact',
    'Глава 11 · Лужайка у тарелки': 'Chapter 11 · Meadow by the Saucer',
    'Ого! Звёздная Ночь закрутилась в обратную сторону — прямо перед башней приземлилась летающая тарелка!':
      'Whoa! The Starry Night spun backwards — a flying saucer just landed right outside the tower!',
    'Капитан Зиппо-Мурр и Астро-Пух наконец поняли нас! Пора искать их пропавшую Алмазную фигурку кота!':
      'Captain Zippo-Murr and Astro-Pooh finally understand us! Time to find their lost Diamond Cat Figurine!',
    'Почини переводчик Хакер-током, забери Лунную призму лапками и отдай её капитану Зиппо-Мурру.':
      'Fix the translator with Hacker Spark, grab the Moon Prism with Paws, and hand it to Captain Zippo-Murr.',
    '1) Торквемада → Хакер-ток на переводчик. 2) Торквемада → Лапки на Лунную призму. 3) Передай призму Зиппо-Мурру. 4) Выйди на звёздную тропу справа!':
      '1) Torquemada → Hacker Spark on the Translator. 2) Torquemada → Paws on the Moon Prism. 3) Give the prism to Zippo-Murr. 4) Exit along the right path!',
    'Капитан Зиппо-Мурр (инопланетный кот)': 'Captain Zippo-Murr (alien cat)',
    'Астро-Пух (бортмеханик в скафандре)': 'Astro-Pooh (space mechanic)',
    'Сломанный кото-переводчик': 'Broken Cat Translator',
    'Лунная призма': 'Moon Prism',
    'Тропа к звёздному следу': 'Path to the Star Trail',

    'Поиски звёздного следа': 'Following the Star Trail',
    'Глава 12 · Сад у подножия': 'Chapter 12 · Courtyard at the Tower Base',
    'Смотри! Отпечатки алмазного сияния ведут к каменному саду и старому погребу!':
      'Look! Shimmering diamond reflections lead into the stone garden and the old cellar!',
    'Звёздный куб открыл потайной погреб! Внизу светится сокровищница древнего астронома!':
      'The Star-Map Cube unlocked the secret cellar! The astronomer’s hidden vault glows below!',
    'Увеличь Лунную призму на тумбе, взломай крипто-сундук и забери Звёздный куб.':
      'Enlarge the Moon Prism on the stand, crack the crypto-chest, and take the Star-Map Cube.',
    '1) Томас → Увеличить на Лунную призму. 2) Торквемада → Хакер-ток на крипто-сундук. 3) Лапками забери Звёздный куб и лазерную указку. 4) Вставь куб в дверь погреба справа!':
      '1) Thomas → Enlarge the Moon Prism. 2) Torquemada → Hacker Spark on the Crypto-Chest. 3) Pick up the Star-Map Cube and Laser Pointer. 4) Use the cube on the right cellar door!',
    'Крипто-сундук астронома': 'Astronomer’s Crypto-Chest',
    'Звёздный куб-карта': 'Star-Map Cube',
    'Лазерная указка пришельцев': 'Alien Laser Pointer',
    'Дверь в потайной погреб': 'Secret Cellar Door',

    'Сокровищница забытого астронома': 'The Forgotten Astronomer’s Vault',
    'Глава 13 · Алмазная фигурка кота': 'Chapter 13 · The Diamond Cat Figurine',
    'Вот она — легендарная Алмазная фигурка кота! Прямо под столбом звёздного света!':
      'There it is — the legendary Diamond Cat Figurine! Right under that column of starlight!',
    'Алмазная фигурка кота у нас! И датчик веса даже не заметил подмены на сыр «Гауда-64»!':
      'We got the Diamond Cat Figurine! And the weight sensor totally fell for the "Gouda-64" cheese decoy!',
    'Выключи рунный барьер тень-прыжком, забери фигурку и не забудь сыр для пьедестала.':
      'Use Shadow Hop to disable the rune barrier, place decoy cheese, and grab the Diamond Cat!',
    '1) Томас → Тень-прыжок к правой тени за барьером. 2) Томас → Телекинез на рунный барьер. 3) Торквемада → Лапки на Алмазную фигурку кота. 4) Выйди через портал слева!':
      '1) Thomas → Shadow Hop to the right shadow pad. 2) Thomas → Telekinesis on the rune barrier. 3) Torquemada → Paws on the Diamond Cat Figurine. 4) Exit via the left portal!',
    'Алмазная фигурка кота': 'Diamond Cat Figurine',
    'Рунный барьер безопасности': 'Rune Security Barrier',
    'Тень слева': 'Left Shadow Spot',
    'Тень за барьером': 'Shadow Behind Barrier',
    'Пьедестал звёздного света': 'Starlight Pedestal',
    'Портал выхода': 'Exit Portal',

    'Переговоры и общий язык': 'Negotiations & Universal Purr',
    'Глава 14 · Возвращение артефакта': 'Chapter 14 · Returning the Artifact',
    'Пришельцы замерли в ожидании! Пора вернуть им Алмазную фигурку кота и подружиться!':
      'The aliens are waiting breathlessly! Time to return the Diamond Cat Figurine and make friends!',
    'Ура! Все коты галактики говорят на одном языке! Зиппо-Мурр зовёт нас на борт тарелки!':
      'Hooray! Every cat in the galaxy speaks the same language! Zippo-Murr invites us aboard!',
    'Отдай фигурку Зиппо-Мурру, развлеки Астро-Пуха лазерной точкой и угостись звёздным лакомством.':
      'Return the figurine to Zippo-Murr, amuse Astro-Pooh with the laser dot, and share star treats!',
    '1) Торквемада → отдай Алмазную фигурку Зиппо-Мурру. 2) Потыкай лазерной указкой в Астро-Пуха. 3) Томас → Телекинез на миску звёздных вкусняшек. 4) Заходи в люк летающей тарелки!':
      '1) Torquemada → give Diamond Cat to Zippo-Murr. 2) Use the Laser Pointer on Astro-Pooh. 3) Thomas → Telekinesis on the Star Treats bowl. 4) Board the UFO hatch!',
    'Миска звёздных вкусняшек': 'Bowl of Star Treats',
    'Люк летающей тарелки': 'Flying Saucer Hatch',

    'Поехали! В неизвестное направление': 'Blast Off Into the Unknown!',
    'Глава 15 · Финал первой части': 'Chapter 15 · Part 1 Happy Ending',
    'Какой уютный мостик! И в самом центре пульта — разъём ровно под Алмазную фигурку кота!':
      'What a cozy bridge! And right in the center console — a socket shaped exactly like the Diamond Cat!',
    'КОНЕЦ ПЕРВОЙ ЧАСТИ! Алмазная фигурка вспыхнула, и оба чёрных кота вместе с новыми инопланетными друзьями унеслись на тарелке сквозь звёзды Ван Гога в неизвестном направлении!':
      'END OF PART 1! The Diamond Cat flashed brilliantly as both black cats and their alien friends soared away in the saucer through Van Gogh’s starry night toward the unknown!',
    'Вставь Алмазную фигурку в консоль, увеличь Звёздный куб и нажми кнопку старта!':
      'Insert the Diamond Cat into the console, enlarge the Star-Map Cube, and launch!',
    '1) Торквемада → Лапки на алмазный разъём консоли. 2) Томас → Увеличить на Звёздный куб. 3) Торквемада → Хакер-ток или Лапки на штурвал запуска!':
      '1) Torquemada → Paws on the Diamond Console Socket. 2) Thomas → Enlarge the Star-Map Cube. 3) Torquemada → Hacker Spark or Paws on the Launch Helm!',
    'Алмазный разъём консоли': 'Diamond Console Socket',
    'Штурвал гиперпрыжка': 'Hyperjump Launch Helm',
    'Алмазная фигурка (в консоли!)': 'Diamond Cat (Active!)',
  },
  es: {
    'Первое Мяу-контактное': 'Primer Contacto Miau',
    'Глава 11 · Лужайка у тарелки': 'Capítulo 11 · Prado del Platillo',
    'Ого! Звёздная Ночь закрутилась в обратную сторону — прямо перед башней приземлилась летающая тарелка!':
      '¡Guau! ¡La Noche Estrellada giró al revés y un platillo volante aterrizó frente a la torre!',
    'Капитан Зиппо-Мурр и Астро-Пух наконец поняли нас! Пора искать их пропавшую Алмазную фигурку кота!':
      '¡El capitán Zippo-Murr y Astro-Puf por fin nos entienden! ¡A buscar la Figura de Gato de Diamante!',
    'Почини переводчик Хакер-током, забери Лунную призму лапками и отдай её капитану Зиппо-Мурру.':
      'Repara el traductor con Chispazo Hacker, recoge el Prisma Lunar y dáselo al capitán Zippo-Murr.',
    '1) Торквемада → Хакер-ток на переводчик. 2) Торквемада → Лапки на Лунную призму. 3) Передай призму Зиппо-Мурру. 4) Выйди на звёздную тропу справа!':
      '1) Torquemada → Chispazo Hacker en el Traductor. 2) Torquemada → Patitas en el Prisma Lunar. 3) Dale el prisma a Zippo-Murr. 4) ¡Sal por el camino derecho!',
    'Капитан Зиппо-Мурр (инопланетный кот)': 'Capitán Zippo-Murr (gato alienígena)',
    'Астро-Пух (бортмеханик в скафандре)': 'Astro-Puf (mecánico espacial)',
    'Сломанный кото-переводчик': 'Traductor Gatuno Roto',
    'Лунная призма': 'Prisma Lunar',
    'Тропа к звёздному следу': 'Senda del Rastro Estelar',

    'Поиски звёздного следа': 'Tras el Rastro Estelar',
    'Глава 12 · Сад у подножия': 'Capítulo 12 · Jardín de la Torre',
    'Смотри! Отпечатки алмазного сияния ведут к каменному саду и старому погребу!':
      '¡Mira! ¡Los reflejos de diamante llevan al jardín de piedra y a la vieja bodega!',
    'Звёздный куб открыл потайной погреб! Внизу светится сокровищница древнего астронома!':
      '¡El Cubo Estelar abrió la bodega secreta! ¡Abajo brilla la cámara del astrónomo!',
    'Увеличь Лунную призму на тумбе, взломай крипто-сундук и забери Звёздный куб.':
      'Agranda el Prisma Lunar, piratea el cripto-cofre y coge el Cubo Estelar.',
    '1) Томас → Увеличить на Лунную призму. 2) Торквемада → Хакер-ток на крипто-сундук. 3) Лапками забери Звёздный куб и лазерную указку. 4) Вставь куб в дверь погреба справа!':
      '1) Tomás → Agrandar el Prisma Lunar. 2) Torquemada → Chispazo Hacker en el cripto-cofre. 3) Coge el Cubo Estelar y el puntero láser. 4) ¡Usa el cubo en la puerta derecha!',
    'Крипто-сундук астронома': 'Cripto-Cofre del Astrónomo',
    'Звёздный куб-карта': 'Cubo Mapa Estelar',
    'Лазерная указка пришельцев': 'Puntero Láser Alienígena',
    'Дверь в потайной погреб': 'Puerta de la Bodega Secreta',

    'Сокровищница забытого астронома': 'La Cámara del Astrónomo',
    'Глава 13 · Алмазная фигурка кота': 'Capítulo 13 · La Figura de Diamante',
    'Вот она — легендарная Алмазная фигурка кота! Прямо под столбом звёздного света!':
      '¡Ahí está la legendaria Figura de Gato de Diamante bajo el haz de luz estelar!',
    'Алмазная фигурка кота у нас! И датчик веса даже не заметил подмены на сыр «Гауда-64»!':
      '¡Tenemos la Figura de Diamante! ¡Y el sensor se tragó el engaño del queso «Gouda-64»!',
    'Выключи рунный барьер тень-прыжком, забери фигурку и не забудь сыр для пьедестала.':
      'Usa Salto Sombrío para apagar la barrera, deja el queso señuelo y toma la figura.',
    '1) Томас → Тень-прыжок к правой тени за барьером. 2) Томас → Телекинез на рунный барьер. 3) Торквемада → Лапки на Алмазную фигурку кота. 4) Выйди через портал слева!':
      '1) Tomás → Salto Sombrío a la sombra derecha. 2) Tomás → Telequinesis en la barrera rúnica. 3) Torquemada → Patitas en la Figura de Diamante. 4) ¡Sal por el portal izquierdo!',
    'Алмазная фигурка кота': 'Figura de Gato de Diamante',
    'Рунный барьер безопасности': 'Barrera Rúnica de Seguridad',
    'Тень слева': 'Sombra Izquierda',
    'Тень за барьером': 'Sombra Tras la Barrera',
    'Пьедестал звёздного света': 'Pedestal de Luz Estelar',
    'Портал выхода': 'Portal de Salida',

    'Переговоры и общий язык': 'Negociaciones y Ronroneo',
    'Глава 14 · Возвращение артефакта': 'Capítulo 14 · Devolviendo el Artefacto',
    'Пришельцы замерли в ожидании! Пора вернуть им Алмазную фигурку кота и подружиться!':
      '¡Los alienígenas esperan emocionados! ¡Devolvámosles la Figura de Diamante!',
    'Ура! Все коты галактики говорят на одном языке! Зиппо-Мурр зовёт нас на борт тарелки!':
      '¡Hurra! ¡Todos los gatos de la galaxia hablan el mismo idioma! ¡Zippo-Murr nos invita a bordo!',
    'Отдай фигурку Зиппо-Мурру, развлеки Астро-Пуха лазерной точкой и угостись звёздным лакомством.':
      'Entrega la figura a Zippo-Murr, divierte a Astro-Puf con el láser y comparte golosinas.',
    '1) Торквемада → отдай Алмазную фигурку Зиппо-Мурру. 2) Потыкай лазерной указкой в Астро-Пуха. 3) Томас → Телекинез на миску звёздных вкусняшек. 4) Заходи в люк летающей тарелки!':
      '1) Torquemada → da la Figura de Diamante a Zippo-Murr. 2) Usa el láser en Astro-Puf. 3) Tomás → Telequinesis en el cuenco estelar. 4) ¡Entra por la escotilla del platillo!',
    'Миска звёздных вкусняшек': 'Cuenco de Premios Estelares',
    'Люк летающей тарелки': 'Escotilla del Platillo Volante',

    'Поехали! В неизвестное направление': '¡Rumbo a lo Desconocido!',
    'Глава 15 · Финал первой части': 'Capítulo 15 · Final Feliz Parte 1',
    'Какой уютный мостик! И в самом центре пульта — разъём ровно под Алмазную фигурку кота!':
      '¡Qué puente tan acogedor! ¡Y en el centro hay un hueco exacto para el Gato de Diamante!',
    'КОНЕЦ ПЕРВОЙ ЧАСТИ! Алмазная фигурка вспыхнула, и оба чёрных кота вместе с новыми инопланетными друзьями унеслись на тарелке сквозь звёзды Ван Гога в неизвестном направлении!':
      '¡FIN DE LA PRIMERA PARTE! La figura de diamante brilló y los dos gatos negros despegaron con sus nuevos amigos alienígenas rumbo a lo desconocido bajo las estrellas de Van Gogh.',
    'Вставь Алмазную фигурку в консоль, увеличь Звёздный куб и нажми кнопку старта!':
      '¡Coloca el Gato de Diamante en la consola, agranda el Cubo Estelar y despega!',
    '1) Торквемада → Лапки на алмазный разъём консоли. 2) Томас → Увеличить на Звёздный куб. 3) Торквемада → Хакер-ток или Лапки на штурвал запуска!':
      '1) Torquemada → Patitas en la ranura de diamante. 2) Tomás → Agrandar el Cubo Estelar. 3) Torquemada → Chispazo Hacker o Patitas en el timón de despegue.',
    'Алмазный разъём консоли': 'Ranura de Diamante',
    'Штурвал гиперпрыжка': 'Timón de Hiperpropulsión',
    'Алмазная фигурка (в консоли!)': 'Gato de Diamante (¡Activo!)',
  },
};

function alienWrong(ctx: ActionContext) {
  ctx.playSound('error');
  ctx.say(
    ctx.cat,
    ctx.cat === 'thomas'
      ? loc(
          'Интересная попытка, но даже звёзды советуют попробовать другое заклинание!',
          'Nice try, though even the stars suggest a different spell!',
          '¡Buen intento, aunque hasta las estrellas sugieren otro hechizo!'
        )
      : loc(
          'Не сработало — может, нажать кнопкой умнее или спросить у Томаса?',
          'Didn’t work — maybe try a smarter button or ask Thomas?',
          'No funcionó — ¿probamos otro truco o preguntamos a Tomás?'
        )
  );
}

export const ALIEN_LEVELS: LevelDefinition[] = [
  // =========================================================================
  // CHAPTER 11: FIRST MEOW CONTACT
  // =========================================================================
  {
    id: 11,
    title: 'Первое Мяу-контактное',
    subtitle: 'Глава 11 · Лужайка у тарелки',
    introQuote:
      'Ого! Звёздная Ночь закрутилась в обратную сторону — прямо перед башней приземлилась летающая тарелка!',
    winQuote:
      'Капитан Зиппо-Мурр и Астро-Пух наконец поняли нас! Пора искать их пропавшую Алмазную фигурку кота!',
    theme: {
      skyTop: '#081236',
      skyMid: '#183C85',
      wallBase: '#0E1F3F',
      wallStroke: '#38BDF8',
      mosaicColors: ['#00E5FF', '#F5B82E', '#A855F7', '#2DD4BF'],
      neonPrimary: '#00E5FF',
      neonSecondary: '#FDE047',
      floorColor: '#1E293B',
      archStyle: 'observatory',
    },
    walkZones: [{ id: 'main', minX: 95, maxX: 1155, y: 638, minY: 590, maxY: 668 }],
    zoneLinks: [],
    thomasStart: { x: 185, y: 632, zoneId: 'main' },
    torqStart: { x: 270, y: 642, zoneId: 'main' },
    initialFlags: {
      translator_fixed: false,
      prism_taken: false,
      prism_given: false,
    },
    initialHotspots: [
      {
        id: 'moon_prism',
        name: 'Лунная призма',
        visual: 'moon_prism',
        x: 350,
        y: 558,
        w: 62,
        h: 66,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'translator',
        name: 'Сломанный кото-переводчик',
        visual: 'translator',
        x: 560,
        y: 540,
        w: 84,
        h: 74,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'alien_zippo',
        name: 'Капитан Зиппо-Мурр (инопланетный кот)',
        visual: 'alien_zippo',
        x: 655,
        y: 475,
        w: 92,
        h: 118,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'alien_astro',
        name: 'Астро-Пух (бортмеханик в скафандре)',
        visual: 'alien_astro',
        x: 765,
        y: 478,
        w: 94,
        h: 116,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'door',
        name: 'Тропа к звёздному следу',
        visual: 'door',
        x: 1085,
        y: 355,
        w: 120,
        h: 255,
        zoneId: 'main',
      },
    ],
    hints: [
      'Почини переводчик Хакер-током, забери Лунную призму лапками и отдай её капитану Зиппо-Мурру.',
      '1) Торквемада → Хакер-ток на переводчик. 2) Торквемада → Лапки на Лунную призму. 3) Передай призму Зиппо-Мурру. 4) Выйди на звёздную тропу справа!',
    ],
    onInteract: (ctx) => {
      const { hotspot: hs, cat, skill, itemId, state } = ctx;
      if (hs.id === 'translator') {
        if (cat === 'torquemada' && skill === 'hack') {
          if (!state.flags.translator_fixed) {
            state.flags.translator_fixed = true;
            hs.active = true;
            ctx.playSound('hack');
            ctx.spawnParticles(hs.x + 42, hs.y + 30, '#00E5FF', 'spark', 18);
            ctx.say(
              'torquemada',
              loc(
                'Антенна поймала сигнал! Астро-Пух кричит: «Мы потеряли Алмазную фигурку кота! И... срочно три тонны валерьянки!»',
                'Signal locked! Astro-Pooh yells: "We lost the Diamond Cat Figurine! And... urgently three tons of catnip!"',
                '¡Señal lista! Astro-Puf grita: «¡Perdimos el Gato de Diamante y necesitamos tres toneladas de hierba gatera!»'
              ),
              6
            );
          } else {
            ctx.say(
              'torquemada',
              loc(
                'Переводчик работает как швейцарский сыр! Пора помочь Зиппо-Мурру с призмой.',
                'Translator is humming cleanly! Let’s help Zippo-Murr with the Moon Prism.',
                '¡El traductor funciona perfecto! Ayudemos a Zippo-Murr con el Prisma Lunar.'
              )
            );
          }
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'moon_prism') {
        if (cat === 'torquemada' && skill === 'paws') {
          hs.hidden = true;
          state.flags.prism_taken = true;
          ctx.addItem({
            id: 'moon_prism_item',
            name: loc('Лунная призма', 'Moon Prism', 'Prisma Lunar'),
            description: loc('Фокусирует звёздный свет', 'Focuses starlight', 'Enfoca la luz estelar'),
            icon: 'moon_prism',
          });
          ctx.playSound('pickup');
          ctx.spawnParticles(hs.x + 30, hs.y + 30, '#00E5FF', 'star', 14);
          ctx.say(
            'torquemada',
            loc(
              'Ух ты, светится холодным сиянием! Отдадим её капитану Зиппо-Мурру!',
              'Whoa, glowing with cool starlight! Let’s hand it to Captain Zippo-Murr!',
              '¡Guau, brilla con luz estelar! ¡Démoselo al capitán Zippo-Murr!'
            )
          );
          return;
        }
        ctx.playSound('telekinesis');
        ctx.spawnParticles(hs.x + 30, hs.y + 30, '#C084FC', 'star', 10);
        ctx.say(
          'thomas',
          loc(
            'Настоящий лунный кристалл! Торквемада, забери его лапками.',
            'A genuine moon crystal! Torquemada, grab it with your paws.',
            '¡Un cristal lunar auténtico! Torquemada, cógelo con las patitas.'
          )
        );
        return;
      }

      if (hs.id === 'alien_zippo') {
        if (cat === 'torquemada' && itemId === 'moon_prism_item') {
          if (!state.flags.translator_fixed) {
            ctx.say(
              'thomas',
              loc(
                'Сначала почини сломанный кото-переводчик Хакер-током — иначе Зиппо-Мурр не поймёт, зачем мы её протягиваем!',
                'Fix the broken translator with Hacker Spark first so Zippo-Murr understands us!',
                '¡Primero repara el traductor con Chispazo Hacker para que Zippo-Murr nos entienda!'
              )
            );
            return;
          }
          ctx.removeItem('moon_prism_item');
          state.flags.prism_given = true;
          ctx.playSound('unlock');
          ctx.playSound('purr_laugh');
          ctx.spawnParticles(hs.x + 45, hs.y + 20, '#00E5FF', 'star', 20);
          ctx.say(
            'thomas',
            loc(
              'Зиппо-Мурр включил голограмму Алмазной фигурки кота! След ведёт в сад у башни — бежим направо!',
              'Zippo-Murr projected a hologram of the Diamond Cat Figurine! The trail leads right into the garden!',
              '¡Zippo-Murr proyectó el holograma del Gato de Diamante! ¡El rastro va hacia el jardín!'
            ),
            6
          );
          return;
        }
        ctx.playSound('purr_laugh');
        ctx.say(
          'thomas',
          state.flags.prism_given
            ? loc(
                'Зиппо-Мурр машет антеннами: «Спешите к звёздной тропе справа!»',
                'Zippo-Murr waves his antennae: "Hurry to the star trail on the right!"',
                'Zippo-Murr agita sus antenas: «¡Corred a la senda estelar a la derecha!»'
              )
            : loc(
                'Капитан мятного цвета важно шевелит усиками. Почини переводчик и покажи ему Лунную призму!',
                'The mint captain twitches his antennae proudly. Fix the translator and show him the Moon Prism!',
                'El capitán menta mueve sus antenas. ¡Repara el traductor y enséñale el Prisma Lunar!'
              )
        );
        return;
      }

      if (hs.id === 'alien_astro') {
        ctx.playSound('boing');
        ctx.spawnParticles(hs.x + 45, hs.y + 20, '#C084FC', 'heart', 8);
        ctx.say(
          'torquemada',
          loc(
            'Астро-Пух в восторге: «Бип-мурр! Ваш пушистый скафандр с тремя белыми крестами очень модный!»',
            'Astro-Pooh cheers: "Beep-purr! Your space coat with three white crosses is super trendy!"',
            'Astro-Puf celebra: «¡Bip-miau! ¡Tu pelaje con tres cruces blancas está muy de moda!»'
          )
        );
        return;
      }

      if (hs.id === 'door') {
        if (state.flags.prism_given) {
          ctx.triggerWin(
            'Капитан Зиппо-Мурр и Астро-Пух наконец поняли нас! Пора искать их пропавшую Алмазную фигурку кота!'
          );
        } else {
          ctx.playSound('error');
          ctx.say(
            'thomas',
            loc(
              'Не спеши! Сначала почини переводчик и передай Лунную призму капитану Зиппо-Мурру.',
              'Hold on! Fix the translator and hand the Moon Prism to Captain Zippo-Murr first.',
              '¡Espera! Primero repara el traductor y entrega el Prisma Lunar a Zippo-Murr.'
            )
          );
        }
        return;
      }

      alienWrong(ctx);
    },
  },

  // =========================================================================
  // CHAPTER 12: FOLLOWING THE STAR TRAIL
  // =========================================================================
  {
    id: 12,
    title: 'Поиски звёздного следа',
    subtitle: 'Глава 12 · Сад у подножия',
    introQuote:
      'Смотри! Отпечатки алмазного сияния ведут к каменному саду и старому погребу!',
    winQuote:
      'Звёздный куб открыл потайной погреб! Внизу светится сокровищница древнего астронома!',
    theme: {
      skyTop: '#0B1330',
      skyMid: '#1C3F82',
      wallBase: '#122238',
      wallStroke: '#00E5FF',
      mosaicColors: ['#00E5FF', '#F5B82E', '#7EE081', '#A855F7'],
      neonPrimary: '#00E5FF',
      neonSecondary: '#FDE047',
      floorColor: '#1E293B',
      archStyle: 'greenhouse',
    },
    walkZones: [{ id: 'main', minX: 95, maxX: 1155, y: 638, minY: 590, maxY: 668 }],
    zoneLinks: [],
    thomasStart: { x: 170, y: 634, zoneId: 'main' },
    torqStart: { x: 255, y: 642, zoneId: 'main' },
    initialFlags: {
      prism_enlarged: false,
      chest_opened: false,
      cube_taken: false,
      laser_taken: false,
    },
    initialHotspots: [
      {
        id: 'moon_prism',
        name: 'Лунная призма',
        visual: 'moon_prism',
        x: 385,
        y: 335,
        w: 66,
        h: 72,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'crypto_chest',
        name: 'Крипто-сундук астронома',
        visual: 'crypto_chest',
        x: 515,
        y: 525,
        w: 92,
        h: 82,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'star_cube',
        name: 'Звёздный куб-карта',
        visual: 'star_cube',
        x: 530,
        y: 445,
        w: 68,
        h: 68,
        zoneId: 'main',
        hidden: true,
        remoteMagic: true,
      },
      {
        id: 'laser_pointer',
        name: 'Лазерная указка пришельцев',
        visual: 'laser_pointer',
        x: 720,
        y: 465,
        w: 68,
        h: 58,
        zoneId: 'main',
        hidden: true,
        remoteMagic: true,
      },
      {
        id: 'door',
        name: 'Дверь в потайной погреб',
        visual: 'door',
        x: 990,
        y: 295,
        w: 160,
        h: 305,
        zoneId: 'main',
      },
    ],
    hints: [
      'Увеличь Лунную призму на тумбе, взломай крипто-сундук и забери Звёздный куб.',
      '1) Томас → Увеличить на Лунную призму. 2) Торквемада → Хакер-ток на крипто-сундук. 3) Лапками забери Звёздный куб и лазерную указку. 4) Вставь куб в дверь погреба справа!',
    ],
    onInteract: (ctx) => {
      const { hotspot: hs, cat, spell, skill, itemId, state } = ctx;
      if (hs.id === 'moon_prism') {
        if (cat === 'thomas' && spell === 'enlarge') {
          state.flags.prism_enlarged = true;
          hs.sizeState = 'large';
          hs.active = true;
          const lp = state.hotspots.find((h) => h.id === 'laser_pointer');
          if (lp && !state.flags.laser_taken) lp.hidden = false;
          ctx.playSound('enlarge');
          ctx.spawnBeam(hs.x + 33, hs.y + 36, 750, 495, '#00E5FF');
          ctx.spawnParticles(750, 495, '#FDE047', 'star', 16);
          ctx.say(
            'thomas',
            loc(
              'Луч отразился от гнезда сороки! Вон там блестит лазерная указка пришельцев!',
              'The beam lit up the magpie’s nest! Look — an alien laser pointer is glittering there!',
              '¡El rayo iluminó el nido! ¡Allí brilla el puntero láser alienígena!'
            )
          );
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'crypto_chest') {
        if (cat === 'torquemada' && skill === 'hack' && !state.flags.chest_opened) {
          state.flags.chest_opened = true;
          hs.active = true;
          const cube = state.hotspots.find((h) => h.id === 'star_cube');
          if (cube) cube.hidden = false;
          ctx.playSound('hack');
          ctx.playSound('unlock');
          ctx.spawnParticles(hs.x + 45, hs.y + 20, '#FDE047', 'star', 18);
          ctx.say(
            'torquemada',
            loc(
              'Замок щёлкнул! Внутри — голографический Звёздный куб-карта!',
              'Click! Inside lies the holographic Star-Map Cube!',
              '¡Clic! ¡Dentro está el Cubo Mapa Estelar!'
            )
          );
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'star_cube') {
        if (cat === 'torquemada' && skill === 'paws') {
          hs.hidden = true;
          state.flags.cube_taken = true;
          ctx.addItem({
            id: 'star_cube_item',
            name: loc('Звёздный куб-карта', 'Star-Map Cube', 'Cubo Estelar'),
            description: loc('Ключ к тайному погребу', 'Key to the hidden vault', 'Llave de la cámara secreta'),
            icon: 'star_cube',
          });
          ctx.playSound('pickup');
          ctx.spawnParticles(hs.x + 34, hs.y + 34, '#00E5FF', 'spark', 14);
          ctx.say(
            'torquemada',
            loc('Отлично! Откроем этим кубом дверь в погреб справа.', 'Awesome! Let’s unlock the cellar door on the right.', '¡Genial! Abramos la puerta de la bodega a la derecha.')
          );
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'laser_pointer') {
        if (cat === 'torquemada' && skill === 'paws') {
          hs.hidden = true;
          state.flags.laser_taken = true;
          ctx.addItem({
            id: 'laser_pointer_item',
            name: loc('Лазерная указка', 'Laser Pointer', 'Puntero Láser'),
            description: loc('Оружие массового мурлыканья', 'Weapon of mass purr-distraction', 'Distracción láser galáctica'),
            icon: 'laser_pointer',
          });
          ctx.playSound('pickup');
          ctx.playSound('purr_laugh');
          ctx.say(
            'torquemada',
            loc(
              'Красная точка! Пригодится для важных межгалактических переговоров!',
              'A red dot! Essential equipment for interstellar cat diplomacy!',
              '¡Un punto rojo! ¡Equipo esencial para diplomacia felina espacial!'
            )
          );
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'door') {
        if (cat === 'torquemada' && itemId === 'star_cube_item') {
          ctx.removeItem('star_cube_item');
          ctx.triggerWin(
            'Звёздный куб открыл потайной погреб! Внизу светится сокровищница древнего астронома!'
          );
        } else if (state.flags.cube_taken) {
          ctx.say(
            'thomas',
            loc(
              'Выбери Звёздный куб в рюкзаке внизу и нажми на дверь погреба!',
              'Select the Star-Map Cube in the bottom pack and click the cellar door!',
              '¡Selecciona el Cubo Estelar abajo y haz clic en la puerta!'
            )
          );
        } else {
          ctx.playSound('error');
          ctx.say(
            'thomas',
            loc(
              'Заперто звёздной руной! Взломай крипто-сундук и найди Звёздный куб.',
              'Locked by a star rune! Crack the crypto-chest to find the Star-Map Cube.',
              '¡Cerrada por una runa estelar! Abre el cripto-cofre para hallar el Cubo Estelar.'
            )
          );
        }
        return;
      }

      alienWrong(ctx);
    },
  },

  // =========================================================================
  // CHAPTER 13: THE FORGOTTEN ASTRONOMER'S VAULT
  // =========================================================================
  {
    id: 13,
    title: 'Сокровищница забытого астронома',
    subtitle: 'Глава 13 · Алмазная фигурка кота',
    introQuote:
      'Вот она — легендарная Алмазная фигурка кота! Прямо под столбом звёздного света!',
    winQuote:
      'Алмазная фигурка кота у нас! И датчик веса даже не заметил подмены на сыр «Гауда-64»!',
    theme: {
      skyTop: '#070D28',
      skyMid: '#183070',
      wallBase: '#0E1730',
      wallStroke: '#F5B82E',
      mosaicColors: ['#00E5FF', '#FDE047', '#A855F7', '#F5B82E'],
      neonPrimary: '#00E5FF',
      neonSecondary: '#FDE047',
      floorColor: '#1E293B',
      archStyle: 'archive',
    },
    walkZones: [
      { id: 'main', minX: 95, maxX: 625, y: 638, minY: 590, maxY: 668 },
      { id: 'vault', minX: 625, maxX: 1155, y: 638, minY: 590, maxY: 668 },
    ],
    zoneLinks: [{ from: 'main', to: 'vault', flag: 'barrier_off' }],
    thomasStart: { x: 205, y: 636, zoneId: 'main' },
    torqStart: { x: 295, y: 642, zoneId: 'main' },
    initialFlags: {
      barrier_off: false,
      diamond_taken: false,
    },
    initialHotspots: [
      {
        id: 'shadow_l',
        name: 'Тень слева',
        visual: 'shadow_pad',
        x: 375,
        y: 575,
        w: 110,
        h: 72,
        zoneId: 'main',
        shadowDest: { zoneId: 'vault', x: 965, y: 632 },
      },
      {
        id: 'shadow_r',
        name: 'Тень за барьером',
        visual: 'shadow_pad',
        x: 915,
        y: 575,
        w: 110,
        h: 72,
        zoneId: 'vault',
        shadowDest: { zoneId: 'main', x: 425, y: 632 },
      },
      {
        id: 'laser_grid',
        name: 'Рунный барьер безопасности',
        visual: 'laser_grid',
        x: 615,
        y: 285,
        w: 62,
        h: 325,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'diamond_cat',
        name: 'Алмазная фигурка кота',
        visual: 'diamond_cat',
        x: 785,
        y: 345,
        w: 96,
        h: 118,
        zoneId: 'vault',
        remoteMagic: true,
      },
      {
        id: 'pedestal',
        name: 'Пьедестал звёздного света',
        visual: 'magic_cheese',
        x: 798,
        y: 418,
        w: 66,
        h: 58,
        zoneId: 'vault',
        hidden: true,
      },
      {
        id: 'door',
        name: 'Портал выхода',
        visual: 'door',
        x: 65,
        y: 255,
        w: 155,
        h: 335,
        zoneId: 'main',
      },
    ],
    hints: [
      'Выключи рунный барьер тень-прыжком, забери фигурку и не забудь сыр для пьедестала.',
      '1) Томас → Тень-прыжок к правой тени за барьером. 2) Томас → Телекинез на рунный барьер. 3) Торквемада → Лапки на Алмазную фигурку кота. 4) Выйди через портал слева!',
    ],
    onInteract: (ctx) => {
      const { hotspot: hs, cat, spell, skill, state } = ctx;
      if (hs.id === 'shadow_l' || hs.id === 'shadow_r') {
        if (cat === 'thomas' && spell === 'shadow' && hs.shadowDest) {
          ctx.playSound('shadow');
          ctx.spawnParticles(state.thomas.x, state.thomas.y - 30, '#A855F7', 'star', 16);
          state.thomas.zoneId = hs.shadowDest.zoneId;
          state.thomas.x = hs.shadowDest.x;
          state.thomas.y = hs.shadowDest.y;
          state.thomas.targetX = hs.shadowDest.x;
          state.thomas.targetY = hs.shadowDest.y;
          ctx.spawnParticles(hs.shadowDest.x, hs.shadowDest.y - 30, '#A855F7', 'star', 16);
          ctx.say(
            'thomas',
            loc(
              'Прыжок сквозь тень сработал! Теперь я могу отключить рунный барьер для Торквемады!',
              'Shadow Hop worked! Now I can turn off the rune barrier for Torquemada!',
              '¡El Salto Sombrío funcionó! ¡Ahora puedo apagar la barrera para Torquemada!'
            )
          );
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'laser_grid') {
        if (cat === 'thomas' && spell === 'telekinesis' && state.thomas.zoneId === 'vault') {
          state.flags.barrier_off = true;
          hs.hidden = true;
          ctx.playSound('unlock');
          ctx.spawnParticles(hs.x + 30, hs.y + 150, '#00E5FF', 'spark', 20);
          ctx.say(
            'thomas',
            loc(
              'Путь свободен! Торквемада, забирай Алмазную фигурку кота — я уже положил сыр-дублёр!',
              'Path cleared! Torquemada, grab the Diamond Cat Figurine — decoy cheese is ready!',
              '¡Camino despejado! Torquemada, recoge la Figura de Diamante!'
            )
          );
          return;
        }
        ctx.say(
          'thomas',
          loc(
            'Снаружи не дотянуться! Используй Тень-прыжок в правую тень за барьером.',
            'Can’t reach the rune switch from here! Use Shadow Hop to jump behind the barrier.',
            '¡No llego desde aquí! Usa Salto Sombrío para saltar tras la barrera.'
          )
        );
        return;
      }

      if (hs.id === 'diamond_cat') {
        if (cat === 'torquemada' && skill === 'paws') {
          hs.hidden = true;
          state.flags.diamond_taken = true;
          const ped = state.hotspots.find((h) => h.id === 'pedestal');
          if (ped) ped.hidden = false;
          ctx.addItem({
            id: 'diamond_cat_item',
            name: loc('Алмазная фигурка кота', 'Diamond Cat Figurine', 'Gato de Diamante'),
            description: loc('Талисман корабля пришельцев', 'Alien ship’s lost talisman', 'Talismán de la nave alienígena'),
            icon: 'diamond_cat',
          });
          ctx.playSound('win');
          ctx.spawnParticles(hs.x + 48, hs.y + 45, '#00E5FF', 'star', 24);
          ctx.say(
            'torquemada',
            loc(
              'Хе-хе, подмена на сыр «Гауда-64» прошла идеально! Бежим к порталу слева и обратно к тарелке!',
              'Hehe, the "Gouda-64" cheese swap worked flawlessly! Back to the left portal and the saucer!',
              '¡Jeje, el cambio por el queso «Gouda-64» funcionó! ¡Al portal izquierdo!'
            ),
            6
          );
          return;
        }
        ctx.say(
          'thomas',
          loc(
            'Сияет так ярко, что зажмуриться хочется! Пусть Торквемада аккуратно возьмёт её лапками.',
            'It shines so brightly! Let Torquemada carefully pick it up with his paws.',
            '¡Brilla tantísimo! Deja que Torquemada la coja con cuidado.'
          )
        );
        return;
      }

      if (hs.id === 'door') {
        if (state.flags.diamond_taken) {
          ctx.triggerWin(
            'Алмазная фигурка кота у нас! И датчик веса даже не заметил подмены на сыр «Гауда-64»!'
          );
        } else {
          ctx.playSound('error');
          ctx.say(
            'thomas',
            loc(
              'Не уйдём без Алмазной фигурки кота!',
              'We’re not leaving without the Diamond Cat Figurine!',
              '¡No nos vamos sin la Figura de Gato de Diamante!'
            )
          );
        }
        return;
      }

      alienWrong(ctx);
    },
  },

  // =========================================================================
  // CHAPTER 14: NEGOTIATIONS & UNIVERSAL PURR
  // =========================================================================
  {
    id: 14,
    title: 'Переговоры и общий язык',
    subtitle: 'Глава 14 · Возвращение артефакта',
    introQuote:
      'Пришельцы замерли в ожидании! Пора вернуть им Алмазную фигурку кота и подружиться!',
    winQuote:
      'Ура! Все коты галактики говорят на одном языке! Зиппо-Мурр зовёт нас на борт тарелки!',
    theme: {
      skyTop: '#081236',
      skyMid: '#183C85',
      wallBase: '#0E1F3F',
      wallStroke: '#00E5FF',
      mosaicColors: ['#00E5FF', '#FDE047', '#A855F7', '#7EE081'],
      neonPrimary: '#00E5FF',
      neonSecondary: '#FDE047',
      floorColor: '#1E293B',
      archStyle: 'observatory',
    },
    walkZones: [{ id: 'main', minX: 95, maxX: 1155, y: 638, minY: 590, maxY: 668 }],
    zoneLinks: [],
    thomasStart: { x: 185, y: 632, zoneId: 'main' },
    torqStart: { x: 270, y: 642, zoneId: 'main' },
    initialFlags: {
      artifact_returned: false,
      astro_charmed: false,
      treats_shared: false,
    },
    initialHotspots: [
      {
        id: 'laser_pointer',
        name: 'Лазерная указка пришельцев',
        visual: 'laser_pointer',
        x: 270,
        y: 565,
        w: 66,
        h: 58,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'star_treats',
        name: 'Миска звёздных вкусняшек',
        visual: 'star_treats',
        x: 390,
        y: 560,
        w: 82,
        h: 64,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'diamond_cat',
        name: 'Алмазная фигурка кота',
        visual: 'diamond_cat',
        x: 535,
        y: 515,
        w: 82,
        h: 102,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'alien_zippo',
        name: 'Капитан Зиппо-Мурр (инопланетный кот)',
        visual: 'alien_zippo',
        x: 655,
        y: 475,
        w: 92,
        h: 118,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'alien_astro',
        name: 'Астро-Пух (бортмеханик в скафандре)',
        visual: 'alien_astro',
        x: 765,
        y: 478,
        w: 94,
        h: 116,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'door',
        name: 'Люк летающей тарелки',
        visual: 'ufo_saucer',
        x: 885,
        y: 355,
        w: 225,
        h: 175,
        zoneId: 'main',
      },
    ],
    hints: [
      'Отдай фигурку Зиппо-Мурру, развлеки Астро-Пуха лазерной точкой и угостись звёздным лакомством.',
      '1) Торквемада → отдай Алмазную фигурку Зиппо-Мурру. 2) Потыкай лазерной указкой в Астро-Пуха. 3) Томас → Телекинез на миску звёздных вкусняшек. 4) Заходи в люк летающей тарелки!',
    ],
    onInteract: (ctx) => {
      const { hotspot: hs, cat, spell, skill, itemId, state } = ctx;
      if (hs.id === 'diamond_cat' && cat === 'torquemada' && skill === 'paws') {
        hs.hidden = true;
        ctx.addItem({
          id: 'diamond_gift_item',
          name: loc('Алмазная фигурка кота', 'Diamond Cat Figurine', 'Gato de Diamante'),
          description: loc('Верни её капитану!', 'Return to Captain Zippo-Murr!', '¡Devuélvesela al capitán!'),
          icon: 'diamond_cat',
        });
        ctx.playSound('pickup');
        ctx.spawnParticles(hs.x + 40, hs.y + 40, '#00E5FF', 'star', 16);
        return;
      }

      if (hs.id === 'laser_pointer' && cat === 'torquemada' && skill === 'paws') {
        hs.hidden = true;
        ctx.addItem({
          id: 'laser_talk_item',
          name: loc('Лазерная указка', 'Laser Pointer', 'Puntero Láser'),
          description: loc('Посвети Астро-Пуху!', 'Shine it for Astro-Pooh!', '¡Úsalo con Astro-Puf!'),
          icon: 'laser_pointer',
        });
        ctx.playSound('pickup');
        return;
      }

      if (hs.id === 'alien_zippo') {
        if (cat === 'torquemada' && itemId === 'diamond_gift_item') {
          ctx.removeItem('diamond_gift_item');
          state.flags.artifact_returned = true;
          ctx.playSound('organ_chord');
          ctx.spawnParticles(hs.x + 45, hs.y + 25, '#00E5FF', 'star', 24);
          ctx.spawnParticles(hs.x + 45, hs.y + 15, '#FB7185', 'heart', 10);
          ctx.say(
            'thomas',
            loc(
              'Зиппо-Мурр прослезился бирюзовой слезой: «СПАСИБО, БРАТЬЯ ПО ХВОСТУ! Настоящие герои Земли!»',
              'Zippo-Murr sheds a turquoise tear: "THANK YOU, TAIL-BROTHERS! True heroes of Earth!"',
              'Zippo-Murr derrama una lágrima turquesa: «¡GRACIAS, HERMANOS DE COLA! ¡Héroes de la Tierra!»'
            ),
            6
          );
          return;
        }
        ctx.say(
          'thomas',
          loc(
            'Подбери Алмазную фигурку лапками и вручи капитану Зиппо-Мурру!',
            'Pick up the Diamond Cat Figurine and hand it to Captain Zippo-Murr!',
            '¡Recoge la Figura de Diamante y dásela al capitán Zippo-Murr!'
          )
        );
        return;
      }

      if (hs.id === 'alien_astro') {
        if (cat === 'torquemada' && itemId === 'laser_talk_item') {
          state.flags.astro_charmed = true;
          ctx.playSound('boing');
          ctx.playSound('purr_laugh');
          ctx.spawnParticles(hs.x + 45, hs.y + 45, '#EF4444', 'spark', 18);
          ctx.spawnParticles(hs.x + 45, hs.y + 10, '#FB7185', 'heart', 10);
          ctx.say(
            'torquemada',
            loc(
              'Универсальный язык найден! Астро-Пух в восторге гоняется за красной точкой по всей лужайке!',
              'Universal language achieved! Astro-Pooh happily chases the red dot across the meadow!',
              '¡Idioma universal logrado! ¡Astro-Puf persigue el punto rojo feliz!'
            ),
            6
          );
          return;
        }
        ctx.playSound('purr_laugh');
        ctx.say(
          'torquemada',
          loc(
            'Астро-Пух мурлычет на инопланетном! Может, развлечь его лазерной указкой?',
            'Astro-Pooh is purring in alien! Maybe entertain him with the laser pointer?',
            '¡Astro-Puf ronronea en alienígena! ¿Lo entretenemos con el puntero láser?'
          )
        );
        return;
      }

      if (hs.id === 'star_treats') {
        if (cat === 'thomas' && spell === 'telekinesis') {
          state.flags.treats_shared = true;
          hs.active = true;
          ctx.playSound('telekinesis');
          ctx.spawnParticles(hs.x + 40, hs.y + 20, '#FDE047', 'star', 18);
          ctx.spawnParticles(hs.x + 40, hs.y + 10, '#FB7185', 'heart', 8);
          ctx.say(
            'thomas',
            loc(
              'Ммм! Хрустящие звёздочки со вкусом тунца! Баскервилю тоже скинем парочку голо-костей!',
              'Mmm! Crunchy tuna-flavored stars! Let’s toss Baskerville a cosmic bone too!',
              '¡Mmm! ¡Estrellitas crujientes con sabor a atún!'
            )
          );
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'door') {
        if (state.flags.artifact_returned && state.flags.astro_charmed && state.flags.treats_shared) {
          ctx.triggerWin(
            'Ура! Все коты галактики говорят на одном языке! Зиппо-Мурр зовёт нас на борт тарелки!'
          );
        } else {
          ctx.playSound('error');
          ctx.say(
            'thomas',
            loc(
              'Перед отлётом верни фигурку Зиппо-Мурру, поиграй указкой с Астро-Пухом и раздели звёздное лакомство!',
              'Before takeoff: return the figurine, shine the laser for Astro-Pooh, and share the star treats!',
              '¡Antes de despegar: devuelve la figura, juega con el láser y comparte los premios estelares!'
            )
          );
        }
        return;
      }

      alienWrong(ctx);
    },
  },

  // =========================================================================
  // CHAPTER 15: BLAST OFF INTO THE UNKNOWN! (PART 1 HAPPY ENDING!)
  // =========================================================================
  {
    id: 15,
    title: 'Поехали! В неизвестное направление',
    subtitle: 'Глава 15 · Финал первой части',
    introQuote:
      'Какой уютный мостик! И в самом центре пульта — разъём ровно под Алмазную фигурку кота!',
    winQuote:
      'КОНЕЦ ПЕРВОЙ ЧАСТИ! Алмазная фигурка вспыхнула, и оба чёрных кота вместе с новыми инопланетными друзьями унеслись на тарелке сквозь звёзды Ван Гога в неизвестном направлении!',
    theme: {
      skyTop: '#060E2C',
      skyMid: '#1C3F82',
      wallBase: '#0C1633',
      wallStroke: '#F5B82E',
      mosaicColors: ['#00E5FF', '#FDE047', '#C084FC', '#7EE081'],
      neonPrimary: '#00E5FF',
      neonSecondary: '#FDE047',
      floorColor: '#172554',
      archStyle: 'gate',
    },
    walkZones: [{ id: 'main', minX: 145, maxX: 1110, y: 632, minY: 585, maxY: 660 }],
    zoneLinks: [],
    thomasStart: { x: 465, y: 626, zoneId: 'main' },
    torqStart: { x: 545, y: 636, zoneId: 'main' },
    initialFlags: {
      diamond_inserted: false,
      course_charted: false,
    },
    initialHotspots: [
      {
        id: 'star_cube',
        name: 'Звёздный куб-карта',
        visual: 'star_cube',
        x: 285,
        y: 505,
        w: 76,
        h: 76,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'alien_zippo',
        name: 'Капитан Зиппо-Мурр (инопланетный кот)',
        visual: 'alien_zippo',
        x: 410,
        y: 445,
        w: 94,
        h: 120,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'ufo_console',
        name: 'Алмазный разъём консоли',
        visual: 'ufo_console',
        x: 594,
        y: 372,
        w: 94,
        h: 98,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'diamond_cat_active',
        name: 'Алмазная фигурка (в консоли!)',
        visual: 'diamond_cat',
        x: 604,
        y: 365,
        w: 74,
        h: 94,
        zoneId: 'main',
        hidden: true,
      },
      {
        id: 'helm_wheel',
        name: 'Штурвал гиперпрыжка',
        visual: 'helm_wheel',
        x: 718,
        y: 405,
        w: 102,
        h: 106,
        zoneId: 'main',
        remoteMagic: true,
      },
      {
        id: 'alien_astro',
        name: 'Астро-Пух (бортмеханик в скафандре)',
        visual: 'alien_astro',
        x: 845,
        y: 448,
        w: 94,
        h: 118,
        zoneId: 'main',
        remoteMagic: true,
      },
    ],
    hints: [
      'Вставь Алмазную фигурку в консоль, увеличь Звёздный куб и нажми кнопку старта!',
      '1) Торквемада → Лапки на алмазный разъём консоли. 2) Томас → Увеличить на Звёздный куб. 3) Торквемада → Хакер-ток или Лапки на штурвал запуска!',
    ],
    onInteract: (ctx) => {
      const { hotspot: hs, cat, spell, skill, state } = ctx;
      if (hs.id === 'ufo_console') {
        if (cat === 'torquemada' && skill === 'paws') {
          state.flags.diamond_inserted = true;
          hs.active = true;
          const dc = state.hotspots.find((h) => h.id === 'diamond_cat_active');
          if (dc) dc.hidden = false;
          ctx.playSound('organ_chord');
          ctx.spawnParticles(hs.x + 47, hs.y + 45, '#00E5FF', 'star', 26);
          ctx.spawnParticles(hs.x + 47, hs.y + 25, '#FDE047', 'spark', 18);
          ctx.say(
            'torquemada',
            loc(
              'Есть контакт! Алмазная фигурка кота засияла, вся тарелка поёт как сто довольных котов!',
              'Contact! The Diamond Cat blazed to life — the whole saucer purrs like a hundred happy cats!',
              '¡Contacto! ¡El Gato de Diamante brilla y la nave ronronea como cien gatos felices!'
            ),
            6
          );
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'star_cube') {
        if (cat === 'thomas' && spell === 'enlarge') {
          state.flags.course_charted = true;
          hs.sizeState = 'large';
          hs.active = true;
          ctx.playSound('enlarge');
          ctx.spawnParticles(hs.x + 38, hs.y + 38, '#FDE047', 'star', 22);
          ctx.say(
            'thomas',
            loc(
              'Курс проложен в самую загадочную и красивую туманность! Жми на штурвал гиперпрыжка!',
              'Course charted for the most dazzling nebula in the sky! Hit the hyperjump launch helm!',
              '¡Rumbo trazado hacia la nebulosa más hermosa! ¡Pulsa el timón de hiperpropulsión!'
            ),
            6
          );
          return;
        }
        alienWrong(ctx);
        return;
      }

      if (hs.id === 'alien_zippo') {
        ctx.playSound('purr_laugh');
        ctx.say(
          'thomas',
          loc(
            '«Пристегните хвосты, друзья! Впереди целая вселенная приключений!»',
            '"Fasten your tails, friends! An entire universe of adventures awaits!"',
            '«¡Abrochaos las colas, amigos! ¡Nos espera todo un universo de aventuras!»'
          )
        );
        return;
      }

      if (hs.id === 'alien_astro') {
        ctx.playSound('boing');
        ctx.spawnParticles(hs.x + 45, hs.y + 15, '#FB7185', 'heart', 12);
        ctx.say(
          'torquemada',
          loc(
            '«Ура! С нами летит сам повелитель носков и лучший хакер планеты!»',
            '"Yay! The master of socks and Earth’s finest hacker cat are flying with us!"',
            '«¡Viva! ¡El maestro de los calcetines y el mejor gato hacker vuelan con nosotros!»'
          )
        );
        return;
      }

      if (hs.id === 'helm_wheel') {
        if (state.flags.diamond_inserted && state.flags.course_charted) {
          ctx.spawnParticles(640, 260, '#FDE047', 'star', 34);
          ctx.spawnParticles(640, 300, '#00E5FF', 'spark', 28);
          ctx.spawnParticles(640, 240, '#FB7185', 'heart', 14);
          ctx.triggerWin(
            'КОНЕЦ ПЕРВОЙ ЧАСТИ! Алмазная фигурка вспыхнула, и оба чёрных кота вместе с новыми инопланетными друзьями унеслись на тарелке сквозь звёзды Ван Гога в неизвестном направлении!'
          );
        } else {
          ctx.playSound('error');
          ctx.say(
            'thomas',
            loc(
              'Сначала вставь Алмазную фигурку в центр консоли и увеличь Звёздный куб!',
              'First insert the Diamond Cat into the center console and enlarge the Star-Map Cube!',
              '¡Primero coloca el Gato de Diamante en la consola y agranda el Cubo Estelar!'
            )
          );
        }
        return;
      }

      alienWrong(ctx);
    },
  },
];
