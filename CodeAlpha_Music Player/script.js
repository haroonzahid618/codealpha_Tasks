const songs = [
    {
        title: "Island Beat",
        artist: "Arulo",
        audio: "songs/song1.mp3",
        image: "images/image.jpg"
    },

    {
        title: "Night Sky Hip Hop",
        artist: "Michael Ramir C.",
        audio: "songs/song2.mp3",
        image: "images/image.jpg"
    },

    {
        title: "One More Dance",
        artist: "Arulo",
        audio: "songs/song3.mp3",
        image: "images/image.jpg"
    }
];

// GET HTML ELEMENTS

const audio = document.getElementById("audio");

const albumImage = document.getElementById("albumImage");

const songTitle = document.getElementById("songTitle");

const artistName = document.getElementById("artistName");

const playBtn = document.getElementById("playBtn");

const previousBtn = document.getElementById("previousBtn");

const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const playlist = document.getElementById("playlist");



let currentSong = 0;


function loadSong(index) {

    const song = songs[index];

    songTitle.innerText = song.title;

    artistName.innerText = song.artist;

    audio.src = song.audio;

    albumImage.src = song.image;

    currentTime.innerText = "0:00";

    duration.innerText = "0:00";

    progressBar.value = 0;

}


// Load first song

loadSong(currentSong);

// PLAY SONG

function playSong() {

    audio.play();

    playBtn.innerHTML = "⏸";
}

// PAUSE SONG

function pauseSong() {

    audio.pause();

    playBtn.innerHTML = "▶";
}


// PLAY / PAUSE BUTTON

playBtn.addEventListener("click", function () {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});

// NEXT SONG


function nextSong() {

    currentSong++;

    if (currentSong >= songs.length) {

        currentSong = 0;

    }

    loadSong(currentSong);

    playSong();

}


nextBtn.addEventListener("click", function () {

    nextSong();

});


function previousSong() {

    currentSong--;

    if (currentSong < 0) {

        currentSong = songs.length - 1;

    }

    loadSong(currentSong);

    playSong();

}


previousBtn.addEventListener("click", function () {

    previousSong();

});


// SONG DURATION


audio.addEventListener("loadedmetadata", function () {

    progressBar.max = audio.duration;

    duration.innerText = formatTime(audio.duration);

});



// UPDATE PROGRESS


audio.addEventListener("timeupdate", function () {

    progressBar.value = audio.currentTime;

    currentTime.innerText = formatTime(audio.currentTime);

});


progressBar.addEventListener("input", function () {

    audio.currentTime = progressBar.value;

});



// VOLUME


volume.addEventListener("input", function () {

    audio.volume = volume.value;

});


// Set initial volume

audio.volume = volume.value;

// AUTOPLAY NEXT SONG


audio.addEventListener("ended", function () {

    nextSong();

});


// FORMAT TIME

function formatTime(time) {

    if (isNaN(time)) {

        return "0:00";

    }

    const minutes = Math.floor(time / 60);

    let seconds = Math.floor(time % 60);

    if (seconds < 10) {

        seconds = "0" + seconds;

    }

    return minutes + ":" + seconds;

}

// CREATE PLAYLIST


function createPlaylist() {

    playlist.innerHTML = "";

    songs.forEach(function (song, index) {

        const li = document.createElement("li");

        const songName = document.createElement("span");

        const artist = document.createElement("span");

        songName.innerText = song.title;

        artist.innerText = song.artist;

        li.appendChild(songName);

        li.appendChild(artist);


        // Click playlist song

        li.addEventListener("click", function () {

            currentSong = index;

            loadSong(currentSong);

            playSong();

        });


        playlist.appendChild(li);

    });

}


// Create playlist

createPlaylist();