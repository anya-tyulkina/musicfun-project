import {useEffect, useState} from "react";
import {getTrack, type Tracks} from "../../../dal/api.ts";

type Props = {
    trackId: string | null
}

export const TracksDetails = ({trackId}: Props) => {
    const [selectedTrack, setSelectedTrack] = useState<Tracks | null>(null)


    useEffect(() => {

        if (!trackId) {
            setSelectedTrack(null)
            return;
        }

        getTrack(trackId)
            .then(res => setSelectedTrack(res.data))
    }, [trackId]);

    return (
        <div style={{
            backgroundColor: "rgba(137,179,234,0.28)",
            margin: "o auto",
            padding: "10px",
            width: "300px",
            height: "300px"
        }}>
            <h2>Details</h2>

            {!selectedTrack && !trackId && "Track is not selected"}
            {!selectedTrack && trackId && "Loading..."}
            {selectedTrack && trackId && selectedTrack.id !== trackId && "Loading..."}
            {selectedTrack && trackId === selectedTrack.id &&
                <div>
                    <h3>
                        {selectedTrack.attributes.title}
                    </h3>
                    <p>{selectedTrack.attributes.lyrics}</p>
                    <time
                        dateTime={selectedTrack.attributes.addedAt}>Date: {new Date(selectedTrack.attributes.addedAt).toLocaleDateString()}</time>

                </div>
            }
        </div>
    );
};

