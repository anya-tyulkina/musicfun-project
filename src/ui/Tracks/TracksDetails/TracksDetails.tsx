import {useTrack} from "../../../bll/useTrack.tsx";
import s from "./TrackDetails.module.css"

type Props = {
    trackId: string | null
}

export const TracksDetails = ({trackId}: Props) => {
    const {trackDetails} = useTrack(trackId)

    return (
        <div className={s.trackDetails}>
            <h2>Details</h2>

            {!trackDetails && !trackId && "Track is not selected"}
            {!trackDetails && trackId && "Loading..."}
            {trackDetails && trackId && trackDetails.id !== trackId && "Loading..."}
            {trackDetails && trackId === trackDetails.id &&
                <div>
                    <h3>
                        {trackDetails.attributes.title}
                    </h3>
                    <p>{trackDetails.attributes.lyrics}</p>
                    <time
                        dateTime={trackDetails.attributes.addedAt}>Date: {new Date(trackDetails.attributes.addedAt).toLocaleDateString()}</time>

                </div>
            }
        </div>
    );
};

