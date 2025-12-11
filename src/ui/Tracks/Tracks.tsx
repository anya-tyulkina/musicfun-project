import {TracksList} from "./TracksList/TracksList.tsx";
import {TracksDetails} from "./TracksDetails/TracksDetails.tsx";
import {useState} from "react";

export const Tracks = () => {
    const [trackId, setTrackId] = useState<string | null>(null)

    const onTrackSelect = (id: string | null) => {
        setTrackId(id)
    }

    return (
        <div style={{display: "flex", gap: "100px"}}>
            <TracksList onTrackSelect={onTrackSelect} selectedTrackId={trackId} />
            <TracksDetails trackId={trackId}/>
        </div>
    );
};

