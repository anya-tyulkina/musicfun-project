import type { Tracks } from "../../../dal/api"
import s from "../Tracks.module.css"
import clsx from "clsx";

type Props = {
    track: Tracks
    onSelect: (trackId: string | null) => void
    isSelect?: boolean
}

export const Track = ({track, onSelect, isSelect}: Props) => {
    const handleClick = () => onSelect?.(track.id)

    const className = clsx({
        [s.track]: true,
        [s.selected]: isSelect
    })

    return (
        <li className={className} key={track.id}>
            <div onClick={handleClick}>
                {track.attributes.images.main.map((u, index) => {
                    return u.type === "medium" ?
                        <img src={u.url} key={index} alt="image"/> : null
                })}
                <h2>{track.attributes.title}</h2>
                <audio controls src={track.attributes.attachments[0].url}/>
            </div>
        </li>

    )
}

