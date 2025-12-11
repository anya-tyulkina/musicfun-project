import {useEffect, useState} from "react";
import {Title} from "./ui/Title/Title.tsx";
import {Tracks} from "./ui/Tracks/Tracks.tsx";


export function App() {


    return (
        <>
            <InputTitle/>
            <Title/>
            <Tracks/>
        </>
    )
}



function InputTitle() {
    const [text, setText] = useState("project")

    useEffect(() => {
        document.title = text
    }, [text]);

    return (
        <input onChange={(e) => setText(e.target.value)}/>
    )
}

