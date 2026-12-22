import imageRules from "../assets/images/image-rules.svg";
import iconClose from "../assets/images/icon-close.svg";
import type React from "react";

type RulesProps = {
    setRulesShow: React.Dispatch<React.SetStateAction<boolean>>
}

export default function Rules({setRulesShow}: RulesProps) {
    return (
<div className="bg-white min-h-screen w-100 flex items-center justify-center flex-col relative z-10 gap-15">
    <h1 className="text-navy-900 font-bold text-2xl">RULES</h1>

    <img src={imageRules} alt="image rules" />

    <button onClick={() => setRulesShow(false)}><img className="absolute bottom-10" src={iconClose} alt="icon-close" /></button>
</div>
    )
}