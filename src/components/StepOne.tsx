import iconRock from "../assets/images/icon-rock.svg";
import iconScissors from "../assets/images/icon-scissors.svg";
import iconPaper from "../assets/images/icon-paper.svg";

type picked = "rock" | "paper" | "scissors";

type verdict = "win" | "tie" | "lose";

type StepOneProps = {
    currentStep: number,
    setCurrentStep: React.Dispatch<React.SetStateAction<number>>
    setUserPicked: React.Dispatch<React.SetStateAction<picked>>,
    userPicked: picked,
    housePicked: picked,
    setHousePicked: React.Dispatch<React.SetStateAction<picked>>, 
    result: verdict,
    setResult: React.Dispatch<React.SetStateAction<verdict>>,
    score: number,
    setScore: React.Dispatch<React.SetStateAction<number>>
}


export default function StepOne({currentStep, setCurrentStep,  setUserPicked, userPicked, housePicked, setHousePicked, result, setResult, score, setScore}: StepOneProps) {

    function handleClick(value: picked) {
        setUserPicked(value);
        setCurrentStep(currentStep + 1);

        let random = Math.floor(Math.random() * 3);

    if(random === 1) {
        setHousePicked("rock")
    }else if(random === 2) {
        setHousePicked("paper");
    }else {
        setHousePicked("scissors")
    }

    if(userPicked === "rock" && housePicked === "paper") {
        setResult("lose");
    } else if(userPicked === "rock" && housePicked === "scissors") {
        setResult("win");
        setScore(score+1);
    } else if(userPicked === "rock" && housePicked === "rock") {
        setResult("tie");
    } else if(userPicked === "paper" && housePicked === "paper") {
        setResult("tie");
    } else if(userPicked === "paper" && housePicked === "scissors") {
        setResult("lose");
    } else if(userPicked === "paper" && housePicked === "rock") {
        setResult("win");
        setScore(score+1);
    } else if(userPicked === "scissors" && housePicked === "paper") {
        setResult("win");
        setScore(score+1);
    } else if(userPicked === "scissors" && housePicked === "scissors") {
        setResult("tie");
    } else if(userPicked === "scissors" && housePicked === "rock") {
        setResult("lose");
    }
    }

    return (
        <div className="mt-30 flex flex-col gap-15">
        <div className="flex gap-25 justify-center items-center">
            <button onClick={() => handleClick("paper")} value="paper">
                <img className="bg-white p-5 w-20 h-20 rounded-full ring-12 ring-blue-500 z-10 relative" src={iconPaper} alt="paper" />
            </button>
            <span className="absolute left-35 top-70 h-30 w-4 -rotate-30 bg-navy-900 z-0"></span>
            <span className="absolute h-4 w-25 bg-navy-900 z-0"></span>
            <button onClick={() => handleClick("scissors")}>
                <img className="bg-white p-5 w-20 h-20 rounded-full ring-12 ring-gold-500 z-10 relative" src={iconScissors} alt="scissors" />
            </button>
            <span className="absolute right-35 top-70 h-30 w-4 rotate-30 bg-navy-900 z-0"></span>
        </div>
        
        <div className="flex justify-center">
            <button onClick={() => handleClick("rock")}>
                <img className="bg-white p-5 w-20 h-20 rounded-full ring-12 ring-red-600 z-10 relative" src={iconRock} alt="rock" />
            </button>
        </div>
    </div>
    )
}