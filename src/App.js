import Game from "./components/Game"
import songList from "./assets/songs.json"

export default function App(){

    const params = new URLSearchParams(window.location.search);
    const todaysSong = params.has("song") ? songList[parseInt(params.get("song"))] : songList[Math.floor(Math.random() * songList.length)]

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