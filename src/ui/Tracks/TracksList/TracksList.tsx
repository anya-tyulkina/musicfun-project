import {Track} from "./Track.tsx";
import {useTracks} from "../../../bll/useTracks.tsx";
import s from "../Tracks.module.css"

type Props = {
    onTrackSelect: (id: string | null) => void
    selectedTrackId: string | null
}

export const TracksList = ({onTrackSelect, selectedTrackId}: Props) => {
    const {tracks} = useTracks()

    const handleResetClick = () => {
        onTrackSelect?.(null)
    }

    const handleClick = (trackId: string | null) => {
        onTrackSelect?.(trackId)
    }

    return (
        <div>
            <button onClick={handleResetClick}>reset</button>

            {tracks?.length === 0 && !!tracks && <span>No tracks</span>}
            {tracks === null && "Loading..."}
            {tracks && tracks?.length > 0 &&
                <ul className={s.tracksList}>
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

