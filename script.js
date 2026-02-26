console.log("Welcome to spotify")

// Initialize the variables 
let songIndex = 0;
let audioElement = new Audio('songs/Nanchaku.mp3')
let masterPlay = document.getElementById('masterPlay');
let myProgressbar = document.getElementById('myProgressBar')
let gif = document.getElementById('gif')
let masterSongName = document.querySelector('.masterSongName');
let songs = [
    {songName: "Nanchaku", filePath: "songs/Nanchaku.mp3", coverPath: "covers/Nanchaku.jpg"},
    {songName: "Legion", filePath: "songs/1.mp3", coverPath: "covers/1.jpg"},
    {songName: "Trap", filePath: "songs/2.mp3", coverPath: "covers/2.jpg"},
    {songName: "They Mad", filePath: "songs/3.mp3", coverPath: "covers/3.jpg"},
    {songName: "Rich the kid", filePath: "songs/4.mp3", coverPath: "covers/4.jpg"},
    {songName: "Song Title", filePath: "songs/5.mp3", coverPath: "covers/5.jpg"},
    {songName: "The Safety Dance", filePath: "songs/6.mp3", coverPath: "covers/6.jpg"},
]

// audioElement.play()

// handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play'); 
        gif.style.opacity = 0;
    }
})


// Listen to events
audioElement.addEventListener('timeupdate', ()=>{
    // Update seekbar
    progress = ((audioElement.currentTime/audioElement.duration)* 100);
    myProgressbar.value = progress;
})


myProgressbar.addEventListener('change', ()=>{
    audioElement.currentTime = (myProgressbar.value * audioElement.duration)/100
})

const makeAllPlay = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause')
        element.classList.add('fa-play')
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e)=>{
        makeAllPlay()
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play')
        e.target.classList.add('fa-pause')
        audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
    })
})


document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex >= songs.length - 1){
    songIndex = 0;
    }
    else{
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
})


document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0;
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
})