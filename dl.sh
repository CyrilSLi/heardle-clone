#!/bin/bash
yt-dlp -f "bestaudio[acodec=opus]/bestaudio" -x --audio-format opus -o "$1" "https://www.youtube.com/watch?v=$2"
ffmpeg -i "$1.opus" -af "silenceremove=start_periods=1:start_duration=0.1:start_threshold=-50dB${3:+,rubberband=pitch=pow(2\\,$3/12):formant=preserved:pitchq=quality}" -b:a 192k -t 15 "public/songs/$1.mp3" && rm "$1.opus"