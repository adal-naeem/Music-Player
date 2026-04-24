const songs = [
    { title: "Song One", artist: "Artist A", category: "Rock", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { title: "Song Two", artist: "Artist B", category: "Pop", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { title: "Song Three", artist: "Artist C", category: "Rock", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

let currentIndex = 0;
const audio = document.getElementById('mainAudio');
const playBtn = document.getElementById('playPause');

function loadSong(index) {
    const song = songs[index];
    document.getElementById('title').innerText = song.title;
    document.getElementById('artist').innerText = song.artist;
    audio.src = song.src;
}

const playIcon = document.getElementById('playIcon');

function togglePlay() {
    if (audio.paused) {
        audio.play();
        playIcon.classList.remove('fa-play');
        playIcon.classList.add('fa-pause');
    } else {
        audio.pause();
        playIcon.classList.remove('fa-pause');
        playIcon.classList.add('fa-play');
    }
}

document.getElementById('next').onclick = () => {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
    audio.play();
};

document.getElementById('prev').onclick = () => {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
    audio.play();
};

playBtn.onclick = togglePlay;

document.getElementById('volumeSlider').oninput = (e) => {
    audio.volume = e.target.value;
};

// Playlist render logic
const playlistDiv = document.getElementById('playlist');
songs.forEach((song, index) => {
    const div = document.createElement('div');
    div.classList.add('song-item');
    div.innerText = `${song.title} - ${song.artist}`;
    div.onclick = () => {
        currentIndex = index;
        loadSong(index);
        audio.play();
        playBtn.innerText = "⏸";
    };
    playlistDiv.appendChild(div);
});

loadSong(currentIndex);