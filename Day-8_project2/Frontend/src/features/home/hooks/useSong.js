import { useContext } from "react";
import { getSong } from "../services/song.api";
import { SongContext } from "../song.context";

export const useSong = () => {
    const context = useContext(SongContext);

    const { loading, setLoading, song, setSong, playRequest, setPlayRequest } = context;

    async function handleGetSong({ mood }) {
        setLoading(true);
        try {
            const data = await getSong({ mood });
            setSong(data.song);
            setPlayRequest((request) => request + 1);
            return data.song;
        } finally {
            setLoading(false);
        }
    }

    return { loading, song, playRequest, handleGetSong };
};