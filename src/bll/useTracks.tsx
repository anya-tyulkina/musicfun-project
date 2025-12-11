import {useEffect, useState} from "react";
import {apiTracks, type Tracks} from "../dal/api.ts";

export const useTracks = () => {
    const [tracks, setTracks] = useState<Tracks[] | null>(null)

    useEffect(() => {
        apiTracks.getTracks()
            .then(res => setTracks(res.data))
    }, [])

    return {tracks, setTracks}
}