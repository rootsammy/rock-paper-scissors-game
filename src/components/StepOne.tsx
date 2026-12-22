import iconRock from "../assets/images/icon-rock.svg";
import iconScissors from "../assets/images/icon-scissors.svg";
import iconPaper from "../assets/images/icon-paper.svg";


export default function StepOne() {
    return (
        <div className="mt-30 flex flex-col gap-15">
        <div className="flex gap-25 justify-center items-center">
            <img className="bg-white p-5 w-20 h-20 rounded-full ring-12 ring-blue-500 z-10 relative" src={iconPaper} alt="paper" />
            <span className="absolute left-35 top-70 h-30 w-4 -rotate-30 bg-navy-900 z-0"></span>
            <span className="absolute h-4 w-25 bg-navy-900 z-0"></span>
            <img className="bg-white p-5 w-20 h-20 rounded-full ring-12 ring-gold-500 z-10" src={iconScissors} alt="scissors" />
            <span className="absolute right-35 top-70 h-30 w-4 rotate-30 bg-navy-900 z-0"></span>
        </div>
        
        <div className="flex justify-center">
            <img className="bg-white p-5 w-20 h-20 rounded-full ring-12 ring-red-600 z-10" src={iconRock} alt="rock" />
        </div>
    </div>
    )
}