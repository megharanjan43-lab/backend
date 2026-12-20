import {createContext} from "react";
import {useState} from "react";

export const SongContext = createContext();

export const SongProvider = ({ children }) => {
    const [song, setSong] = useState({
        'url': "https://ik.imagekit.io/x6emrg9c3/songs/1H2hLc7p4b-HL0BHnvIAAbhLBsZ1BiMp5_kCqNyFdnB.mp3",
        'posterUrl': "",
        'title': "1H2hLc7p4b-HL0BHnvIAAbhLBsZ1BiMp5.mp3",
        'mood': "happy"
    });
    const [loading, setLoading] = useState(false);
    const [playRequest, setPlayRequest] = useState(0);

    return(
        <SongContext.Provider value={{ song, setSong, loading, setLoading, playRequest, setPlayRequest }}>
            {children}
        </SongContext.Provider>
    )
}