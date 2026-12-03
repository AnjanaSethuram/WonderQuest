import React from 'react';
import { useProgress } from '../../context/ProgressContext';
import type { ActiveAge, TopicId } from '../../types/curriculum';
import { CodingGames } from './CodingGames';
import {
  ActionCharadesGame,
  BalloonPopArticlesGame,
  SentenceScrambleGame,
  WordSortingBasketGame,
} from './EnglishGames';
import { ImagePuzzleGame } from './ImagePuzzleGame';
import {
  ArrayBuilderGame,
  ClockSetterGame,
  FairSharePicnicGame,
  FractionPizzaGame,
  IndianCashierGame,
  LabScaleBalancerGame,
  RocketFuelAdderGame,
  TableNinjaGame,
  TreasureVaultGame,
} from './MathGames';
import {
  DressUpWeatherGame,
  HelperDispatchGame,
  PlanetOrbitGame,
  SeasonWheelGame,
  StoneAgeQuestGame,
} from './ScienceGames';
import { SudokuGame } from './SudokuGame';

interface GameArenaProps {
  age: ActiveAge;
  topicId: TopicId;
}

export const GameArena: React.FC<GameArenaProps> = ({ age, topicId }) => {
  const { recordGameWin } = useProgress();
  const handleWin = () => recordGameWin(age, topicId);

  switch (topicId) {
    case 'parts-of-speech':
      return <WordSortingBasketGame age={age} onWin={handleWin} />;
    case 'sentences':
      return <SentenceScrambleGame age={age} onWin={handleWin} />;
    case 'articles':
      return <BalloonPopArticlesGame age={age} onWin={handleWin} />;
    case 'verbs':
      return <ActionCharadesGame age={age} onWin={handleWin} />;
    case 'addition':
      return <RocketFuelAdderGame age={age} onWin={handleWin} />;
    case 'subtraction':
      return <TreasureVaultGame age={age} onWin={handleWin} />;
    case 'time':
      return <ClockSetterGame age={age} onWin={handleWin} />;
    case 'money':
      return <IndianCashierGame age={age} onWin={handleWin} />;
    case 'measurements':
      return <LabScaleBalancerGame age={age} onWin={handleWin} />;
    case 'multiplication':
      return <ArrayBuilderGame age={age} onWin={handleWin} />;
    case 'tricky-tables':
      return <TableNinjaGame age={age} onWin={handleWin} />;
    case 'division':
      return <FairSharePicnicGame age={age} onWin={handleWin} />;
    case 'fractions':
      return <FractionPizzaGame age={age} onWin={handleWin} />;
    case 'seasons':
      return <SeasonWheelGame age={age} onWin={handleWin} />;
    case 'clothes':
      return <DressUpWeatherGame age={age} onWin={handleWin} />;
    case 'neighbourhood':
      return <HelperDispatchGame age={age} onWin={handleWin} />;
    case 'solar-system':
      return <PlanetOrbitGame age={age} onWin={handleWin} />;
    case 'early-humans':
      return <StoneAgeQuestGame age={age} onWin={handleWin} />;
    case 'visual-coding':
      return <CodingGames age={age} />;
    case 'kid-sudoku':
      return <SudokuGame age={age} />;
    case 'image-puzzles':
      return <ImagePuzzleGame age={age} />;
  }
};
