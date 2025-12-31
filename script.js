let previwew = document.querySelector('#prev');
let play_pause = document.querySelector('#play-pause');
let next = document.querySelector('#next');
let audioElement = new Audio('assest/song/dil ruba.mp3');
let progressBar = document.querySelector('#bar');
let track = document.querySelector('#track');
const artistName = document.getElementById('artist-name');
const trackName = document.getElementById('track-name');
const volumeSlider = document.getElementById('volumeSlider');
const currentTimeElem = document.getElementById('currentTime');
const durationElem = document.getElementById('duration');
const musicList = document.getElementById('tracks');
const songElements = musicList.getElementsByClassName('song');
const clicktoPlay = document.querySelectorAll('.song');

// set initial volume

audioElement.volume = 0.5;

let songs = [
    {songName: "dil ruba", artist: "Kamal Khan", filePath: "assest/song/dil ruba.mp3"},
    {songName: "mera mann", artist: "Arjit Singh", filePath: "assest/song/Mera Mann-320kbps.mp3"},
    {songName: "pasoori", artist: "Ali Sethi & Shae Gill", filePath: "assest/song/Pasoori_320(PagaiWorld.com).mp3"},
    {songName: "tera ban jaunga", artist: "Akhil Sachdeva & Tulsi Kumar", filePath: "assest/song/Tera Ban Jaunga From Kabir Singh-320kbps.mp3"},
]


let songIndex = 0;

trackName.innerText = songs[songIndex].songName;
artistName.innerText = songs[songIndex].artist;

// play pause function

play_pause.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();    
    }else{
        audioElement.pause();
    }
    
})

// update play pause icon
audioElement.addEventListener('play', ()=>{
    play_pause.classList.remove('fa-play');
    play_pause.classList.add('fa-pause');
})
audioElement.addEventListener('pause', ()=>{
    play_pause.classList.remove('fa-pause');
    play_pause.classList.add('fa-play');
})

// update duration and current time
audioElement.addEventListener('timeupdate', ()=>{
    let currentMinutes = Math.floor(audioElement.currentTime / 60);
    let currentSeconds = Math.floor(audioElement.currentTime % 60);
    let durationMinutes = Math.floor(audioElement.duration / 60);
    let durationSeconds = Math.floor(audioElement.duration % 60);       
    if(currentSeconds < 10) { currentSeconds = '0' + currentSeconds; }
    if(durationSeconds < 10) { durationSeconds = '0' + durationSeconds; }   
    currentTimeElem.innerText = currentMinutes + ":" + currentSeconds;
    durationElem.innerText = durationMinutes + ":" + durationSeconds;
});


// volume control
volumeSlider.addEventListener('input', function() {
    
    audioElement.volume = volumeSlider.value;
    

});

// update progress bar
audioElement.addEventListener('timeupdate', ()=>{
    let progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    progressBar.value = progress;
})
// change song time
progressBar.addEventListener('change', ()=>{
    audioElement.currentTime = progressBar.value * audioElement.duration/100;
})

// next song
next.addEventListener('click', ()=>{
    if(songIndex >= songs.length - 1){
        songIndex = 0;
    }else{
        songIndex++;
    }
    loadSong(songIndex);
})

// previous song
previwew.addEventListener('click', ()=>{
    if(songIndex <= 0){
        songIndex = songs.length - 1;
    }else{
        songIndex--;
    }
    loadSong(songIndex);
})

// function to load song
function loadSong(index) {
    audioElement.src = songs[index].filePath;
    trackName.innerText = songs[index].songName;
    artistName.innerText = songs[index].artist;
    audioElement.play();
}

// auto play next song when current song ends
audioElement.addEventListener('ended', () => {
    if(songIndex >= songs.length - 1){
        songIndex = 0;
    }else{
        songIndex++;
    }
    loadSong(songIndex);
});

// play song on click from music list
clicktoPlay.forEach((songElement, index) => {
    songElement.addEventListener('click', () => {
        audioElement.src = songs[index].filePath;
        trackName.innerText = songs[index].songName;
        artistName.innerText = songs[index].artist;
        audioElement.play();
    });
});
