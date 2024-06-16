import { useEffect } from "react";
import { useState } from "react";

export default function Input({
    type = "text",
    name = "",
    label = "",
    subText = "",
    disabled = false,
    highlightLoop = [],
    highlightMatches = [],
    patternLength = 0,
    setParentValue = () => { },
}) {
    const [value, setValue] = useState("");
    const inputClasses = "bg-zinc-900 p-2 rounded-md w-full box-border font-mono";

    useEffect(() => {
        setParentValue(value);
    }, [value])

    let charPosition = -1;
    let charCounter = 0;

    return (
        <div className="mb-5">
            <label htmlFor={name} className="block font-bold mb-2">{label}</label>
            {
                !disabled ?
                    type === "text" ?
                        <input
                            id={name}
                            name={name}
                            type={type}
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            className={inputClasses}
                        ></input>
                        :
                        <textarea
                            id={name}
                            name={name}
                            type={type}
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            className={inputClasses}
                        ></textarea>
                    : <div className={inputClasses}>
                        {value.split("\n").map((line, i) => {
                            charPosition++;
                            return (
                                <div key={i}>
                                    {line.split("").map((char, j) => {
                                        let isMatch = charCounter > 0;
                                        if(charCounter === 0){
                                            isMatch = highlightMatches.includes(charPosition);

                                            if(isMatch){
                                                charCounter = patternLength - 1;
                                            }
                                        } else {
                                            charCounter--;
                                        }

                                        const isLoop = highlightLoop !== null && charPosition === highlightLoop;
                                        const matchStyles = isMatch ? "bg-emerald-600" : "";
                                        const loopStyles = isLoop ? "bg-zinc-500" : "";

                                        charPosition++;
                                        return <span key={j} className={`${matchStyles} ${loopStyles}`}>{char}</span>
                                    })}
                                </div>
                            )
                        })}
                    </div>
            }

            <span className="block font-light">{subText}</span>
        </div>
    )
}