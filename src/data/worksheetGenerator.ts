import type { ActiveAge, TopicId } from '../types/curriculum';

export interface WorksheetItem {
  id: string;
  prompt: string;
  kind:
    | 'handwriting'
    | 'column-add'
    | 'column-sub'
    | 'clock-read'
    | 'clock-draw'
    | 'rupee-sum'
    | 'fraction-shade'
    | 'array-dots'
    | 'short-blank';
  topNum?: number;
  bottomNum?: number;
  clockHour?: number;
  clockMinute?: number;
  rupees?: number[];
  fracNum?: number;
  fracDen?: number;
  rows?: number;
  cols?: number;
}

export interface TopicWorksheet {
  instructions: string;
  items: WorksheetItem[];
}

export function generateWorksheet(topicId: TopicId, age: ActiveAge): TopicWorksheet {
  switch (topicId) {
    case 'parts-of-speech':
      return {
        instructions: 'Read each prompt carefully and write your answer neatly on the primary writing lines.',
        items:
          age === 6
            ? [
                { id: '1', kind: 'handwriting', prompt: 'Write two NOUNS (names of a person, place, animal, or thing):' },
                { id: '2', kind: 'handwriting', prompt: 'Circle the ADJECTIVE and write it: "The red apple is sweet."' },
                { id: '3', kind: 'handwriting', prompt: 'Write a pronoun ("He", "She", or "It"): "Ria has a kite. ___ flies it."' },
                { id: '4', kind: 'short-blank', prompt: 'Sort "puppy": Is it a Noun, Pronoun, or Adjective? _________' },
                { id: '5', kind: 'short-blank', prompt: 'Sort "happy": Is it a Noun or an Adjective? _________' },
                { id: '6', kind: 'handwriting', prompt: 'Write one describing word (Adjective) for an elephant:' },
                { id: '7', kind: 'handwriting', prompt: 'Write a naming word (Noun) for your favorite place:' },
                { id: '8', kind: 'handwriting', prompt: 'Write a short sentence using the adjective "blue":' },
              ]
            : [
                { id: '1', kind: 'handwriting', prompt: 'List 2 Common Nouns and 1 Proper (Special) Noun:' },
                { id: '2', kind: 'handwriting', prompt: 'Replace the underlined words with a pronoun: "Aarav and I love music."' },
                { id: '3', kind: 'handwriting', prompt: 'Underline and write 2 adjectives in: "The fluffy kitten drank warm milk."' },
                { id: '4', kind: 'short-blank', prompt: 'Is "library" a Noun, Pronoun, or Adjective? _________' },
                { id: '5', kind: 'short-blank', prompt: 'Fill in a pronoun: "The stars shine brightly. ___ look tiny."' },
                { id: '6', kind: 'handwriting', prompt: 'Write a comparative adjective ("tall / taller / tallest") for a mountain:' },
                { id: '7', kind: 'handwriting', prompt: 'Write an adjective that describes taste (like crunchy or sour):' },
                { id: '8', kind: 'handwriting', prompt: 'Write a complete sentence using a noun, a pronoun, and an adjective:' },
              ],
      };

    case 'sentences':
      return {
        instructions: 'Fix capital letters, add punctuation (. or ?), or separate Subject and Predicate.',
        items: [
          { id: '1', kind: 'handwriting', prompt: 'Unscramble into a sentence: "barks / the / dog / happy"' },
          { id: '2', kind: 'handwriting', prompt: 'Unscramble into a question: "name / is / what / your"' },
          { id: '3', kind: 'short-blank', prompt: 'Add "." or "?": Where is my red cap ___' },
          { id: '4', kind: 'short-blank', prompt: 'Add "." or "?": Every planet orbits the Sun ___' },
          { id: '5', kind: 'handwriting', prompt: 'Write the SUBJECT (naming part) of: "Two green frogs hopped into the pond."' },
          { id: '6', kind: 'handwriting', prompt: 'Write the PREDICATE (telling part) of: "My grandmother baked warm cookies."' },
          { id: '7', kind: 'handwriting', prompt: age === 6 ? 'Write a neat sentence about your pet or favorite toy:' : 'Turn this fragment into a full sentence: "Under the wooden bridge..."' },
          { id: '8', kind: 'handwriting', prompt: 'Write one asking sentence (question) of your own:' },
        ],
      };

    case 'articles':
      return {
        instructions: 'Write "a", "an", or "the" neatly in each blank. Listen carefully to starting sounds!',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'I packed ___ juicy orange for lunch.' },
          { id: '2', kind: 'short-blank', prompt: 'Look up at ___ bright Moon tonight!' },
          { id: '3', kind: 'short-blank', prompt: 'Maya rode ___ blue bicycle to the park.' },
          { id: '4', kind: 'short-blank', prompt: 'She carries ___ umbrella when dark clouds gather.' },
          { id: '5', kind: 'short-blank', prompt: age === 6 ? 'We saw ___ elephant at the sanctuary.' : 'We waited for ___ hour before the train arrived.' },
          { id: '6', kind: 'short-blank', prompt: age === 8 ? 'A compass is ___ useful instrument.' : 'He ate ___ boiled egg for breakfast.' },
          { id: '7', kind: 'handwriting', prompt: 'Write a phrase with "an" using a vowel sound (a, e, i, o, u):' },
          { id: '8', kind: 'handwriting', prompt: 'Write a sentence using "the" for something unique in the sky:' },
        ],
      };

    case 'verbs':
      return {
        instructions: 'Identify action verbs and use helping verbs (is, am, are) correctly.',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'Fill in "is", "am", or "are": I ___ ready to learn!' },
          { id: '2', kind: 'short-blank', prompt: 'Fill in "is", "am", or "are": Three puppies ___ chasing the ball.' },
          { id: '3', kind: 'short-blank', prompt: 'Fill in "is", "am", or "are": This ripe mango ___ very sweet.' },
          { id: '4', kind: 'handwriting', prompt: 'Circle and write the action verb: "A frog leaps across the pond."' },
          { id: '5', kind: 'handwriting', prompt: 'Write 3 action verbs you can do at the playground:' },
          { id: '6', kind: 'short-blank', prompt: 'Fix the verb: "A chef (cook / cooks) soup every morning."' },
          { id: '7', kind: 'handwriting', prompt: 'Write a sentence using "are" and an "-ing" action verb:' },
          { id: '8', kind: 'handwriting', prompt: 'Write a sentence using "am" to describe what you are doing today:' },
        ],
      };

    case 'addition': {
      const pairs =
        age === 6
          ? [
              [23, 14],
              [27, 15],
              [38, 24],
              [46, 27],
              [35, 28],
              [54, 39],
            ]
          : age === 7
          ? [
              [145, 128],
              [267, 154],
              [189, 111],
              [236, 149],
              [174, 248],
              [295, 168],
            ]
          : [
              [468, 375],
              [589, 246],
              [547, 386],
              [386, 248],
              [675, 288],
              [492, 399],
            ];
      return {
        instructions: 'Add Ones first, then Tens, then Hundreds. Use the top box to write any carried 1!',
        items: [
          ...pairs.map(([a, b], i) => ({
            id: String(i + 1),
            kind: 'column-add' as const,
            prompt: `Problem ${i + 1}`,
            topNum: a,
            bottomNum: b,
          })),
          {
            id: '7',
            kind: 'handwriting',
            prompt:
              age === 6
                ? 'Word Problem: Sam has 26 stickers and gets 17 more. How many stickers in all?'
                : age === 7
                ? 'Word Problem: A train has 236 seats in Coach A and 149 in Coach B. Total seats?'
                : 'Word Problem: A library has 547 science books and 386 storybooks. Total books?',
          },
          {
            id: '8',
            kind: 'short-blank',
            prompt: 'Explain in one line: When do we carry 1 to the Tens column? ____________________',
          },
        ],
      };
    }

    case 'subtraction': {
      const pairs =
        age === 6
          ? [
              [58, 23],
              [43, 18],
              [60, 24],
              [72, 29],
              [81, 36],
              [94, 47],
            ]
          : age === 7
          ? [
              [354, 129],
              [412, 157],
              [300, 145],
              [450, 275],
              [421, 168],
              [382, 196],
            ]
          : [
              [804, 368],
              [1000, 465],
              [950, 678],
              [723, 489],
              [900, 543],
              [841, 476],
            ];
      return {
        instructions: 'Subtract from right to left (Ones -> Tens -> Hundreds). Cross out and borrow when needed!',
        items: [
          ...pairs.map(([a, b], i) => ({
            id: String(i + 1),
            kind: 'column-sub' as const,
            prompt: `Problem ${i + 1}`,
            topNum: a,
            bottomNum: b,
          })),
          {
            id: '7',
            kind: 'handwriting',
            prompt:
              age === 6
                ? 'Word Problem: 72 balloons were tied at a party. 29 floated away. How many are left?'
                : age === 7
                ? 'Word Problem: A bakery made 450 cookies and sold 275. How many cookies remain?'
                : 'Word Problem: A hall has 950 seats and 678 are filled. How many empty seats?',
          },
          {
            id: '8',
            kind: 'short-blank',
            prompt: 'How can you check a subtraction answer using addition? ____________________',
          },
        ],
      };
    }

    case 'time':
      return {
        instructions: 'Read the analog clocks on the left, then draw the hour and minute hands on the blank clocks!',
        items: [
          { id: '1', kind: 'clock-read', prompt: 'Write the digital time:', clockHour: age === 6 ? 3 : 2, clockMinute: age === 6 ? 0 : 15 },
          { id: '2', kind: 'clock-read', prompt: 'Write the digital time:', clockHour: age === 6 ? 7 : age === 7 ? 5 : 10, clockMinute: age === 6 ? 30 : age === 7 ? 45 : 35 },
          { id: '3', kind: 'clock-read', prompt: 'Write the digital time:', clockHour: age === 8 ? 4 : 9, clockMinute: age === 8 ? 20 : 30 },
          { id: '4', kind: 'clock-draw', prompt: age === 6 ? 'Draw hands for 5:00' : age === 7 ? 'Draw hands for 8:15' : 'Draw hands for 6:40' },
          { id: '5', kind: 'clock-draw', prompt: age === 6 ? 'Draw hands for 11:30' : age === 7 ? 'Draw hands for 3:45' : 'Draw hands for 11:50' },
          { id: '6', kind: 'short-blank', prompt: 'How many days are in 1 week? _____   How many months in 1 year? _____' },
          { id: '7', kind: 'short-blank', prompt: '1 hour = _____ minutes.   Which day comes after Wednesday? _____________' },
          { id: '8', kind: 'handwriting', prompt: age === 8 ? 'A movie starts at 4:15 PM and lasts 1 hr 30 min. What time does it end?' : 'Write the name of the shortest month of the year:' },
        ],
      };

    case 'money':
      return {
        instructions: 'Count the Indian Rupee (₹) coins and notes, and solve the market change problems.',
        items: [
          { id: '1', kind: 'rupee-sum', prompt: 'Add these Rupees:', rupees: age === 6 ? [10, 5, 2] : [50, 20, 10, 5] },
          { id: '2', kind: 'rupee-sum', prompt: 'Add these Rupees:', rupees: age === 6 ? [20, 10, 1] : age === 7 ? [100, 50, 20] : [200, 100, 50, 20] },
          { id: '3', kind: 'rupee-sum', prompt: 'Add these Rupees:', rupees: age === 8 ? [500, 200, 50] : [20, 20, 5, 2] },
          { id: '4', kind: 'short-blank', prompt: 'How many ₹5 coins make ₹20? _____ coins' },
          { id: '5', kind: 'short-blank', prompt: age === 6 ? 'A mango costs ₹15. You pay ₹20. Change = ₹_____' : 'A toy costs ₹135. You pay ₹200. Change = ₹_____' },
          { id: '6', kind: 'short-blank', prompt: 'A pencil costs ₹8 and an eraser costs ₹6. Total = ₹_____' },
          { id: '7', kind: 'handwriting', prompt: age === 8 ? 'List the fewest notes/coins to make ₹275:' : 'Draw or list notes/coins to make ₹35:' },
          { id: '8', kind: 'handwriting', prompt: 'If 1 notebook costs ₹25, how much do 3 notebooks cost? Show your addition:' },
        ],
      };

    case 'measurements':
      return {
        instructions: 'Choose the right metric unit (cm, m, g, kg, ml, l) and convert measurements.',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'Best unit for a crayon’s length (cm / kg): _____' },
          { id: '2', kind: 'short-blank', prompt: 'Best unit for water in a large bucket (ml / l): _____' },
          { id: '3', kind: 'short-blank', prompt: 'Best unit for a heavy rice sack (g / kg): _____' },
          { id: '4', kind: 'short-blank', prompt: '1 meter (m) = _____ centimeters (cm).   3 m = _____ cm.' },
          { id: '5', kind: 'short-blank', prompt: '1 kilogram (kg) = _____ grams (g).   500 g + 500 g = _____ kg.' },
          { id: '6', kind: 'short-blank', prompt: '1 liter (l) = _____ milliliters (ml).   1000 ml - 350 ml = _____ ml.' },
          { id: '7', kind: 'handwriting', prompt: 'Which is heavier: 1 kg of cotton or 1 kg of stones? Explain why:' },
          { id: '8', kind: 'handwriting', prompt: 'A ribbon is 2 m 40 cm long. Write its total length in centimeters:' },
        ],
      };

    case 'multiplication':
      return {
        instructions: 'Count the dot arrays and write both the repeated addition and multiplication sentence!',
        items: [
          { id: '1', kind: 'array-dots', prompt: 'Write the multiplication:', rows: 2, cols: 4 },
          { id: '2', kind: 'array-dots', prompt: 'Write the multiplication:', rows: 3, cols: 5 },
          { id: '3', kind: 'array-dots', prompt: 'Write the multiplication:', rows: 4, cols: 6 },
          { id: '4', kind: 'short-blank', prompt: 'Write as multiplication: 6 + 6 + 6 + 6 = ___ × ___ = ___' },
          { id: '5', kind: 'short-blank', prompt: '7 × 0 = _____     9 × 1 = _____' },
          { id: '6', kind: 'short-blank', prompt: 'If 4 × 7 = 28, then 7 × 4 = _____' },
          { id: '7', kind: 'handwriting', prompt: 'There are 5 bicycles. Each has 2 wheels. Write the multiplication and answer:' },
          { id: '8', kind: 'handwriting', prompt: age === 8 ? 'Break apart 24 × 3 = (20 × 3) + (4 × 3) to solve:' : 'A tray has 3 rows of 6 cupcakes. How many cupcakes total?' },
        ],
      };

    case 'tricky-tables':
      return {
        instructions: 'Practice quick recall and number patterns for Multiplication Tables 2 to 12!',
        items: [
          { id: '1', kind: 'short-blank', prompt: '2 × 8 = _____     5 × 7 = _____     10 × 9 = _____' },
          { id: '2', kind: 'short-blank', prompt: '3 × 6 = _____     4 × 7 = _____     6 × 8 = _____' },
          { id: '3', kind: 'short-blank', prompt: '7 × 8 = _____     8 × 9 = _____     7 × 7 = _____' },
          { id: '4', kind: 'short-blank', prompt: '9 × 4 = _____     9 × 7 = _____     9 × 9 = _____' },
          { id: '5', kind: 'short-blank', prompt: '11 × 6 = _____    11 × 9 = _____    11 × 12 = _____' },
          { id: '6', kind: 'short-blank', prompt: '12 × 5 = _____    12 × 8 = _____    12 × 12 = _____' },
          { id: '7', kind: 'handwriting', prompt: 'Explain the 9-times trick (how do the two digits of 9×4 = 36 add up?):' },
          { id: '8', kind: 'handwriting', prompt: 'Use the 12 = 10 + 2 trick to solve 12 × 7 step-by-step:' },
        ],
      };

    case 'division':
      return {
        instructions: 'Share equally and connect multiplication fact families to division!',
        items: [
          { id: '1', kind: 'short-blank', prompt: '8 ÷ 2 = _____     12 ÷ 3 = _____' },
          { id: '2', kind: 'short-blank', prompt: '15 ÷ 5 = _____    20 ÷ 4 = _____' },
          { id: '3', kind: 'short-blank', prompt: '36 ÷ 6 = _____    45 ÷ 5 = _____' },
          { id: '4', kind: 'short-blank', prompt: '72 ÷ 8 = _____    14 ÷ 14 = _____' },
          { id: '5', kind: 'short-blank', prompt: 'Fact Family: 6 × 4 = 24  ->  24 ÷ 6 = _____  and  24 ÷ 4 = _____' },
          { id: '6', kind: 'handwriting', prompt: 'Share 16 stickers equally among 4 friends. How many stickers does each friend get?' },
          { id: '7', kind: 'handwriting', prompt: age === 8 ? 'Divide with remainder: 23 ÷ 4 = ___ Remainder ___' : '28 flowers are tied into bunches of 4. How many bunches?' },
          { id: '8', kind: 'handwriting', prompt: 'Write your own fair-sharing story problem for 18 ÷ 3:' },
        ],
      };

    case 'fractions':
      return {
        instructions: 'Shade the fraction shown below each shape, and identify Numerator and Denominator.',
        items: [
          { id: '1', kind: 'fraction-shade', prompt: 'Shade 1/2 of this bar:', fracNum: 1, fracDen: 2 },
          { id: '2', kind: 'fraction-shade', prompt: 'Shade 1/4 of this bar:', fracNum: 1, fracDen: 4 },
          { id: '3', kind: 'fraction-shade', prompt: 'Shade 2/3 of this bar:', fracNum: 2, fracDen: 3 },
          { id: '4', kind: 'fraction-shade', prompt: 'Shade 3/4 of this bar:', fracNum: 3, fracDen: 4 },
          { id: '5', kind: 'short-blank', prompt: 'In 3/5, the Numerator (top) is _____ and Denominator (bottom) is _____.' },
          { id: '6', kind: 'short-blank', prompt: 'How many quarters (1/4) make 1 whole pizza? _____ quarters' },
          { id: '7', kind: 'short-blank', prompt: 'Which is larger: 1/2 or 1/4? _____     1/2 = ___ / 4' },
          { id: '8', kind: 'handwriting', prompt: 'Maya cut a cake into 4 equal slices and ate 1. What fraction of the cake is LEFT?' },
        ],
      };

    case 'seasons':
      return {
        instructions: 'Match weather clues, seasonal foods, and nature changes to the 5 seasons.',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'List the 5 main seasons: Summer, _________, _________, _________, Spring.' },
          { id: '2', kind: 'short-blank', prompt: 'We use umbrellas and splash in puddles during the _________ season.' },
          { id: '3', kind: 'short-blank', prompt: 'Trees shed dry golden and orange leaves in _________.' },
          { id: '4', kind: 'short-blank', prompt: 'Flowers bloom and days feel pleasant in _________.' },
          { id: '5', kind: 'handwriting', prompt: 'Name 2 fruits or cool drinks we enjoy in Summer:' },
          { id: '6', kind: 'handwriting', prompt: 'Why is the Monsoon season important for farmers and rivers?' },
          { id: '7', kind: 'handwriting', prompt: age === 8 ? 'What causes seasons to change around the year?' : 'What keeps us cozy during Winter?' },
          { id: '8', kind: 'handwriting', prompt: 'Write 2 sentences about your favorite season and why you like it:' },
        ],
      };

    case 'clothes':
      return {
        instructions: 'Connect fabrics (cotton, wool, silk, waterproof) to their sources and weather.',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'Cotton comes from _________.   Wool comes from _________.' },
          { id: '2', kind: 'short-blank', prompt: 'Shiny silk thread is spun by _________.' },
          { id: '3', kind: 'short-blank', prompt: 'Best clothing for pouring rain: _________ and rubber _________.' },
          { id: '4', kind: 'handwriting', prompt: 'Why are light cotton clothes best for hot summer days?' },
          { id: '5', kind: 'handwriting', prompt: 'How do woollen sweaters keep our bodies warm in Winter?' },
          { id: '6', kind: 'short-blank', prompt: 'Natural or Synthetic? Nylon raincoat: _________   Cotton T-shirt: _________' },
          { id: '7', kind: 'handwriting', prompt: 'Name two special uniforms worn by community helpers:' },
          { id: '8', kind: 'handwriting', prompt: 'Pack a 3-item outfit list for a trip to a Snowy Mountain:' },
        ],
      };

    case 'neighbourhood':
      return {
        instructions: 'Match community helpers to their workplaces, tools, and neighborhood duties.',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'Doctors and nurses care for patients at a _________.' },
          { id: '2', kind: 'short-blank', prompt: 'We buy stamps and mail letters at the _________.' },
          { id: '3', kind: 'short-blank', prompt: 'Families keep savings safe at a _________.' },
          { id: '4', kind: 'short-blank', prompt: 'Tool check: A doctor uses a _________ to listen to heartbeats.' },
          { id: '5', kind: 'handwriting', prompt: 'How do firefighters and police officers help during an emergency?' },
          { id: '6', kind: 'handwriting', prompt: 'Why should vehicles give way when they hear an ambulance siren?' },
          { id: '7', kind: 'handwriting', prompt: 'List 2 ways children can help keep their neighborhood park clean:' },
          { id: '8', kind: 'handwriting', prompt: 'Write a thank-you sentence to one community helper in your neighborhood:' },
        ],
      };

    case 'solar-system':
      return {
        instructions: 'Name the 8 planets in order from the Sun and explain Earth’s motion and the Moon.',
        items: [
          { id: '1', kind: 'handwriting', prompt: 'Write all 8 planets in order starting from Mercury:' },
          { id: '2', kind: 'short-blank', prompt: 'Closest planet to the Sun: _________   Largest planet: _________' },
          { id: '3', kind: 'short-blank', prompt: 'Planet famous for bright icy rings: _________   The Red Planet: _________' },
          { id: '4', kind: 'short-blank', prompt: 'Earth is the ___ planet from the Sun.   Hottest planet: _________' },
          { id: '5', kind: 'handwriting', prompt: 'What causes Day and Night on Earth (and how many hours does one spin take)?' },
          { id: '6', kind: 'handwriting', prompt: 'How long does Earth take to revolve once around the Sun?' },
          { id: '7', kind: 'short-blank', prompt: 'Where does the Moon get its glow? It reflects light from the _________.' },
          { id: '8', kind: 'handwriting', prompt: age === 8 ? 'Between which two planets is the Asteroid Belt located?' : 'Write one cool fact about Planet Earth:' },
        ],
      };

    case 'early-humans':
      return {
        instructions: 'Trace early human life from caves and flint sparks to farming, pottery, and the wheel.',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'Before houses existed, early humans slept safely inside rock _________.' },
          { id: '2', kind: 'short-blank', prompt: 'Striking two _________ stones together created sparks for fire.' },
          { id: '3', kind: 'handwriting', prompt: 'Write 3 ways the discovery of fire helped early humans:' },
          { id: '4', kind: 'short-blank', prompt: 'One of the very first animals tamed by early humans was the _________.' },
          { id: '5', kind: 'handwriting', prompt: 'Why did early human farmers build their villages near rivers?' },
          { id: '6', kind: 'handwriting', prompt: 'How did clay pots help early farmers?' },
          { id: '7', kind: 'handwriting', prompt: 'What did early humans observe that helped them invent the wooden wheel?' },
          { id: '8', kind: 'handwriting', prompt: 'What kind of pictures did early humans paint on cave walls?' },
        ],
      };

    case 'visual-coding':
      return {
        instructions: 'Trace Robo’s steps in order, spot loops, and fix broken bug blocks!',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'Robo faces North (up). After "Turn Right", Robo faces: _________' },
          { id: '2', kind: 'short-blank', prompt: 'Robo faces East (right). After "Turn Left", Robo faces: _________' },
          { id: '3', kind: 'short-blank', prompt: 'Rewrite with 1 Repeat Loop: Forward, Forward, Forward, Forward -> Repeat ___ times: Forward' },
          { id: '4', kind: 'handwriting', prompt: 'What is "debugging" in coding? Explain in your own words:' },
          { id: '5', kind: 'handwriting', prompt: 'Write 3 steps to help Robo walk 2 squares Forward and turn Right:' },
          { id: '6', kind: 'short-blank', prompt: 'How many 90° Turn Right blocks turn Robo around to face backwards? _____ turns' },
          { id: '7', kind: 'handwriting', prompt: 'Fix the bug: Robo went South into a puddle instead of North. Which turn block was wrong?' },
          { id: '8', kind: 'handwriting', prompt: 'Describe one real-life loop (something you repeat every morning):' },
        ],
      };

    case 'kid-sudoku':
      return {
        instructions: 'Solve each mini Sudoku row or box using logic so no number repeats!',
        items: [
          { id: '1', kind: 'short-blank', prompt: '4x4 Row: [ 1 ] [ ___ ] [ 4 ] [ 2 ]   Missing number = _____' },
          { id: '2', kind: 'short-blank', prompt: '4x4 Column: [ 3 ] [ 1 ] [ ___ ] [ 4 ]   Missing number = _____' },
          { id: '3', kind: 'short-blank', prompt: '4x4 Box: Top [ 2, 4 ], Bottom [ 1, ___ ]   Missing number = _____' },
          { id: '4', kind: 'short-blank', prompt: '6x6 Row: [ 6 ] [ 2 ] [ ___ ] [ 4 ] [ 1 ] [ 5 ]   Missing number = _____' },
          { id: '5', kind: 'short-blank', prompt: '6x6 Row: [ 1 ] [ 3 ] [ 5 ] [ 2 ] [ ___ ] [ 6 ]   Missing number = _____' },
          { id: '6', kind: 'short-blank', prompt: 'Add all digits in a 4x4 row (1 + 2 + 3 + 4) = _____' },
          { id: '7', kind: 'handwriting', prompt: 'Why is a square with 3 out of 4 items already filled the best place to start?' },
          { id: '8', kind: 'handwriting', prompt: 'Write the 3 rules of Sudoku (Row, Column, Box):' },
        ],
      };

    case 'image-puzzles':
      return {
        instructions: 'Practice visual puzzle clues, edge matching, and tile counting!',
        items: [
          { id: '1', kind: 'short-blank', prompt: 'Total tiles in a 3x3 puzzle = _____ tiles.   Total tiles in a 4x4 puzzle = _____ tiles.' },
          { id: '2', kind: 'short-blank', prompt: 'In a Sunny Park picture, do blue sky tiles belong at the Top or Bottom? _________' },
          { id: '3', kind: 'short-blank', prompt: 'In a 3x3 Sliding Puzzle, how many spaces are left empty so tiles can slide? _____' },
          { id: '4', kind: 'handwriting', prompt: 'List 2 visual clues you look for when matching two puzzle tiles together:' },
          { id: '5', kind: 'handwriting', prompt: 'In a Solar System puzzle, where would you place the curved ring tiles of Saturn?' },
          { id: '6', kind: 'handwriting', prompt: 'Why is finishing the top row first helpful in a Sliding Puzzle?' },
          { id: '7', kind: 'short-blank', prompt: 'If you swap 2 tiles that are in each other’s spots, how many moves fix both? _____ move' },
          { id: '8', kind: 'handwriting', prompt: 'Draw or describe your favorite WonderQuest puzzle scene:' },
        ],
      };
  }
}
