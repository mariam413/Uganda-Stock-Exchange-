import React, { useState } from 'react';
import { useStockContext } from '../context/StockContext';
import { INITIAL_LESSONS } from '../data/mockAcademy';
import { AcademyLesson, QuizQuestion, LessonProgress } from '../types';
import { BookOpen, Award, CheckCircle2, XCircle, ArrowRight, HelpCircle, Trophy, Sparkles, ChevronRight, RotateCcw } from 'lucide-react';

export const AcademyView: React.FC = () => {
  const { lessonProgress, saveLessonScore } = useStockContext();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeLesson, setActiveLesson] = useState<AcademyLesson | null>(null);

  // Quiz State
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [userScore, setUserScore] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  const categories = [
    { id: 'ALL', label: 'All Lessons' },
    { id: 'BASICS', label: 'USE Basics' },
    { id: 'MOBILE_MONEY', label: 'Mobile Money' },
    { id: 'DIVIDENDS', label: 'Dividends & Tax' },
    { id: 'EQUITIES_VS_BONDS', label: 'Bonds vs Stocks' },
    { id: 'RISK_MANAGEMENT', label: 'Inflation & Risk' },
  ];

  const filteredLessons = INITIAL_LESSONS.filter(
    (l) => selectedCategory === 'ALL' || l.category === selectedCategory
  );

  const totalCompleted = (Object.values(lessonProgress) as LessonProgress[]).filter((p) => p.completed).length;

  const handleStartQuiz = (lesson: AcademyLesson) => {
    setActiveLesson(lesson);
    setQuizMode(true);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setUserScore(0);
    setQuizCompleted(false);
  };

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !activeLesson) return;

    const currentQ = activeLesson.quiz[currentQuestionIndex];
    const isCorrect = selectedOption === currentQ.correctOptionIndex;

    if (isCorrect) {
      setUserScore((prev) => prev + 1);
    }
    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (!activeLesson) return;

    if (currentQuestionIndex + 1 < activeLesson.quiz.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      // Quiz finished
      const totalQ = activeLesson.quiz.length;
      const finalPercentage = Math.round(((userScore + (selectedOption === activeLesson.quiz[currentQuestionIndex].correctOptionIndex ? 1 : 0)) / totalQ) * 100);
      saveLessonScore(activeLesson.id, finalPercentage);
      setQuizCompleted(true);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-5 shadow-lg border border-blue-800/80">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-600 rounded-2xl">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-black text-white tracking-tight">Financial Literacy Academy</h2>
            </div>
            <p className="text-xs text-blue-200 mt-1 max-w-lg">
              Master the Uganda Securities Exchange (USE), mobile money investing, dividend yields, withholding tax, and risk management with bite-sized lessons.
            </p>
          </div>

          {/* Progress Card Badge */}
          <div className="bg-slate-800/90 border border-slate-700/90 rounded-2xl px-4 py-3 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Academy Progress</p>
              <p className="text-sm font-black text-white">
                {totalCompleted} / {INITIAL_LESSONS.length} Lessons Passed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              setActiveLesson(null);
              setQuizMode(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Main Active Lesson / Quiz View */}
      {activeLesson ? (
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <button
              onClick={() => {
                setActiveLesson(null);
                setQuizMode(false);
              }}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              ← Back to All Lessons
            </button>
            <span className="text-xs font-semibold text-slate-500">{activeLesson.durationMinutes} min read</span>
          </div>

          {/* Lesson Content Mode */}
          {!quizMode ? (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-blue-100 text-blue-800 rounded-md">
                  {activeLesson.level} Level
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-2">{activeLesson.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{activeLesson.subtitle}</p>
              </div>

              {/* Lesson Sections */}
              <div className="space-y-4">
                {activeLesson.sections.map((sec, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                    <h4 className="font-bold text-sm text-slate-900 mb-1">{sec.heading}</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">{sec.body}</p>
                    {sec.highlightTip && (
                      <div className="mt-2.5 p-2.5 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2 text-xs text-amber-900 font-medium">
                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{sec.highlightTip}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Take Quiz Button */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => handleStartQuiz(activeLesson)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 shadow-sm"
                >
                  <Award className="w-4 h-4" />
                  <span>Start Knowledge Check Quiz</span>
                </button>
              </div>
            </div>
          ) : quizCompleted ? (
            /* Quiz Completed View */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <Trophy className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900">Quiz Completed!</h3>
                <p className="text-xs text-slate-500 mt-1">
                  You scored <span className="font-extrabold text-blue-600 text-sm">{userScore}</span> out of{' '}
                  <span className="font-extrabold text-slate-800 text-sm">{activeLesson.quiz.length}</span> correct.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 max-w-sm mx-auto text-left text-xs space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <span>Badge Status:</span>
                  <span className="text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Passed
                  </span>
                </div>
                <p className="text-slate-600">
                  Great job! You have demonstrated key understanding of {activeLesson.title}.
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => handleStartQuiz(activeLesson)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                </button>
                <button
                  onClick={() => {
                    setActiveLesson(null);
                    setQuizMode(false);
                  }}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  Continue to Next Lesson
                </button>
              </div>
            </div>
          ) : (
            /* Active Interactive Quiz Question */
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold pb-2 border-b border-slate-100">
                <span>
                  Question {currentQuestionIndex + 1} of {activeLesson.quiz.length}
                </span>
                <span className="text-blue-600">{activeLesson.title}</span>
              </div>

              {/* Question Text */}
              <h4 className="font-bold text-sm text-slate-900">
                {activeLesson.quiz[currentQuestionIndex].question}
              </h4>

              {/* Options */}
              <div className="space-y-2">
                {activeLesson.quiz[currentQuestionIndex].options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === activeLesson.quiz[currentQuestionIndex].correctOptionIndex;

                  let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                  if (isSelected) {
                    btnStyle = 'bg-blue-50 border-blue-500 text-blue-900 font-bold';
                  }
                  if (isAnswerSubmitted) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                    } else if (isSelected) {
                      btnStyle = 'bg-rose-50 border-rose-400 text-rose-900 font-bold';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswerSubmitted}
                      className={`w-full text-left p-3.5 rounded-2xl border text-xs transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{option}</span>
                      {isAnswerSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {isAnswerSubmitted && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Answer Explanation Banner */}
              {isAnswerSubmitted && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-2xl text-xs text-blue-900">
                  <p className="font-bold mb-0.5">Explanation:</p>
                  <p className="text-slate-700">{activeLesson.quiz[currentQuestionIndex].explanation}</p>
                </div>
              )}

              {/* Controls */}
              <div className="pt-2 flex justify-end">
                {!isAnswerSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all disabled:opacity-50 cursor-pointer"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>{currentQuestionIndex + 1 === activeLesson.quiz.length ? 'See Results' : 'Next Question'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Lessons Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredLessons.map((lesson) => {
            const progress = lessonProgress[lesson.id];
            const isCompleted = progress?.completed;

            return (
              <div
                key={lesson.id}
                onClick={() => setActiveLesson(lesson)}
                className="bg-white hover:bg-slate-50 rounded-2xl p-4 border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                      {lesson.level}
                    </span>
                    {isCompleted ? (
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Passed ({progress.score}%)
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-semibold">{lesson.durationMinutes} min</span>
                    )}
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm mt-2 group-hover:text-blue-600 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{lesson.subtitle}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Read Lesson</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
