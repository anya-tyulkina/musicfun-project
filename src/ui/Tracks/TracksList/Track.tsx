import type { Tracks } from "../../../dal/api"

type Props = {
    track: Tracks
    onSelect: (trackId: string | null) => void
    isSelect?: boolean
}

export const Track = ({track, onSelect, isSelect}: Props) => {
    const handleClick = () => onSelect?.(track.id)

    return (
        <li key={track.id}
            style={{border: isSelect ? "1px solid green" : "none"}}>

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

