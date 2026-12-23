
type HeaderProps = {
    score: number
}

export default function Header({score}: HeaderProps) {
    return (
        <div className="flex justify-between ring-3 ring-gray-600 px-5 py-3 rounded-lg mx-5">
            <div className="-space-y-2 font-regular">
                <p className="text-white font-bold text-2xl">ROCK</p>
                <p className="text-white font-bold text-2xl">PAPER</p>
                <p className="text-white font-bold text-2xl">SCISSORS</p>
            </div>
            <div className="flex flex-col items-center text-white font-bold bg-white px-6 py-1 rounded-lg">
                <p className="text-[12px] text-blue-700 tracking-widest">SCORE</p>
                <p className="text-5xl text-navy-900">{score}</p>
            </div>
        </div>
    )
}