import type { TopicDefinition } from '../types/curriculum';

export const BRAIN_GYM_TOPICS: TopicDefinition[] = [
  {
    id: 'visual-coding',
    subject: 'brain-gym',
    order: 1,
    title: 'Simple Coding Games',
    shortDesc: 'Use visual command blocks, loops, and bug detective skills to guide Robo!',
    gameTitle: 'Block Coding Studio',
    gameInstructions:
      'Snap visual command blocks in order, use Repeat Loops to save blocks, and fix broken code bugs.',
    variants: {
      6: {
        levelSummary: 'Guide Robo with Move Forward, Left/Right turns, short Repeat Loops, and 1-step bug fixes.',
        lessonIntro:
          'Coding is giving a computer clear, step-by-step instructions—just like writing a recipe!',
        cards: [
          {
            heading: 'Sequence: Steps in Exact Order',
            explanation:
              'A robot follows your blocks from top to bottom. Turning before moving gives a completely different path than moving first!',
            visualType: 'coding-blocks',
            examples: [
              { label: 'Step 1 -> 2 -> 3', detail: 'Move Forward, Turn Right, Move Forward', highlight: 'Order matters!' },
              { label: 'Facing Direction', detail: 'Turn Left / Right rotates Robo without leaving its square', highlight: '90° turn' },
            ],
          },
          {
            heading: 'Loops & Bug Detective',
            explanation:
              'A Repeat Loop repeats the same move automatically. When code sends Robo the wrong way, that mistake is called a "bug"!',
            examples: [
              { label: 'Loop Shortcut', detail: 'Repeat 3 times: Move Forward = 3 steps in 1 block!', highlight: 'Loops' },
              { label: 'Debugging', detail: 'Spot the single wrong block and swap it to fix the path', highlight: 'Debug' },
            ],
          },
        ],
        keyTakeaways: [
          'Coders break big paths into tiny single steps (Move Forward, Turn Left, Turn Right).',
          'Loops repeat a pattern without clicking the same block again and again.',
          'Fixing a mistake in code is called debugging.',
        ],
        quiz: [
          {
            id: 'vc-6-1',
            type: 'mcq',
            prompt: 'Robo is facing East (right). Which block makes Robo face South (down)?',
            options: ['Turn Right', 'Move Forward', 'Turn Left', 'Repeat 2 times'],
            correctAnswer: 'Turn Right',
            explanation: 'Turning right from East rotates Robo clockwise to face South (down).',
          },
          {
            id: 'vc-6-2',
            type: 'mcq',
            prompt: 'Which block repeats "Move Forward" 4 times using only 1 block?',
            options: ['Repeat 4 times: Move Forward', 'Turn Left 4 times', 'Bug Fix', 'Stop Code'],
            correctAnswer: 'Repeat 4 times: Move Forward',
            explanation: 'A Repeat loop runs the chosen step again and again automatically.',
          },
          {
            id: 'vc-6-3',
            type: 'mcq',
            prompt: 'What do coders call a mistake in a program that makes Robo crash?',
            options: ['A bug', 'A battery', 'A rainbow', 'A bookmark'],
            correctAnswer: 'A bug',
            explanation: 'In computer coding, an error in instructions is called a bug!',
          },
          {
            id: 'vc-6-4',
            type: 'mcq',
            prompt: 'Does "Turn Left" move Robo into a new square on the grid?',
            options: ['No, it only rotates Robo in place', 'Yes, it jumps 2 squares', 'Yes, it skips rocks', 'It restarts the game'],
            correctAnswer: 'No, it only rotates Robo in place',
            explanation: 'Turning changes which way Robo faces. Use Move Forward to step into the next square.',
          },
          {
            id: 'vc-6-5',
            type: 'mcq',
            prompt: 'Why is a Loop useful in coding?',
            options: ['It solves repeating paths with fewer blocks', 'It hides the goal star', 'It deletes the robot', 'It slows down the grid'],
            correctAnswer: 'It solves repeating paths with fewer blocks',
            explanation: 'Loops keep code short, tidy, and easy to read!',
          },
        ],
      },
      7: {
        levelSummary: 'Navigate multi-turn obstacle mazes, optimize block budgets with loops, and debug paths.',
        lessonIntro:
          'Great coders think ahead: picture where Robo faces after every turn, and spot repeating rows for Loops!',
        cards: [
          {
            heading: 'Think Like Robo: Track Your Facing',
            explanation:
              'Every Turn Left or Turn Right depends on which way Robo is currently facing—not which way you look at the screen!',
            visualType: 'coding-blocks',
            examples: [
              { label: 'Facing East -> Turn Left', detail: 'Robo now faces North (up)', highlight: 'E -> N' },
              { label: 'Facing South -> Turn Right', detail: 'Robo now faces West (left)', highlight: 'S -> W' },
            ],
          },
          {
            heading: 'Loop Efficiency & Debugging',
            explanation:
              'Count how many squares lie in a straight row of gems, then wrap that move in one Repeat loop. When debugging, trace each step until Robo misses the path.',
            examples: [
              { label: '4 Gems Ahead', detail: 'Repeat 4 times: Move Forward', highlight: '1 block!' },
              { label: 'Trace & Fix', detail: 'Run broken code to see the exact step where Robo goes off-track', highlight: 'Step #3' },
            ],
          },
        ],
        keyTakeaways: [
          'Always trace Robo’s facing direction (North, East, South, West) before choosing Left or Right.',
          'Combine single turns with Repeat loops to stay under the block limit.',
          'Watch highlighted blocks while code runs to catch bugs quickly.',
        ],
        quiz: [
          {
            id: 'vc-7-1',
            type: 'mcq',
            prompt: 'Robo faces South (down). Which way will Robo face after "Turn Left"?',
            options: ['East (right)', 'West (left)', 'North (up)', 'South (down)'],
            correctAnswer: 'East (right)',
            explanation: 'From Robo’s point of view facing South (down), turning to Robo’s left points East (right).',
          },
          {
            id: 'vc-7-2',
            type: 'mcq',
            prompt: 'If Robo runs "Move Forward" 2 times, then "Turn Right", then "Move Forward" 2 times, what shape is the path?',
            options: ['An L-shaped corner', 'A straight line', 'A circle', 'Going backward'],
            correctAnswer: 'An L-shaped corner',
            explanation: 'Moving straight, turning 90 degrees, and moving straight again makes an L corner.',
          },
          {
            id: 'vc-7-3',
            type: 'mcq',
            prompt: 'You have 5 gems in a straight row and a 2-block budget. Which solution works?',
            options: ['Repeat 5 times: Move Forward', 'Click Move Forward 5 separate times', 'Turn Right 5 times', 'Clear code'],
            correctAnswer: 'Repeat 5 times: Move Forward',
            explanation: 'Wrapping Move Forward in a Repeat 5 loop uses just 1 block slot!',
          },
          {
            id: 'vc-7-4',
            type: 'mcq',
            prompt: 'Robo crashes into a rock on Block 3. What is the best debugging strategy?',
            options: ['Inspect Block 2 or 3 right before the crash and swap it', 'Delete all blocks every time', 'Press Run faster', 'Close the screen'],
            correctAnswer: 'Inspect Block 2 or 3 right before the crash and swap it',
            explanation: 'Watching which block is highlighted at the crash tells you exactly where the bug is.',
          },
          {
            id: 'vc-7-5',
            type: 'mcq',
            prompt: 'How many 90-degree Turn Right blocks turn Robo all the way around to face the opposite direction?',
            options: ['2 turns', '1 turn', '3 turns', '5 turns'],
            correctAnswer: '2 turns',
            explanation: '90° + 90° = 180°, which faces the exact opposite direction.',
          },
        ],
      },
      8: {
        levelSummary: 'Master multi-obstacle mazes, chained Repeat loops, and tricky sequence debugging.',
        lessonIntro:
          'At Age 8 level, you will combine Sequences, Nested-style Loop chains, and multi-step Debugging just like real software engineers!',
        cards: [
          {
            heading: 'Algorithm Planning',
            explanation:
              'An algorithm is a complete plan of steps to solve a problem. Sketch the route around rocks and puddles in your head before placing blocks.',
            visualType: 'coding-blocks',
            examples: [
              { label: 'Algorithm', detail: 'Plan the route -> Place blocks -> Run & Test -> Debug', highlight: '4 Steps' },
              { label: 'Chained Loops', detail: 'Repeat 3x Forward -> Turn Right -> Repeat 3x Forward', highlight: '6 gems!' },
            ],
          },
          {
            heading: 'Precision Debugging',
            explanation:
              'One reversed turn early in a sequence shifts the entire rest of the path. Watch the highlighted block execution step-by-step to isolate the exact faulty command.',
            examples: [
              { label: 'Early Bug Effect', detail: 'Wrong Turn on Step 2 pushes Steps 3–6 off course', highlight: 'Trace early' },
              { label: 'Verify', detail: 'Always re-run after swapping a bug block to confirm Robo reaches the battery', highlight: 'Test again' },
            ],
          },
        ],
        keyTakeaways: [
          'An algorithm is an ordered plan that solves a maze reliably.',
          'Chaining Repeat blocks collects long L-shaped gem paths in just 3 blocks.',
          'One early turn bug shifts every later move, so trace from Step 1.',
        ],
        quiz: [
          {
            id: 'vc-8-1',
            type: 'mcq',
            prompt: 'What is an "algorithm" in computer science?',
            options: ['A step-by-step set of instructions to solve a problem', 'A broken computer screen', 'A video game battery', 'A random guess'],
            correctAnswer: 'A step-by-step set of instructions to solve a problem',
            explanation: 'Algorithms are clear, ordered step-by-step rules that computers follow.',
          },
          {
            id: 'vc-8-2',
            type: 'mcq',
            prompt: 'Robo needs to walk 3 squares East, turn South, and walk 3 squares South. How many blocks does this take using Loops?',
            options: ['3 blocks (Repeat 3 Forward, Turn Right, Repeat 3 Forward)', '12 blocks', '1 single Move Forward block', '8 Turn blocks'],
            correctAnswer: '3 blocks (Repeat 3 Forward, Turn Right, Repeat 3 Forward)',
            explanation: 'Two Repeat loops separated by a single Turn Right block handle all 6 steps cleanly!',
          },
          {
            id: 'vc-8-3',
            type: 'mcq',
            prompt: 'Robo starts facing North. After Turn Right, Turn Right, Turn Left, which direction does Robo face?',
            options: ['East', 'West', 'North', 'South'],
            correctAnswer: 'East',
            explanation: 'North -> Right (East) -> Right (South) -> Left (East).',
          },
          {
            id: 'vc-8-4',
            type: 'mcq',
            prompt: 'Why is debugging an iterative process?',
            options: ['You test, spot where output differs from goal, fix one thing, and test again', 'You never run the code', 'You hide obstacles', 'You guess without watching'],
            correctAnswer: 'You test, spot where output differs from goal, fix one thing, and test again',
            explanation: 'Testing -> spotting the bug -> fixing -> re-testing is how real engineers debug.',
          },
          {
            id: 'vc-8-5',
            type: 'mcq',
            prompt: 'If a sequence has 3 Turn Left blocks in a row, what single turn achieves the exact same facing direction?',
            options: ['1 Turn Right block', '1 Move Forward block', '2 Turn Right blocks', 'No turn at all'],
            correctAnswer: '1 Turn Right block',
            explanation: 'Turning left 270° (3 lefts) lands on the exact same direction as turning right 90° (1 right)!',
          },
        ],
      },
    },
  },
  {
    id: 'kid-sudoku',
    subject: 'brain-gym',
    order: 2,
    title: 'Kid-Friendly Sudoku',
    shortDesc: 'Solve 4x4 picture/number grids or 6x6 Junior Sudoku using logic—no guessing!',
    gameTitle: 'Logic Sudoku Studio',
    gameInstructions:
      'Tap an empty square, then tap an icon or number below so every row, column, and box has zero repeats.',
    variants: {
      6: {
        levelSummary: '4x4 Picture Sudoku (Rocket, Planet, Star, Moon) & Numbers 1–4 with 2x2 boxes.',
        lessonIntro:
          'Sudoku is a super fun detective puzzle! Every row, every column, and every 2x2 box must hold all 4 symbols once.',
        cards: [
          {
            heading: 'The 3 Golden Rules of 4x4 Sudoku',
            explanation:
              'Check three zones before placing a picture or number: across the Row, down the Column, and inside the 2x2 Box!',
            visualType: 'sudoku-logic',
            examples: [
              { label: 'Row Rule', detail: 'Rocket, Planet, Star, Moon — each appears once in every row', highlight: 'No repeats' },
              { label: '2x2 Box Rule', detail: 'Each thick-lined 2x2 square holds all 4 items', highlight: '4 unique items' },
            ],
          },
        ],
        keyTakeaways: [
          'Start with rows, columns, or 2x2 boxes that already have 3 items filled—only 1 item is missing!',
          'If a cell glows soft red in Auto-Check, look for the matching duplicate in that row, column, or box.',
          'Switch freely between Picture Icons and Numbers 1–4!',
        ],
        quiz: [
          {
            id: 'ks-6-1',
            type: 'mcq',
            prompt: 'A row in 4x4 Sudoku has: 1, 3, 4, and one blank square. Which number goes in the blank?',
            options: ['2', '1', '3', '4'],
            correctAnswer: '2',
            explanation: 'Every row uses 1, 2, 3, and 4 once. 2 is the missing number!',
          },
          {
            id: 'ks-6-2',
            type: 'mcq',
            prompt: 'Can two Stars appear in the same column in 4x4 Picture Sudoku?',
            options: ['No, every column needs one of each picture', 'Yes, if they are different colors', 'Yes, at the corners', 'Only in the bottom row'],
            correctAnswer: 'No, every column needs one of each picture',
            explanation: 'No symbol can ever repeat in the same row, column, or 2x2 box.',
          },
          {
            id: 'ks-6-3',
            type: 'mcq',
            prompt: 'Which spot is easiest to solve FIRST on a Sudoku board?',
            options: ['A row or box that already has 3 of 4 squares filled', 'A completely empty row', 'A random corner', 'The middle line'],
            correctAnswer: 'A row or box that already has 3 of 4 squares filled',
            explanation: 'When 3 out of 4 squares are filled, only 1 choice remains!',
          },
          {
            id: 'ks-6-4',
            type: 'mcq',
            prompt: 'How many squares are inside one bold box of a 4x4 Sudoku grid?',
            options: ['4 squares (2x2)', '6 squares', '9 squares', '2 squares'],
            correctAnswer: '4 squares (2x2)',
            explanation: 'A 4x4 Sudoku is split into four 2x2 boxes of 4 squares each.',
          },
        ],
      },
      7: {
        levelSummary: '6x6 Junior Sudoku using numbers 1–6 across rows, columns, and 2x3 boxes.',
        lessonIntro:
          'Level up to 6x6 Junior Sudoku! Now every row, every column, and every 2x3 box holds the numbers 1, 2, 3, 4, 5, and 6 once.',
        cards: [
          {
            heading: 'Scanning Rows, Columns & 2x3 Boxes',
            explanation:
              'Look for "hidden singles": if a 2x3 box needs a 5, check which rows and columns already have a 5 to cross out impossible spots!',
            visualType: 'sudoku-logic',
            examples: [
              { label: 'Missing 1 of 6', detail: 'Row has 1, 2, 4, 5, 6 -> missing number MUST be 3', highlight: 'Elimination' },
              { label: '2x3 Boxes', detail: '6 boxes, each 2 rows tall by 3 columns wide', highlight: '1 to 6' },
            ],
          },
        ],
        keyTakeaways: [
          'Count 1 through 6 in nearly-full rows, columns, and 2x3 boxes first.',
          'Cross-check a box against neighboring rows and columns to rule out duplicates.',
          'Use Auto-Check to catch accidental repeats right away.',
        ],
        quiz: [
          {
            id: 'ks-7-1',
            type: 'mcq',
            prompt: 'A row in 6x6 Sudoku has 1, 2, 3, 5, 6 and one blank. What fits in the blank?',
            options: ['4', '3', '5', '1'],
            correctAnswer: '4',
            explanation: '4 is the only number from 1–6 missing in that row.',
          },
          {
            id: 'ks-7-2',
            type: 'mcq',
            prompt: 'How many squares are inside each bold box of a 6x6 Junior Sudoku?',
            options: ['6 squares (2 rows by 3 columns)', '4 squares (2x2)', '9 squares (3x3)', '12 squares'],
            correctAnswer: '6 squares (2 rows by 3 columns)',
            explanation: 'A 6x6 Sudoku has six 2x3 rectangular boxes, each holding numbers 1–6.',
          },
          {
            id: 'ks-7-3',
            type: 'mcq',
            prompt: 'If a 2x3 box needs a 6 and two empty cells are in Column 1 (which already has a 6), where must the 6 go?',
            options: ['In the remaining empty cell outside Column 1', 'In Column 1 anyway', 'Wait for another game', 'Delete Column 1'],
            correctAnswer: 'In the remaining empty cell outside Column 1',
            explanation: 'Using elimination across columns finds the one legal cell immediately!',
          },
          {
            id: 'ks-7-4',
            type: 'mcq',
            prompt: 'What should you do when Auto-Check highlights a cell in soft red?',
            options: ['Check that row, column, and box for the duplicate number and change it', 'Leave it red', 'Ignore the box rule', 'Click New Puzzle immediately'],
            correctAnswer: 'Check that row, column, and box for the duplicate number and change it',
            explanation: 'Red highlights pinpoint a conflict so you can deduce why that number repeats.',
          },
        ],
      },
      8: {
        levelSummary: 'Challenging 6x6 Junior Sudoku boards with fewer starting clues and deduction chains.',
        lessonIntro:
          'At Age 8, Sudoku trains sharp deductive reasoning! Combine box scanning with row-and-column elimination to unlock every cell without guessing.',
        cards: [
          {
            heading: 'Cross-Hatching Deduction',
            explanation:
              'Pick one number (like 6) and scan all 2x3 boxes where 6 is missing. Two rows + one column blocking cells often pinpoints the exact spot!',
            visualType: 'sudoku-logic',
            examples: [
              { label: 'Pinpoint by Blocking', detail: 'Row 1 has 4, Row 2 has 4 -> 4 in that band must sit in a free row', highlight: 'Cross-hatch' },
              { label: 'Only-Choice Cell', detail: 'If a cell sees 1,2,3,4,6 in its row/col/box, it MUST be 5!', highlight: 'Logic' },
            ],
          },
        ],
        keyTakeaways: [
          'Use cross-hatching to place one number across multiple 2x3 boxes.',
          'Check row + column + box together for a single cell when rows look sparse.',
          'Never guess—there is always a logical next move!',
        ],
        quiz: [
          {
            id: 'ks-8-1',
            type: 'mcq',
            prompt: 'Cell (Row 2, Col 4) sees 1 and 2 in its row, 3 and 4 in its column, and 6 in its 2x3 box. What MUST go there?',
            options: ['5', '1', '3', '6'],
            correctAnswer: '5',
            explanation: 'Since 1, 2, 3, 4, and 6 are all blocked, 5 is the only valid candidate!',
          },
          {
            id: 'ks-8-2',
            type: 'mcq',
            prompt: 'What is "cross-hatching" in Sudoku?',
            options: ['Scanning rows and columns through a box to find the only valid spot for a number', 'Drawing X marks randomly', 'Adding all numbers to 21', 'Erasing clues'],
            correctAnswer: 'Scanning rows and columns through a box to find the only valid spot for a number',
            explanation: 'Cross-hatching uses blocking lines from neighboring rows and columns to pinpoint placements.',
          },
          {
            id: 'ks-8-3',
            type: 'mcq',
            prompt: 'What is the sum of numbers 1 + 2 + 3 + 4 + 5 + 6 in every completed 6x6 Sudoku row?',
            options: ['21', '18', '24', '15'],
            correctAnswer: '21',
            explanation: '1 + 2 + 3 + 4 + 5 + 6 = 21! You can double-check a completed row by summing it.',
          },
          {
            id: 'ks-8-4',
            type: 'mcq',
            prompt: 'Why is Sudoku a zero-guessing game?',
            options: ['Every puzzle can be solved step-by-step using elimination rules', 'Any number fits anywhere', 'Clues change randomly', 'Only odd numbers count'],
            correctAnswer: 'Every puzzle can be solved step-by-step using elimination rules',
            explanation: 'Pure deduction from rows, columns, and boxes leads to the exact solution.',
          },
        ],
      },
    },
  },
  {
    id: 'image-puzzles',
    subject: 'brain-gym',
    order: 3,
    title: 'Image Puzzles',
    shortDesc: 'Reassemble vibrant WonderQuest scenes in Tile Swap Jigsaw or Classic Sliding mode!',
    gameTitle: 'Scene Puzzle Studio',
    gameInstructions:
      'Pick a WonderQuest scene, swap or slide tiles into place, and toggle Peek Picture whenever you need a clue.',
    variants: {
      6: {
        levelSummary: '3x3 Tile Swap Jigsaw and 3x3 Classic Sliding puzzles across 4 illustrated scenes.',
        lessonIntro:
          'Picture puzzles sharpen your eyes! Look for bright edges, sky at the top, and matching shapes to click every tile home.',
        cards: [
          {
            heading: 'Look for Edges, Colors & Clues',
            explanation:
              'Top tiles usually hold sky, suns, or treetops. Bottom tiles hold grass, ocean sand, or fire station floors!',
            visualType: 'puzzle-grid',
            examples: [
              { label: 'Tile Swap Mode', detail: 'Tap two tiles (or drag!) to trade their places', highlight: '3x3 Grid' },
              { label: 'Sliding Mode', detail: 'Tap any tile next to the empty space to slide it in', highlight: 'Classic' },
            ],
          },
        ],
        keyTakeaways: [
          'Use "Peek Picture" to study where landmarks belong.',
          'Build the top row first in Sliding Puzzles—never break a finished top row unless needed.',
          'Match continuing lines like horizons, ladders, or planet rings across tile edges!',
        ],
        quiz: [
          {
            id: 'ip-6-1',
            type: 'mcq',
            prompt: 'In an Underwater Reef puzzle, where do golden ocean sand tiles usually belong?',
            options: ['Along the bottom row', 'In the top corners', 'Above the clouds', 'Inside the sun'],
            correctAnswer: 'Along the bottom row',
            explanation: 'Sand rests on the sea floor at the bottom of the picture!',
          },
          {
            id: 'ip-6-2',
            type: 'mcq',
            prompt: 'In Classic Sliding Puzzle mode, which tiles can move on your turn?',
            options: ['Only tiles directly next to the empty space (up, down, left, right)', 'Any corner tile', 'Diagonal tiles only', 'Two tiles at once'],
            correctAnswer: 'Only tiles directly next to the empty space (up, down, left, right)',
            explanation: 'Sliding puzzles let adjacent tiles slide straight into the open slot.',
          },
          {
            id: 'ip-6-3',
            type: 'mcq',
            prompt: 'How does the "Peek Picture" button help you solve a puzzle?',
            options: ['It shows the completed picture so you know where pieces belong', 'It scrambles the tiles more', 'It deletes half the tiles', 'It hides the colors'],
            correctAnswer: 'It shows the completed picture so you know where pieces belong',
            explanation: 'Peeking lets you compare shapes and colors to the finished scene!',
          },
          {
            id: 'ip-6-4',
            type: 'mcq',
            prompt: 'How many total squares are in a 3x3 grid?',
            options: ['9 squares', '6 squares', '12 squares', '16 squares'],
            correctAnswer: '9 squares',
            explanation: '3 rows × 3 columns = 9 squares total.',
          },
        ],
      },
      7: {
        levelSummary: '4x4 Tile Swap Jigsaw (16 pieces) and 3x3 Classic Sliding challenges.',
        lessonIntro:
          'At Age 7, tackle a 16-piece 4x4 Tile Swap Jigsaw! Follow continuous lines like rocket trails, coral branches, and fire ladders across borders.',
        cards: [
          {
            heading: 'Visual Continuity Across 16 Tiles',
            explanation:
              'When two neighbor tiles match, lines and shapes flow seamlessly across the seam with zero jumps!',
            visualType: 'puzzle-grid',
            examples: [
              { label: 'Corners First', detail: 'Spot the 4 corner pieces using sky, ground, and outer edges', highlight: 'Strategy' },
              { label: 'Row by Row', detail: 'In Sliding mode, finish Row 1 cleanly before solving Rows 2–3', highlight: 'Method' },
            ],
          },
        ],
        keyTakeaways: [
          'Corners and outer edges anchor a 4x4 jigsaw quickly.',
          'Trace continuous curves like Saturn’s rings or jungle vines across tile borders.',
          'Keep moves tidy to solve in fewer swaps!',
        ],
        quiz: [
          {
            id: 'ip-7-1',
            type: 'mcq',
            prompt: 'How many pieces make up a 4x4 Jigsaw Grid?',
            options: ['16 pieces', '9 pieces', '12 pieces', '20 pieces'],
            correctAnswer: '16 pieces',
            explanation: '4 rows × 4 columns = 16 puzzle tiles.',
          },
          {
            id: 'ip-7-2',
            type: 'mcq',
            prompt: 'What is the smartest first step in a 3x3 Sliding Puzzle?',
            options: ['Place tiles 1, 2, and 3 into the top row first', 'Slide tiles randomly forever', 'Solve only the center tile first', 'Keep swapping corners'],
            correctAnswer: 'Place tiles 1, 2, and 3 into the top row first',
            explanation: 'Completing the top row shrinks the remaining puzzle into a simple 2x3 area!',
          },
          {
            id: 'ip-7-3',
            type: 'mcq',
            prompt: 'Which clue best confirms two jigsaw tiles sit side-by-side?',
            options: ['Colors, lines, and shapes connect smoothly across the seam', 'Both tiles have bright colors anywhere', 'They are far apart', 'One is upside down'],
            correctAnswer: 'Colors, lines, and shapes connect smoothly across the seam',
            explanation: 'Continuous edges and matching color gradients prove two tiles are true neighbors.',
          },
          {
            id: 'ip-7-4',
            type: 'mcq',
            prompt: 'In Tile Swap mode, how many swaps does it take at most if 2 tiles are swapped with each other?',
            options: ['1 swap fixes both tiles at once', '4 swaps', '9 swaps', '0 swaps'],
            correctAnswer: '1 swap fixes both tiles at once',
            explanation: 'Swapping two mutually misplaced tiles drops both straight into their home positions!',
          },
        ],
      },
      8: {
        levelSummary: 'Speed-strategy 4x4 Tile Swap Jigsaws and minimal-move 3x3 Sliding Puzzles.',
        lessonIntro:
          'Challenge yourself to solve 4x4 16-piece illustrations and 3x3 Sliding Puzzles in as few moves as possible!',
        cards: [
          {
            heading: 'Cycle Swapping & Sliding Rotations',
            explanation:
              'Always place one tile directly into its true home spot on every swap in 4x4 Jigsaw—that guarantees finishing in 15 swaps or fewer!',
            visualType: 'puzzle-grid',
            examples: [
              { label: 'Optimal Swaps', detail: 'Each swap puts at least 1 tile into its exact final square', highlight: '<= 15 moves' },
              { label: '2x2 Carousel', detail: 'Rotate 3 tiles around the empty space in Sliding mode without breaking Row 1', highlight: 'Pro move' },
            ],
          },
        ],
        keyTakeaways: [
          'Placing one tile home on every swap guarantees solving a 4x4 puzzle in <= 15 moves!',
          'Use 2x2 carousel rotations to reposition adjacent pieces in Sliding mode.',
          'Practice spatial visualization across all 4 WonderQuest illustrated scenes.',
        ],
        quiz: [
          {
            id: 'ip-8-1',
            type: 'mcq',
            prompt: 'If every swap places at least 1 tile into its final home on a 16-tile board, what is the MAXIMUM moves needed?',
            options: ['15 moves', '32 moves', '50 moves', '16 moves always'],
            correctAnswer: '15 moves',
            explanation: 'Placing 15 tiles correctly automatically leaves the 16th tile in its home too!',
          },
          {
            id: 'ip-8-2',
            type: 'mcq',
            prompt: 'After finishing the top row of a 3x3 Sliding Puzzle, how many tiles remain to arrange?',
            options: ['5 tiles + 1 empty slot in the bottom 2x3 area', '8 tiles', '2 tiles', '9 tiles'],
            correctAnswer: '5 tiles + 1 empty slot in the bottom 2x3 area',
            explanation: 'Once Row 1 (3 tiles) is locked, only 5 moving tiles and 1 empty slot remain.',
          },
          {
            id: 'ip-8-3',
            type: 'mcq',
            prompt: 'Why is a 3x3 Sliding Puzzle impossible if only two tiles are swapped from the solved board?',
            options: ['Sliding moves preserve mathematical parity—an odd single swap is unsolvable', 'The tiles are too heavy', 'Empty slots cannot move up', 'It needs 4 rows'],
            correctAnswer: 'Sliding moves preserve mathematical parity—an odd single swap is unsolvable',
            explanation: 'Every valid sliding puzzle scramble is generated via legal slides (even permutation parity) so it is always solvable!',
          },
          {
            id: 'ip-8-4',
            type: 'mcq',
            prompt: 'Which scene features Saturn’s rings, Mars, Earth, and a flying rocket?',
            options: ['Solar System Planets', 'Jungle Animals', 'Neighborhood Fire Station', 'Underwater Reef'],
            correctAnswer: 'Solar System Planets',
            explanation: 'That is our Solar System Planets illustration!',
          },
        ],
      },
    },
  },
];
