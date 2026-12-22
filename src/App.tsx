import StepOne from "./components/StepOne";
import Header from "./components/Header";
import Rules from "./components/Rules";

import { useState } from "react";

function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const [rulesShow, setRulesShow] = useState<boolean>(false);
  return (
    <div className="bg-primary min-h-screen w-full">
      {rulesShow && <Rules setRulesShow={setRulesShow}/>}
      <Header/>
      {currentStep === 1 && <StepOne/>}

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