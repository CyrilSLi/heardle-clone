import React from "react"

export default function Result(props){

    var todaysSong = props.todaysSong
    const [btnSrc, setBtnSrc] = React.useState("play_btn.png")

    var seconds = props.songSeconds / 1000
    var second_word = seconds === 1 ? "second" : "seconds"
    var result_description = "Unlucky!"
    var result_comment = `You didn't get this Heardle. \n Better luck tomorrow!`

    var result_box_class = ["", "", "", "", "", ""]

    for (var i=0; i<props.isWrong.length; i++){
        if (props.isWrong[i]){
            result_box_class[i] = "wrong"
        }
    }

    for (var k=0; k<props.isSkipped.length; k++){
        if (props.isSkipped[k]){
            result_box_class[k] = "skipped"
        }
    }

    if (props.isSuccessfulGuess){
        result_description = "A virtuoso performance!"
        result_comment = `You got this Heardle within ${seconds} ${second_word}`
        result_box_class[props.numSkips] = "correct"
    }

    const [previewSong, setPreviewSong] = React.useState(null);

    function playPreview(){
        if (previewSong){
            if (previewSong.paused){
                previewSong.play()
                setBtnSrc("pause_btn.png")
            } else {
                previewSong.pause()
                setBtnSrc("play_btn.png")
            }
        } else {
            const song = new Audio(`${process.env.PUBLIC_URL}/songs/${encodeURIComponent(props.todaysSong.title_short)}.mp3`);
            setPreviewSong(song);

            song.play().then(function() {
                setBtnSrc("pause_btn.png")
                setTimeout(() => { 
                    song.pause(); 
                    song.currentTime = 0;
                    setBtnSrc("play_btn.png")
                }, 15000);
            })
        }
    }

    return (
        <div>
            <div className="result-screen">
                <div className="result-song">

                    <h2 className="result-song-title">{todaysSong.title_short}</h2>
                    <p className="result-text">{todaysSong.artist}</p>
                </div>

                <h2 className="result-desc">{result_description}</h2>

                <div className="result-boxes">
                    <span id="result-box-1" className={`result-box ${result_box_class[0]}`}></span>
                    <span id="result-box-2" className={`result-box ${result_box_class[1]}`}></span>
                    <span id="result-box-3" className={`result-box ${result_box_class[2]}`}></span>
                    <span id="result-box-4" className={`result-box ${result_box_class[3]}`}></span>
                    <span id="result-box-5" className={`result-box ${result_box_class[4]}`}></span>
                    <span id="result-box-6" className={`result-box ${result_box_class[5]}`}></span>
                </div>
                
                <p className="result-text result-comment">{result_comment}</p>

                <img 
                    className="game-play-btn game-buttons" 
                    src={require("../assets/" + btnSrc)} 
                    alt="play button" 
                    width="40" 
                    height="40" 
                    onClick={playPreview}
                />
                <div className="game-buttons">
                    <button className="reload-btn" onClick={() => window.location.reload()}>Play Again</button>
                </div>
            </div>
        </div>
    )
}