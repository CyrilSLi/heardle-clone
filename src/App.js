import React from "react"
import Game from "./components/Game"
import songList from "./assets/songs.json"

export default function App(){

    const params = new URLSearchParams(window.location.search);
    const [todaysSong] = React.useState(() => {
        if (params.has("song")) {
            return songList[parseInt(params.get("song"))];
        } else {
            const playedSongs = JSON.parse(localStorage.getItem("playedSongs") || "[]");
            if (playedSongs.length >= songList.length) {
                playedSongs.length = 0;
                localStorage.removeItem("playedSongs");
            }
            const unplayedSongs = songList.flatMap((_, index) => playedSongs.includes(index) ? [] : [index]);

            const unplayedSong = unplayedSongs[Math.floor(Math.random() * unplayedSongs.length)];
            localStorage.setItem("playedSongs", JSON.stringify([...playedSongs, unplayedSong]));
            return songList[unplayedSong];
        }
    });

    return (
        <div>
            <div className="header">
                <h2 className="header-title">Heardle RS27</h2>
            </div>
            <Game todaysSong={todaysSong} />
            <footer></footer>
        </div>
    )
}