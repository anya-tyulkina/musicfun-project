type Relationships = {
    artist: {
        data: []
    }
}

type User = {
    id: string
    name: string
}

type Main = {
    fileSize: number
    height: number
    type: string
    url: string
    width: number
}

type Images = {
    main: Array<Main>
}

type Attachments = {
    addedAt: string
    contentType: string
    fileSize: number
    id: string
    originalName: string
    updatedAt: string
    url: string
    version: number
}

type Attributes = {
    addedAt: string
    attachments: Array<Attachments>
    currentUserReaction: number
    images: Images
    isPublished: boolean
    likesCount: number
    publishedAt: string
    title: string
    user: User
    lyrics?: string
}

export type Tracks = {
    attributes: Attributes;
    id: string
    relationships?: Relationships
    type: string
}

type getTracks = {
    data: Array<Tracks>
}

type getTrack = {
    data: Tracks
}

export const apiTracks = {
    getTracks: () => {
        const promise: Promise<getTracks> = fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks", {
            headers: {
                "api-key": "f5b58425-f2c8-4124-8e5b-1e8118e31312"
            }
        }).then(res => res.json())

        return promise
    },

    getTrack: (trackId: string) => {
        const promise: Promise<getTrack>  = fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" + trackId, {
            headers: {
                "api-key": "f5b58425-f2c8-4124-8e5b-1e8118e31312"
            }
        }).then(res => res.json())

        return promise
    }

}

// export const getTracks = () => {
//     const promise: Promise<getTracks> = fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks", {
//         headers: {
//             "api-key": "f5b58425-f2c8-4124-8e5b-1e8118e31312"
//         }
//     }).then(res => res.json())
//
//     return promise
// }
//
//
//
// export const getTrack = (trackId: string) => {
//     const promise: Promise<getTrack>  = fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" + trackId, {
//             headers: {
//                 "api-key": "f5b58425-f2c8-4124-8e5b-1e8118e31312"
//             }
//         }).then(res => res.json())
//
//     return promise
// }