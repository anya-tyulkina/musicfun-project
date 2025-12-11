import {useEffect, useState} from "react";
import {apiTracks, type Tracks} from "../dal/api.ts";

export function useTrack(trackId: string | null) {
    const [trackDetails, setTrackDetails] = useState<Tracks | null>(null)

    useEffect(() => {

        if (!trackId) {
            setTrackDetails(null)
            return;
        }

        apiTracks.getTrack(trackId)
            .then(res => setTrackDetails(res.data))
    }, [trackId]);

    return {
        trackDetails,
    }
}