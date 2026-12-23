import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import Header from "./components/Header";
import Rules from "./components/Rules";

type picked = "rock" | "paper" | "scissors";

type verdict = "win" | "tie" | "lose";

import { useState } from "react";

function App() {
  let [currentStep, setCurrentStep] = useState<number>(1);

  const [rulesShow, setRulesShow] = useState<boolean>(false);

  const [userPicked, setUserPicked] = useState<picked>("rock");

  const [housePicked, setHousePicked] = useState<picked>("rock");

  let [result, setResult] = useState<verdict>("tie");

  let [score, setScore] = useState<number>(0);
  return (
    <div className="bg-primary min-h-screen w-full py-5">
      {rulesShow && <Rules setRulesShow={setRulesShow}/>}
      <Header score={score}/>
      {currentStep === 1 && <StepOne currentStep={currentStep} setCurrentStep={setCurrentStep}  setUserPicked={setUserPicked} userPicked={userPicked} housePicked={housePicked} setHousePicked={setHousePicked} result={result} setResult={setResult} score={score} setScore={setScore}/>}

      {currentStep === 2 && <StepTwo userPicked={userPicked} housePicked={housePicked} result={result} score={score}  currentStep={currentStep} setCurrentStep={setCurrentStep}/>}

      <div className="flex justify-center">
        <button 
        className="mt-20 font-bold text-white tracking-wider text-xl px-5 py-2 ring-2 ring-gray-400 w-fit rounded-lg mx-auto hover:bg-gray-400 active:scale-105"
        onClick={() => setRulesShow(true)}
        >
          RULES</button>
        </div>
    </div>
  )
}

export default App