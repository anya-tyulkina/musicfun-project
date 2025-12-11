import {useEffect, useState} from "react";
import {Track} from "./Track.tsx";
import {getTracks, type Tracks} from "../../../dal/api.ts";

type Props = {
    onTrackSelect: (id: string | null) => void
    selectedTrackId: string | null
}

export const TracksList = ({onTrackSelect, selectedTrackId}: Props) => {
    const [tracks, setTracks] = useState<Tracks[] | null>(null)

    useEffect(() => {
        getTracks()
            .then(res => setTracks(res.data))
    }, [])

    const handleResetClick = () => {
        onTrackSelect?.(null)
    }

    const handleClick = (trackId: string | null) => {
        onTrackSelect?.(trackId)
    }

    return (
        <div>
            <button onClick={handleResetClick}>reset</button>

            {tracks === null && "Loading..."}
            {tracks?.length === 0 && !!tracks && <span>No tracks</span>}
            {tracks && tracks?.length > 0 &&
                <ul>
                    {
                        tracks?.map((track) => {
                                return <Track key={track.id}
                                              track={track}
                                              isSelect={selectedTrackId === track.id}
                                              onSelect={handleClick}
                                />
                            }
                        )}
                </ul>
            }
        </div>
    );
};

