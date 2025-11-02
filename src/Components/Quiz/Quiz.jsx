import React, { useState } from 'react';
import './Quiz.css';
import { data } from '../../assets/data';

export const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[0]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0); 
  const [showResult, setShowResult] = useState(false); 
  const checkAns = (e, ans) => {
    if (isAnswered) return;

    setIsAnswered(true);

    const correctIndex = question.ans - 1;
    const clickedLi = e.target;

    if (ans === question.ans) {
      clickedLi.classList.add('correct');
      setScore(prev => prev + 1); 
    } else {
      clickedLi.classList.add('wrong');
      document.querySelectorAll('.container ul li')[correctIndex].classList.add('correct');
    }
  };

  const nextQuestion = () => {
    if (index < data.length - 1) {
      const newIndex = index + 1;
      setIndex(newIndex);
      setQuestion(data[newIndex]);
      setIsAnswered(false);

      document.querySelectorAll('.container ul li').forEach(li => {
        li.classList.remove('correct', 'wrong');
      });
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setIsAnswered(false);
    setShowResult(false);
    document.querySelectorAll('.container ul li').forEach(li => {
      li.classList.remove('correct', 'wrong');
    });
  };

  if (showResult) {
    return (
      <div className="container">
        <h1>Quiz Finished!</h1>
        <hr />
        <h2>النتيجة النهائية</h2>
        <div className="result">
          <p>لقد أجبت على <strong>{score}</strong> من <strong>{data.length}</strong> أسئلة بشكل صحيح</p>
        </div>
        <button onClick={resetQuiz}>إعادة المحاولة</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Quiz APP</h1>
      <hr />
      <h2>{index + 1}. {question.question}</h2>
      <ul>
        <li onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
        <li onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
        <li onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
        <li onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
      </ul>
      <button onClick={nextQuestion} disabled={!isAnswered}>
        {index === data.length - 1 ? 'Finish' : 'Next'}
      </button>
      <div className="index">{index + 1} of {data.length} questions</div>
    </div>
  );
};
