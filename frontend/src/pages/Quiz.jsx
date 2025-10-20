import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight } from 'lucide-react';
import { quizQuestions } from '../data/mockComponents';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleAnswerClick = (optionIndex) => {
    if (showResult) return;
    setSelectedAnswer(optionIndex);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === question.correctAnswer;
    const newAnsweredQuestions = [
      ...answeredQuestions,
      {
        question: question.question,
        selectedAnswer: question.options[selectedAnswer],
        correctAnswer: question.options[question.correctAnswer],
        isCorrect
      }
    ];

    setAnsweredQuestions(newAnsweredQuestions);
    if (isCorrect) {
      setScore(score + 1);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([]);
    setQuizCompleted(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage === 100) return { text: 'Sempurna! Kamu Master Hardware PC!', color: 'text-green-600' };
    if (percentage >= 80) return { text: 'Hebat! Pengetahuanmu sangat bagus!', color: 'text-blue-600' };
    if (percentage >= 60) return { text: 'Bagus! Terus belajar ya!', color: 'text-purple-600' };
    return { text: 'Jangan menyerah! Coba lagi!', color: 'text-orange-600' };
  };

  if (quizCompleted) {
    const scoreMessage = getScoreMessage();
    const percentage = (score / quizQuestions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="shadow-2xl">
            <CardHeader className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="flex justify-center mb-4"
              >
                <Trophy className="w-24 h-24 text-yellow-500" />
              </motion.div>
              <CardTitle className="text-4xl mb-4">Kuis Selesai!</CardTitle>
              <div className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {score} / {quizQuestions.length}
              </div>
              <p className={`text-2xl font-semibold ${scoreMessage.color}`}>{scoreMessage.text}</p>
              <Badge className="mt-4 text-lg px-6 py-2">{percentage.toFixed(0)}% Benar</Badge>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-800">Ringkasan Jawaban</h3>
                {answeredQuestions.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-2 ${
                      item.isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      {item.isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 mb-2">{item.question}</p>
                        <p className="text-sm text-gray-600">
                          Jawabanmu: <span className={item.isCorrect ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold'}>{item.selectedAnswer}</span>
                        </p>
                        {!item.isCorrect && (
                          <p className="text-sm text-gray-600">
                            Jawaban benar: <span className="text-green-700 font-semibold">{item.correctAnswer}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-center pt-6">
                <Button
                  onClick={handleRestart}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <RotateCcw className="mr-2 w-5 h-5" />
                  Coba Lagi
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-gray-800">
              Pertanyaan {currentQuestion + 1} dari {quizQuestions.length}
            </h1>
            <Badge className="text-lg px-4 py-2">Skor: {score}</Badge>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">{question.question}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  {question.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === question.correctAnswer;
                    const showCorrect = showResult && isCorrect;
                    const showIncorrect = showResult && isSelected && !isCorrect;

                    return (
                      <motion.button
                        key={index}
                        whileHover={{ scale: showResult ? 1 : 1.02 }}
                        whileTap={{ scale: showResult ? 1 : 0.98 }}
                        onClick={() => handleAnswerClick(index)}
                        className={`p-6 rounded-xl text-left font-medium text-lg transition-all border-2 ${
                          showCorrect
                            ? 'bg-green-100 border-green-500 text-green-800'
                            : showIncorrect
                            ? 'bg-red-100 border-red-500 text-red-800'
                            : isSelected
                            ? 'bg-purple-100 border-purple-500 text-purple-800'
                            : 'bg-white border-gray-200 hover:border-purple-300 hover:bg-purple-50 text-gray-800'
                        }`}
                        disabled={showResult}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>
                          {showCorrect && <CheckCircle2 className="w-6 h-6 text-green-600" />}
                          {showIncorrect && <XCircle className="w-6 h-6 text-red-600" />}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-6 rounded-xl ${
                      selectedAnswer === question.correctAnswer
                        ? 'bg-green-50 border-2 border-green-300'
                        : 'bg-blue-50 border-2 border-blue-300'
                    }`}
                  >
                    <p className="text-lg text-gray-800">
                      <strong>Penjelasan:</strong> {question.explanation}
                    </p>
                  </motion.div>
                )}

                <div className="flex justify-end pt-4 space-x-4">
                  {!showResult ? (
                    <Button
                      onClick={handleSubmit}
                      disabled={selectedAnswer === null}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Submit Jawaban
                    </Button>
                  ) : (
                    <Button
                      onClick={handleNext}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg"
                    >
                      {currentQuestion < quizQuestions.length - 1 ? 'Pertanyaan Selanjutnya' : 'Lihat Hasil'}
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Quiz;