import iconRock from "../assets/images/icon-rock.svg";
import iconScissors from "../assets/images/icon-scissors.svg";
import iconPaper from "../assets/images/icon-paper.svg";
import React, { useState } from "react";

type picked = "rock" | "paper" | "scissors";

type verdict = "win" | "tie" | "lose";

type StepTwoProps = {
    userPicked: picked,
    housePicked: picked,
    result:verdict,
    score: number,
    currentStep: number,
    setCurrentStep: React.Dispatch<React.SetStateAction<number>>
}

export default function StepTwo({userPicked, housePicked, result, score, currentStep,setCurrentStep}: StepTwoProps) {


    

    return (
        <>
        <div className="flex justify-center items-center my-35 gap-15">
            <div className="flex flex-col gap-8">
                <img className={`bg-white p-5 w-20 h-20 rounded-full ring-12 ${userPicked === "rock" ? "ring-red-600" : userPicked === "paper" ? "ring-blue-500" : "ring-gold-500"} z-10 relative mx-auto`} src={userPicked === "rock" ? iconRock : userPicked === "paper" ? iconPaper : iconScissors} alt="" />
                <p className="text-white font-bold tracking-wider text-xl">YOU PICKED</p>
            </div>

            <div className="flex flex-col gap-8">
                <img className={`bg-white p-5 w-20 h-20 rounded-full ring-12 ${housePicked === "rock" ? "ring-red-600" : housePicked === "paper" ? "ring-blue-500" : "ring-gold-500"} z-10 relative mx-auto`} src={housePicked === "rock" ? iconRock : housePicked === "paper" ? iconPaper : iconScissors} alt="" />
                <p className="text-white font-bold tracking-wider text-xl">THE HOUSE PICKED</p>
            </div>
        </div>
        <div className="flex flex-col gap-5">
            <p className="text-6xl font-bold text-white text-center">{result === "win" ? "YOU WIN" : result === "tie" ? "YOU TIE" : "YOU LOSE"}</p>
            <button onClick={() => setCurrentStep(currentStep - 1)} className="bg-white w-fit mx-auto px-18 py-3 rounded-lg text-navy-900 font-regular text-lg tracking-widest">PLAY AGAIN</button>
        </div>
        </>
    )
}