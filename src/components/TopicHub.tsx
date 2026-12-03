import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Gamepad2,
  HelpCircle,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../context/SpeechContext';
import { SUBJECT_META } from '../data/curriculumIndex';
import type { ActiveAge, SubjectId, TopicDefinition } from '../types/curriculum';
import { ReadAloudButton } from './ReadAloudButton';
import { WorksheetModal } from './WorksheetModal';
import { GameArena } from './games/GameArena';
import { LessonVisuals } from './lesson/LessonVisuals';

interface TopicHubProps {
  age: ActiveAge;
  topic: TopicDefinition;
  onBack: () => void;
  onOpenCertificate: (subject?: SubjectId) => void;
}

type HubTab = 'lesson' | 'quiz' | 'game';

export const TopicHub: React.FC<TopicHubProps> = ({
  age,
  topic,
  onBack,
  onOpenCertificate,
}) => {
  const { progress, markLessonComplete, recordQuizResult, playFx } = useProgress();
  const { stop } = useSpeech();
  const [activeTab, setActiveTab] = useState<HubTab>(
    topic.subject === 'brain-gym' ? 'game' : 'lesson'
  );
  const [showWorksheet, setShowWorksheet] = useState(false);

  const variant = topic.variants[age];
  const subjectMeta = SUBJECT_META[topic.subject];
  const progressKey = `${age}:${topic.id}`;
  const isLessonDone = Boolean(progress.completedLessons[progressKey]);
  const bestStars = progress.quizStars[progressKey] ?? 0;
  const gamesWonCount = progress.gamesWon[progressKey] ?? 0;

  // Quiz State
  const [qIdx, setQIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [fillInput, setFillInput] = useState('');
  const [checkedAnswer, setCheckedAnswer] = useState<{
    isCorrect: boolean;
    submitted: string;
  } | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const resetQuiz = () => {
    stop();
    setQIdx(0);
    setSelectedOption('');
    setFillInput('');
    setCheckedAnswer(null);
    setCorrectCount(0);
    setQuizFinished(false);
  };

  useEffect(() => {
    stop();
    setActiveTab(topic.subject === 'brain-gym' ? 'game' : 'lesson');
    setShowWorksheet(false);
    resetQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [age, topic.id]);

  useEffect(() => {
    return () => stop();
  }, [stop]);

  const handleTabChange = (nextTab: HubTab) => {
    stop();
    playFx('click');
    setActiveTab(nextTab);
  };

  const currentQuestion = variant.quiz[qIdx];

  const handleCheckQuestion = () => {
    if (!currentQuestion || checkedAnswer) return;
    const raw =
      currentQuestion.type === 'mcq' ? selectedOption : fillInput.trim();
    if (!raw) return;

    const accepted = currentQuestion.acceptedAnswers
      ? currentQuestion.acceptedAnswers.map((a) => a.toLowerCase())
      : [currentQuestion.correctAnswer.toLowerCase()];

    const isCorrect = accepted.includes(raw.toLowerCase());
    if (isCorrect) {
      playFx('success');
      setCorrectCount((c) => c + 1);
    } else {
      playFx('error');
    }
    setCheckedAnswer({ isCorrect, submitted: raw });
  };

  const handleNextQuestion = () => {
    stop();
    if (qIdx + 1 >= variant.quiz.length) {
      const ratio = correctCount / variant.quiz.length;
      const earnedStars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
      recordQuizResult(age, topic.id, earnedStars);
      setQuizFinished(true);
    } else {
      setQIdx((i) => i + 1);
      setSelectedOption('');
      setFillInput('');
      setCheckedAnswer(null);
    }
  };

  const earnedStarsThisRun = (() => {
    const ratio = correctCount / variant.quiz.length;
    return ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
  })();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8">
      <div className={showWorksheet ? 'no-print' : undefined}>
        {/* Breadcrumb + Header */}
        <button
          type="button"
          onClick={() => {
            stop();
            onBack();
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Age {age} {subjectMeta.name}
        </button>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span>{subjectMeta.name}</span>
              <span aria-hidden="true">·</span>
              <span>Age {age} Level</span>
              <span aria-hidden="true">·</span>
              <span>Topic {topic.order}</span>
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
              {topic.title}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              {variant.levelSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-700 tabular-nums">
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`h-5 w-5 ${
                    s <= bestStars
                      ? 'fill-amber-400 text-amber-500'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <span>Games Won: {gamesWonCount}</span>
            <button
              type="button"
              onClick={() => {
                stop();
                playFx('click');
                setShowWorksheet(true);
              }}
              className="no-projector-zoom inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              Print Worksheet
            </button>
          </div>
        </div>

        {/* 3-Tab Segmented Navigation */}
        <div
          role="tablist"
          aria-label="Learning module tabs"
          className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-slate-100 p-1.5"
        >
          {[
            { id: 'lesson' as HubTab, label: '1. Simple Lesson', Icon: BookOpen },
            { id: 'quiz' as HubTab, label: '2. Practice Quiz', Icon: HelpCircle },
            { id: 'game' as HubTab, label: '3. Mini-Game', Icon: Gamepad2 },
          ].map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabChange(id)}
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: SIMPLE LESSON */}
        {activeTab === 'lesson' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 sm:p-6">
              <p className="flex-1 min-w-[240px] text-base sm:text-lg font-semibold text-indigo-950">
                {variant.lessonIntro}
              </p>
              <ReadAloudButton
                speechId={`${progressKey}-intro`}
                text={`${topic.title}. ${variant.lessonIntro}`}
              />
            </div>

            {variant.cards.map((card, idx) => {
              const cardSpeechText = `${card.heading}. ${card.explanation}. Examples: ${card.examples
                .map((ex) => `${ex.label}, ${ex.detail}`)
                .join('. ')}`;

              return (
                <section
                  key={card.heading}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h2 className="text-xl font-bold text-slate-900">
                      0{idx + 1}. {card.heading}
                    </h2>
                    <ReadAloudButton
                      speechId={`${progressKey}-card-${idx}`}
                      text={cardSpeechText}
                    />
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-slate-700">
                    {card.explanation}
                  </p>

                  <LessonVisuals visualType={card.visualType} />

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {card.examples.map((ex) => (
                      <div
                        key={ex.label}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                          <span>{ex.label}</span>
                          {ex.highlight && (
                            <span className="font-mono text-indigo-700">{ex.highlight}</span>
                          )}
                        </div>
                        <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                          {ex.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}

            <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-emerald-950">Key Takeaways to Remember</h3>
                <ReadAloudButton
                  speechId={`${progressKey}-takeaways`}
                  text={`Key takeaways to remember. ${variant.keyTakeaways.join('. ')}`}
                />
              </div>
              <ul className="mt-3 space-y-2">
                {variant.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <div>
                <div className="text-base font-bold text-slate-900">
                  {isLessonDone ? 'Lesson Completed!' : 'Ready to test what you learned?'}
                </div>
                <div className="text-sm text-slate-600">
                  Mark this lesson complete and jump into the Practice Quiz!
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    stop();
                    markLessonComplete(age, topic.id);
                    setActiveTab('quiz');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isLessonDone ? 'Go to Practice Quiz' : 'Complete & Take Quiz'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stop();
                    markLessonComplete(age, topic.id);
                    setActiveTab('game');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Gamepad2 className="h-4 w-4" />
                  Play Mini-Game
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRACTICE QUIZ */}
        {activeTab === 'quiz' && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
            {!quizFinished && currentQuestion ? (
              <div>
                <div className="flex items-center justify-between gap-4 text-sm font-semibold text-slate-600 tabular-nums">
                  <span>
                    Question {qIdx + 1} of {variant.quiz.length}
                  </span>
                  <span>Score: {correctCount} correct</span>
                </div>

                <div className="mt-3 h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    style={{ width: `${((qIdx + 1) / variant.quiz.length) * 100}%` }}
                    className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
                  <h2 className="flex-1 min-w-[220px] text-xl sm:text-2xl font-bold text-slate-900">
                    {currentQuestion.prompt}
                  </h2>
                  <ReadAloudButton
                    speechId={`${progressKey}-q-${qIdx}`}
                    text={
                      currentQuestion.type === 'mcq' && currentQuestion.options
                        ? `Question ${qIdx + 1}. ${currentQuestion.prompt}. Options: ${currentQuestion.options.join(', ')}`
                        : `Question ${qIdx + 1}. ${currentQuestion.prompt}`
                    }
                    size="md"
                  />
                </div>

                {currentQuestion.hint && !checkedAnswer && (
                  <p className="mt-2 text-sm text-indigo-700 font-medium">
                    Hint: {currentQuestion.hint}
                  </p>
                )}

                {currentQuestion.type === 'mcq' && currentQuestion.options ? (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {currentQuestion.options.map((opt) => {
                      const isSelected = selectedOption === opt;
                      const isRightAnswer =
                        checkedAnswer &&
                        opt.toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
                      const isWrongChosen =
                        checkedAnswer && isSelected && !checkedAnswer.isCorrect;

                      let cardCls =
                        'border-slate-200 bg-white text-slate-800 hover:border-indigo-400';
                      if (checkedAnswer) {
                        if (isRightAnswer) {
                          cardCls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                        } else if (isWrongChosen) {
                          cardCls = 'border-rose-500 bg-rose-50 text-rose-950';
                        } else {
                          cardCls = 'border-slate-200 bg-slate-50 text-slate-500';
                        }
                      } else if (isSelected) {
                        cardCls = 'border-indigo-600 bg-indigo-50 text-indigo-950';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={Boolean(checkedAnswer)}
                          onClick={() => {
                            playFx('click');
                            setSelectedOption(opt);
                          }}
                          className={`rounded-xl border-2 px-4 py-3.5 text-left text-base font-bold transition-colors cursor-pointer disabled:cursor-default ${cardCls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-5">
                    <input
                      type="text"
                      value={fillInput}
                      disabled={Boolean(checkedAnswer)}
                      onChange={(e) => setFillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !checkedAnswer && fillInput.trim()) {
                          handleCheckQuestion();
                        }
                      }}
                      placeholder="Type your answer here..."
                      className="w-full max-w-sm rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-lg font-bold text-slate-900 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                )}

                {checkedAnswer && (
                  <div
                    className={`mt-5 rounded-xl border p-4 ${
                      checkedAnswer.isCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-rose-200 bg-rose-50 text-rose-950'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-bold">
                        {checkedAnswer.isCorrect ? (
                          <>
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                            <span>Awesome! That is correct!</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-5 w-5 text-rose-600" />
                            <span>
                              Not quite! The right answer is "{currentQuestion.correctAnswer}".
                            </span>
                          </>
                        )}
                      </div>
                      <ReadAloudButton
                        speechId={`${progressKey}-q-${qIdx}-feedback`}
                        text={
                          checkedAnswer.isCorrect
                            ? `Awesome! That is correct! ${currentQuestion.explanation}`
                            : `Not quite! The right answer is ${currentQuestion.correctAnswer}. ${currentQuestion.explanation}`
                        }
                      />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-end gap-3">
                  {!checkedAnswer ? (
                    <button
                      type="button"
                      disabled={
                        currentQuestion.type === 'mcq'
                          ? !selectedOption
                          : !fillInput.trim()
                      }
                      onClick={handleCheckQuestion}
                      className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      {qIdx + 1 >= variant.quiz.length ? 'Finish Quiz & See Stars' : 'Next Question'}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-8 text-center">
                <div className="flex justify-center gap-2">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`h-12 w-12 ${
                        s <= earnedStarsThisRun
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <h2 className="mt-4 text-3xl font-extrabold text-slate-900">
                  You Earned {earnedStarsThisRun} {earnedStarsThisRun === 1 ? 'Star' : 'Stars'}!
                </h2>
                <p className="mt-2 text-base text-slate-600 tabular-nums">
                  You answered {correctCount} out of {variant.quiz.length} questions right.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Try Quiz Again
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange('game')}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700 cursor-pointer"
                  >
                    <Gamepad2 className="h-4 w-4" />
                    Play {topic.gameTitle}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stop();
                      onOpenCertificate(topic.subject);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-bold text-amber-900 hover:bg-amber-100 cursor-pointer"
                  >
                    <Award className="h-4 w-4 text-amber-600" />
                    Print Certificate
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: INTERACTIVE MINI-GAME */}
        {activeTab === 'game' && (
          <div className="mt-6">
            <GameArena age={age} topicId={topic.id} />
          </div>
        )}
      </div>

      {showWorksheet && (
        <WorksheetModal
          age={age}
          topic={topic}
          onClose={() => setShowWorksheet(false)}
        />
      )}
    </div>
  );
};
