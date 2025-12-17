import './style.css'

const playlist = [
  {
    title: "Lofi Beats",
    artist: "Chill Vibes",
    duration: 180
  },
  {
    title: "Summer Breeze",
    artist: "Relaxing Sounds",
    duration: 210
  },
  {
    title: "Night Dreams",
    artist: "Ambient Mix",
    duration: 195
  }
];

class MusicPlayer {
  constructor() {
    this.currentTrack = 0;
    this.isPlaying = false;
    this.currentTime = 0;
    this.duration = playlist[0].duration;
    this.volume = 0.7;
    this.animationFrame = null;

    this.initElements();
    this.initEventListeners();
    this.updateTrackInfo();
  }

  initElements() {
    this.playBtn = document.getElementById('playBtn');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    this.playIcon = this.playBtn.querySelector('.play-icon');
    this.pauseIcon = this.playBtn.querySelector('.pause-icon');
    this.progressBar = document.querySelector('.progress-bar');
    this.progressFill = document.querySelector('.progress-fill');
    this.currentTimeEl = document.querySelector('.current-time');
    this.totalTimeEl = document.querySelector('.total-time');
    this.songTitle = document.querySelector('.song-title');
    this.artist = document.querySelector('.artist');
    this.volumeSlider = document.getElementById('volumeSlider');
    this.albumArt = document.querySelector('.album-art');
  }

  initEventListeners() {
    this.playBtn.addEventListener('click', () => this.togglePlay());
    this.prevBtn.addEventListener('click', () => this.previousTrack());
    this.nextBtn.addEventListener('click', () => this.nextTrack());
    this.progressBar.addEventListener('click', (e) => this.seek(e));
    this.volumeSlider.addEventListener('input', (e) => this.changeVolume(e));
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;

    if (this.isPlaying) {
      this.play();
    } else {
      this.pause();
    }
  }

  play() {
    this.playIcon.classList.add('hidden');
    this.pauseIcon.classList.remove('hidden');
    this.albumArt.classList.add('playing');
    this.animate();
  }

  pause() {
    this.playIcon.classList.remove('hidden');
    this.pauseIcon.classList.add('hidden');
    this.albumArt.classList.remove('playing');
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }

  animate() {
    if (this.isPlaying) {
      this.currentTime += 0.1;

      if (this.currentTime >= this.duration) {
        this.nextTrack();
        return;
      }

      this.updateProgress();
      this.animationFrame = requestAnimationFrame(() => this.animate());
    }
  }

  updateProgress() {
    const progress = (this.currentTime / this.duration) * 100;
    this.progressFill.style.width = `${progress}%`;
    this.currentTimeEl.textContent = this.formatTime(this.currentTime);
  }

  seek(e) {
    const rect = this.progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    this.currentTime = percent * this.duration;
    this.updateProgress();
  }

  nextTrack() {
    this.currentTrack = (this.currentTrack + 1) % playlist.length;
    this.loadTrack();
  }

  previousTrack() {
    this.currentTrack = (this.currentTrack - 1 + playlist.length) % playlist.length;
    this.loadTrack();
  }

  loadTrack() {
    this.currentTime = 0;
    this.duration = playlist[this.currentTrack].duration;
    this.updateTrackInfo();
    this.updateProgress();

    if (this.isPlaying) {
      this.play();
    }
  }

  updateTrackInfo() {
    const track = playlist[this.currentTrack];
    this.songTitle.textContent = track.title;
    this.artist.textContent = track.artist;
    this.totalTimeEl.textContent = this.formatTime(this.duration);
    this.currentTimeEl.textContent = this.formatTime(0);
  }

  changeVolume(e) {
    this.volume = e.target.value / 100;
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}

new MusicPlayer();
