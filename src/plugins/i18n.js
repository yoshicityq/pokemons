const messages = {
  en: {
    titles: {
      promo:
        'A world inhabited by creatures called Pokemon, which humans, Pokemon trainers, capture, train, and use in friendly battles.',
      history: 'History of creation',
      franchise: 'Franchise branches',
      pick_1: 'Which Pokemon',
      pick_2: 'Will you choose?',
      video_games: 'Video games',
      anime: 'Anime and movies',
      card_game: 'Card game(Pokémon TCG)',
      manga: 'Manga and books',
      pokemon_table: 'Pokemon table',
    },
    text: {
      history:
        'The history of Pokémon began with the idea of Satoshi Tajiri, a Japanese game designer inspired by his childhood when he loved catching insects and exploring nature. He wanted to create a game where you can "collect" creatures, exchange them, and explore the world. This is how the concept of Pokémon Red & Green (later Red & Blue) appeared — games for the Game Boy, where players could catch and exchange Pokemon via a Link Cable.',
      video_games:
        'Gaming remains the heart of Pokémon. They are divided into main series (Pokemon capture and fighting RPGs) and offshoots (for example, Pokémon GO, Pokémon Unite, Pokémon Snap). Each game introduces a new region and a new generation of Pokemon. By 2025, there are already 9 generations and more than 1,000 types of Pokemon!',
      anime:
        'The anime began in 1997 and follows the adventures of Ash and Pikachu. Ash travels through the regions, meets friends and participates in tournaments. Movies often tell stories about legendary and mythical Pokemon such as Mutu, Lugia, Arkay and others.',
      card_games:
        'Pokemon in the form of cards with different powers and characteristics is one of the most popular board games in the world.Players build decks and fight using Pokemon attacks and special abilities.',
      manga:
        'There are many manga series, such as Pokémon Adventures (Pokémon Special), which are much closer to the original plot of the games than the anime.',
      pick: 'The list of Pokemon is huge and infinitely diverse: here you will meet absolutely unique creatures with different types, abilities, characteristics and appearance. All this can affect the outcome of the battle between the coaches!',
      table_description_1:
        'This section provides brief information about Pokemon: their appearance, name, type, and basic characteristics.',
      table_description_2:
        "Clicking on the Pokemon's card will take you to a page with detailed information about it.",
    },
    buttons: {
      all_pokemons: 'All pokemons',
      about_pokemons: 'About Pokemons',
      pokemon_table: 'Pokemon Table',
      sign_in: 'Sign in',
      sign_up: 'Sign up',
    },
    placeholders: {
      search: 'Search...',
    },
    pokemons: {
      bulbasaur: {
        name: 'Bulbasaur',
      },
      ivysaur: {
        name: 'Ivysaur',
      },
      venusaur: {
        name: 'Venusaur',
      },
      charmeleon: {
        name: 'Charmeleon',
      },
      charmander: {
        name: 'Charmander',
      },
      charizard: {
        name: 'Charizard',
      },
      squirtle: {
        name: 'Squirtle',
      },
      wartorlte: {
        name: 'Wartorlte',
      },
      blastoise: {
        name: 'Blastoise',
      },
      caterpie: {
        name: 'Caterpie',
      },
      metapod: {
        name: 'Metapod',
      },
      butterfree: {
        name: 'Butterfree',
      },
      weedle: {
        name: 'Weedle',
      },
      kakuna: {
        name: 'Kakuna',
      },
      beedrill: {
        name: 'Beedrill',
      },
      pidgey: {
        name: 'Pidgey',
      },
      pidgeotto: {
        name: 'Pidgeotto',
      },
      pidgeot: {
        name: 'Pidgeot',
      },
      rattata: {
        name: 'Rattata',
      },
      raticate: {
        name: 'Raticate',
      },
    },
    abilities: {
      overgrow:
        'When this Pokémon has 1/3 or less of its HP remaining, its grass-type moves inflict 1.5× as much regular damage.',
      chlorophyll:
        "This Pokémon's Speed is doubled during strong sunlight. This bonus does not count as a stat modifier.",
      blaze:
        'When this Pokémon has 1/3 or less of its HP remaining, its fire-type moves inflict 1.5× as much regular damage.',
      solar_power:
        'During strong sunlight, this Pokémon has 1.5× its Special Attack but takes 1/8 of its maximum HP in damage after each turn.',
      torrent:
        'When this Pokémon has 1/3 or less of its HP remaining, its water-type moves inflict 1.5× as much regular damage.',
      rain_dish: 'This Pokémon heals for 1/16 of its maximum HP after each turn during rain.',
      shield_dust:
        "This Pokémon is immune to the extra effects of moves used against it. An extra effect is a move's chance, listed as an 'effect chance', to inflict a status ailment, cause a stat change, or make the target flinch in addition to the move's main effect. For example, thunder shock's paralysis is an extra effect, but thunder wave's is not, nor are knock off's item removal and air cutter's increased critical hit rate.",
      run_away:
        'This Pokémon is always successful fleeing from wild battles, even if trapped by a move or ability.',
      shed_skin:
        'After each turn, this Pokémon has a 33% of being cured of any major status ailment.',
      compound_eyes:
        "This Pokémon's moves have 1.3× their accuracy. This ability has no effect on the one-hit KO moves (fissure, guillotine, horn drill, and sheer cold). Overworld: If the first Pokémon in the party has this ability, the chance of a wild Pokémon holding a particular item is raised from 50%, 5%, or 1% to 60%, 20%, or 5%, respectively.",
      tinted_lens:
        'This Pokémon deals twice as much damage with moves that are not very effective against the target.',
      swarm:
        'When this Pokémon has 1/3 or less of its HP remaining, its bug-type moves inflict 1.5× as much regular damage. Overworld: If the lead Pokémon has this ability, the wild encounter rate is increased.',
      sniper:
        'This Pokémon inflicts triple damage with critical hits, rather than the usual double damage.',
      keen_eye:
        "This Pokémon cannot have its accuracy lowered. This ability does not prevent any accuracy losses other than stat modifiers, such as the accuracy cut from fog; nor does it prevent other Pokémon's evasion from making this Pokémon's moves less accurate. This Pokémon can still be passed negative accuracy modifiers through heart swap. Overworld: If the first Pokémon in the party has this ability, any random encounter with a Pokémon five or more levels lower than it has a 50% chance of being skipped.",
      tangled_feet: 'When this Pokémon is confused, it has twice its evasion.',
      big_pecks:
        "This Pokémon's Defense cannot be lowered by other Pokémon. This Pokémon can still be passed negative Defense modifiers through heart swap or guard swap.",
      guts: 'Whenever this Pokémon is asleep, burned, paralyzed, or poisoned, it has 1.5× its Attack. This Pokémon is not affected by the usual Attack cut from a burn. This bonus does not count as a stat modifier.',
      hustle:
        "This Pokémon's physical moves do 1.5× as much regular damage, but have 0.8× their usual accuracy. Special moves are unaffected. Moves that do set damage, such as seismic toss, have their accuracy affected, but not their damage. Overworld: If the lead Pokémon has this ability, higher-levelled Pokémon have their encounter rate increased.",
    },
    types: {
      water: 'Water',
      fire: 'Fire',
      bug: 'Bug',
      flying: 'Flying',
      poison: 'Poison',
      normal: 'Normal',
      grass: 'Grass',
    },
    stats: {
      hp: 'Health',
      attack: 'Attack',
      defense: 'Defense',
      special_defense: 'Special defense',
      special_attack: 'Special attack',
      speed: 'Speed',
    },
    pokemon_item: {
      stats: 'Stats',
      abilities: 'Abilities',
      previous: 'Previous pokemon',
      next: 'Next pokemon',
      all_pokemons: 'All pokemons',
    },
    auth: {
      login_account: 'Log in to your PokeDom account',
      enter_data: 'Enter your details',
      login: 'Login',
      password: 'Password',
      email: 'Email',
      gender: 'Gender',
      birth_date: 'Birth Date',
      city: 'City of residence',
      registration: 'Registration',
      male: 'Male',
      female: 'Female',
    },
    browser_tabs: {
      pokemons_info: 'About Pokemon',
      pokemons_table: 'Pokemon Table',
    },
  },
  ru: {
    titles: {
      promo:
        'Мир, населённый существами, называемыми покемонами, которых люди, тренеры покемонов,ловят, тренируют и используют в дружеских боях',
      history: 'История создания',
      franchise: 'Ветки франшизы',
      pick_1: 'Какого покемона',
      pick_2: 'Вы выберите?',
      video_games: 'Видеоигры',
      anime: 'Аниме и фильмы',
      card_game: 'Карточная игра (Pokémon TCG)',
      manga: 'Манга и книги',
      pokemon_table: 'Таблица покемонов',
    },
    text: {
      history:
        'История Pokémon началась с идеи Сатоси Тадзири — японского гейм-дизайнера, вдохновлённого своим детством, когда он любил ловить насекомых и изучать природу. Он хотел создать игру, в которой можно «собирать» существ, обмениваться ими и исследовать мир. Так появилась концепция Pokémon Red & Green (впоследствии Red & Blue) — игр для Game Boy, где игроки могли ловить и обмениваться покемонами через кабель Link Cable.',
      video_games:
        'Игры остаются сердцем Pokémon. Они делятся на основные серии (RPG с поимкой покемонов и боями) и ответвления (например, Pokémon GO, Pokémon Unite, Pokémon Snap). Каждая игра вводит новый регион и новое поколение покемонов. На 2025 год существует уже 9 поколений и более 1000 видов покемонов!',
      anime:
        'Аниме началось в 1997 году и рассказывает о приключениях Эша и Пикачу. Эш путешествуетпо регионам, встречает друзей и участвует в турнирах. Фильмы часто рассказывают истории о легендарных и мифических покемонах, таких как Мьюту, Лугиа, Аркей и другие.',
      card_games:
        'Покемоны в виде карточек с разными силами и характеристиками — одна из самых популярных настольных игр в мире.Игроки строят колоды и сражаются, используя атаки покемонов и специальные способности.',
      manga:
        'Существует множество манг, например Pokémon Adventures (Pokémon Special) — гораздо ближе к оригинальному сюжету игр, чем аниме.',
      pick: 'Список покемонов огромен и безгранично разнообразен: здесь вы встретите абсолютно уникальных существ, имеющих разные типы, способности характеристики и внешний вид. Все это может повлиять на исход сражения между тренерами!',
      table_description_1:
        'В данном разделе представлена краткая информация о покемонах: их внешний вид,  имя, тип и базовые характеристики.',
      table_description_2:
        'Нажав на карточку покемона, вы перейдете на страницу с подробной информацией о нем.',
    },
    buttons: {
      all_pokemons: 'Все покемоны',
      about_pokemons: 'О Покемонах',
      pokemon_table: 'Таблица Покемонов',
      sign_in: 'Войти',
      sign_up: 'Зарегистрироваться',
    },
    placeholders: {
      search: 'Поиск...',
    },
    pokemons: {
      bulbasaur: {
        name: 'Бульбазавр',
      },
      ivysaur: {
        name: 'Айвизавр',
      },
      venusaur: {
        name: 'Венузавр',
      },
      charmeleon: {
        name: 'Чармелион',
      },
      charmander: {
        name: 'Чармандер',
      },
      charizard: {
        name: 'Чаризард',
      },
      squirtle: {
        name: 'Сквиртл',
      },
      wartorlte: {
        name: 'Вартортл',
      },
      blastoise: {
        name: 'Бластоиз',
      },
      caterpie: {
        name: 'Катерпай',
      },
      metapod: {
        name: 'Метапод',
      },
      butterfree: {
        name: 'Баттерфри',
      },
      weedle: {
        name: 'Видл',
      },
      kakuna: {
        name: 'Какуна',
      },
      beedrill: {
        name: 'Бидрилл',
      },
      pidgey: {
        name: 'Пиджи',
      },
      pidgeotto: {
        name: 'Пиджиотто',
      },
      pidgeot: {
        name: 'Пиджеот',
      },
      rattata: {
        name: 'Раттата',
      },
      raticate: {
        name: 'Ратикейт',
      },
    },
    abilities: {
      overgrow:
        'Когда у этого покемона остается 1/3 или менее его здоровья, его движения в траве наносят в 1,5 раза больше обычного урона.',
      chlorophyll:
        'Скорость этого покемона удваивается при ярком солнечном свете. Этот бонус не учитывается как модификатор характеристик.',
      blaze:
        'Когда у этого покемона остается 1/3 или менее его здоровья, его приемы типа огня наносят в 1,5 раза больше обычного урона.',
      solar_power:
        'При ярком солнечном свете этот покемон усиливает свою специальную атаку в 1,5 раза, но после каждого хода получает 1/8 от максимального урона от здоровья.',
      torrent:
        'Когда у этого покемона остается 1/3 или менее его здоровья, его движения типа "вода" наносят в 1,5 раза больше обычного урона.',
      rain_dish:
        'Этот покемон восстанавливается на 1/16 от своего максимального количества здоровья после каждого хода во время дождя.',
      shield_dust:
        'Этот покемон невосприимчив к дополнительным эффектам от применяемых против него ходов. Дополнительный эффект - это вероятность того, что ход, указанный как "вероятность эффекта", нанесет урон статусу, изменит характеристики или заставит цель вздрогнуть в дополнение к основному эффекту хода. Например, паралич от удара грома является дополнительным эффектом, а от удара громовой волны - нет, как и удаление предмета "отбой" и увеличение критического удара "воздушным резаком".',
      run_away:
        'Этот покемон всегда успешно убегает из диких сражений, даже если попадает в ловушку из-за какого-то движения или способности.',
      shed_skin:
        'После каждого хода этот покемон получает 33% шансов вылечиться от любого серьезного статусного недуга.',
      compound_eyes:
        'Точность приемов этого покемона в 1,3 раза выше. Эта способность не влияет на приемы нокаутом с одним ударом (рассечение, гильотина, сверление рогом и абсолютный холод). Надземный мир: Если первый покемон в группе обладает этой способностью, вероятность того, что у дикого покемона окажется определенный предмет, повышается с 50%, 5% или 1% до 60%, 20% или 5% соответственно.',
      tinted_lens:
        'Этот покемон наносит в два раза больше урона движениями, которые не очень эффективны против цели.',
      swarm:
        'Когда у этого покемона остается 1/3 или менее запаса здоровья, его действия, похожие на действия жука, наносят в 1,5 раза больше обычного урона. Сверхмирье: Если у ведущего покемона есть эта способность, частота встреч с дикими существами увеличивается.',
      sniper: 'Этот покемон наносит тройной урон критическими ударами, а не обычный двойной урон.',
      keen_eye:
        'Точность этого покемона не может быть снижена. Эта способность не предотвращает никаких потерь точности, кроме модификаторов характеристик, таких как снижение точности при помощи тумана; она также не препятствует тому, чтобы уклонение других покемонов делало движения этого покемона менее точными. Этому покемону все еще можно присвоить отрицательные модификаторы точности при обмене сердцами. "Надземный мир": Если первый покемон в группе обладает этой способностью, любая случайная встреча с покемоном на пять или более уровней ниже с вероятностью 50% будет пропущена.',
      tangled_feet: 'Когда этот покемон сбит с толку, он в два раза быстрее уклоняется.',
      big_pecks:
        'Защита этого покемона не может быть снижена другими покемонами. Этому покемону все еще можно присвоить отрицательные модификаторы защиты с помощью замены сердца или щитка.',
      guts: 'Всякий раз, когда этот покемон спит, обожжен, парализован или отравлен, его атака увеличивается в 1,5 раза. На этого покемона не влияет обычная атака, получаемая при ожоге. Этот бонус не учитывается как модификатор характеристик.',
      hustle:
        'Физические приемы этого покемона наносят в 1,5 раза больше обычного урона, но имеют точность в 0,8 раза большую, чем у обычного покемона. На специальные приемы это не влияет. Приемы, наносящие определенный урон, такие как сейсмический бросок, влияют на точность, но не на урон. Надземный мир: Если главный покемон обладает этой способностью, количество встреч с покемонами более высокого уровня увеличивается.',
    },
    types: {
      water: 'Водный',
      fire: 'Огненный',
      bug: 'Жучий',
      flying: 'Летающий',
      poison: 'Ядовитый',
      normal: 'Нормальный',
      grass: 'Травяной',
    },
    stats: {
      hp: 'Здоровье',
      attack: 'Атака',
      defense: 'Защита',
      special_defense: 'Супер защита',
      special_attack: 'Супер атака',
      speed: 'Скорость',
    },
    pokemon_item: {
      stats: 'Характеристики',
      abilities: 'Способности',
      previous: 'Предыдущий покемон',
      next: 'Следующий покемон',
      all_pokemons: 'Все покемоны',
    },
    auth: {
      login_account: 'Вход в аккаунт PokeDom',
      enter_data: 'Введите свои данные',
      login: 'Логин',
      password: 'Пароль',
      email: 'Почта',
      gender: 'Пол',
      birth_date: 'Дата рождения',
      city: 'Город',
      registration: 'Регистрация',
      male: 'Мужчина',
      female: 'Женщина',
    },
    browser_tabs: {
      pokemons_info: 'О Покемонах',
      pokemons_table: 'Таблица Покемонов',
      pokemons_item: 'Покемон',
    },
  },
}

export default messages
