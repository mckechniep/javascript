const video = document.getElementById('video');
const playBtn = document.getElementById('play');
const stopBtn = document.getElementById('stop');
const timeElapsed = document.getElementById('timestamp');
const progressBar = document.getElementById('progress');

// Select <i> icopn inside play button
const playIcon = playBtn.querySelector('i');


playBtn.addEventListener('click', () => {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

// update icon to pause whenever video plays
video.addEventListener('play', () => {
    // show pause icon when video plays
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
});

// update icon to play whenever video pauses/ends
video.addEventListener('pause', () => {
    // show play icon when video is paused
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
})

video.addEventListener('ended', () => {
    // show play icon when video ends
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
})

stopBtn.addEventListener('click', () => {
    video.pause();
    video.currentTime = 0;
})

video.addEventListener('timeupdate', () => {
    // get a percentage for the slider (because html has it 0 - 100)
    const percent = (video.currentTime / video.duration) * 100;
    progress.value = percent;
    
    timeElapsed.innerHTML = video.currentTime.toFixed(1);
    
})

progress.addEventListener('input', () => {
    // convert the percentage back to seconds
    const newTime = (progress.value / 100) * video.duration;
    video.currentTime = newTime;
})