
let progress_bar = document.getElementById("progress");
let media = document.getElementById("media");
let play_btn = document.getElementById("play");
const song_img = document.getElementById("song-img");
const lastest = document.getElementById("lastest");
const forward = document.getElementById("forward");
const volume_slider = document.getElementById("volume");

const songs = [
        {
            song_name : "cancion CHIDA",
            artist_name: "artista 1",
            song_url: "./media/song.mp3",
            caratula: "https://picsum.photos/200"
        },
        {
            song_name : "cancion CHIDA 2",
            artist_name: "artista 1",
            song_url: "./media/song_2.mp3",
            caratula: "https://picsum.photos/200"
        },
        {
            song_name : "cancion CHIDA 3",
            artist_name: "artista 3",
            song_url: "./media/song_3.mp3",
            caratula: "https://picsum.photos/200"
        },
    ];

const last = [];

function createPlaylist(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const playlist = createPlaylist([...Array(songs.length).keys()]);

let playingNow;

window.addEventListener('DOMContentLoaded', () => {
    playingNow = playlist.pop()
    loadSong(playingNow);
    displayPlaylist();
})

function displayPlaylist() {
    const playlistElement = document.getElementById('playlist');
    playlistElement.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${song.song_name} - ${song.artist_name}`;
        li.setAttribute('data-index', index);
        playlistElement.appendChild(li);
    });

    playlistElement.addEventListener('click', (e) => {
        if (e.target && e.target.matches('li')) {
            const songIndex = parseInt(e.target.getAttribute('data-index'));
            playingNow = songIndex;
            loadSong(songIndex);
            media.play();
            play_btn.classList.remove("play");
            play_btn.classList.add("pause");
            play_btn.innerText = "Pause";
        }
    });
}

function loadSong(i){
    const title = document.getElementById("title");
    const artist = document.getElementById("artist");

    const now = songs[i];

    media.src = now.song_url;
    title.innerText = now.song_name;
    artist.innerText = now.artist_name;
    song_img.src = now.caratula;
}

media.addEventListener('loadedmetadata', () => {
    progress_bar.max = 100;
    progress_bar.value = 0;
    if(play_btn.classList.contains("pause")){
        media.play();
    }
});

media.ontimeupdate = function updateProgressBar() {
    const progress_value = (this.currentTime / this.duration) * 100;
    progress_bar.value = progress_value;
}

lastest.addEventListener('click', function(){
    if(!last.length == 0){
        playlist.push(playingNow);
        playingNow = last.pop();
        loadSong(playingNow)
    }
});
forward.addEventListener('click', function(){
    if(!playlist.length == 0){
        last.push(playingNow);
        playingNow = playlist.pop();
        loadSong(playingNow)
    }
});

progress_bar.oninput = function() {
    media.currentTime = (this.value/100) * media.duration;
}

play_btn.addEventListener("click", playPause);

volume_slider.addEventListener('input', (e) => {
    media.volume = e.target.value;
});

function playPause(){
    if(play_btn.classList.contains("pause")){
        media.pause();
        play_btn.classList.remove("pause");
        play_btn.classList.add("play");
        play_btn.innerText = "Play"
    }else{
        media.play();
        play_btn.classList.remove("play");
        play_btn.classList.add("pause");
        play_btn.innerText = "Pause";
    }
}

