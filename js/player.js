// Audio Player functionality for Radio Station

class AudioPlayer {
    constructor() {
        this.audio = null;
        this.isPlaying = false;
        this.currentVolume = 0.5;
        this.streamUrl = '';
        this.stationName = 'Radio Station';
        this.currentShow = 'Live Music';
        
        this.init();
    }

    init() {
        this.setupAudioElement();
        this.setupEventListeners();
        this.loadStreamInfo();
    }

    setupAudioElement() {
        this.audio = document.getElementById('audioPlayer');
        if (!this.audio) {
            this.audio = document.createElement('audio');
            this.audio.id = 'audioPlayer';
            this.audio.preload = 'none';
            document.body.appendChild(this.audio);
        }
        
        this.audio.volume = this.currentVolume;
    }

    setupEventListeners() {
        // Audio events
        this.audio.addEventListener('play', () => this.onPlay());
        this.audio.addEventListener('pause', () => this.onPause());
        this.audio.addEventListener('ended', () => this.onEnded());
        this.audio.addEventListener('error', (e) => this.onError(e));
        this.audio.addEventListener('loadstart', () => this.onLoadStart());
        this.audio.addEventListener('canplay', () => this.onCanPlay());
        this.audio.addEventListener('waiting', () => this.onWaiting());

        // Volume control
        const volumeSlider = document.getElementById('volumeSlider');
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value / 100));
        }

        // Play button
        const playButton = document.getElementById('playButton');
        if (playButton) {
            playButton.addEventListener('click', () => this.togglePlay());
        }
    }

    loadStreamInfo() {
        fetch('/stream-info')
            .then(response => response.json())
            .then(data => {
                this.streamUrl = data.stream_url;
                this.stationName = data.station_name;
                this.currentShow = data.current_show;
                
                if (this.streamUrl) {
                    this.audio.src = this.streamUrl;
                }
                
                this.updateDisplay();
            })
            .catch(error => {
                console.error('Error loading stream info:', error);
                this.showError('Unable to load stream information');
            });
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (!this.streamUrl) {
            this.showError('No stream URL available');
            return;
        }

        this.audio.play().catch(error => {
            console.error('Playback error:', error);
            this.showError('Unable to start playback. Please try again.');
        });
    }

    pause() {
        this.audio.pause();
    }

    setVolume(volume) {
        this.currentVolume = Math.max(0, Math.min(1, volume));
        this.audio.volume = this.currentVolume;
        
        // Update volume slider if it exists
        const volumeSlider = document.getElementById('volumeSlider');
        if (volumeSlider) {
            volumeSlider.value = this.currentVolume * 100;
        }
    }

    onPlay() {
        this.isPlaying = true;
        this.updatePlayButton();
        this.updateStatus('Live', 'green');
        this.updateTrackInfo();
    }

    onPause() {
        this.isPlaying = false;
        this.updatePlayButton();
        this.updateStatus('Paused', 'gray');
    }

    onEnded() {
        this.isPlaying = false;
        this.updatePlayButton();
        this.updateStatus('Ended', 'red');
    }

    onError(event) {
        console.error('Audio error:', event);
        this.isPlaying = false;
        this.updatePlayButton();
        this.updateStatus('Error', 'red');
        this.showError('Stream error. Please try again later.');
    }

    onLoadStart() {
        this.updateStatus('Loading...', 'yellow');
    }

    onCanPlay() {
        this.updateStatus('Ready', 'green');
    }

    onWaiting() {
        this.updateStatus('Buffering...', 'yellow');
    }

    updatePlayButton() {
        const playButton = document.getElementById('playButton');
        const playIcon = document.getElementById('playIcon');
        const pauseIcon = document.getElementById('pauseIcon');
        
        if (!playButton) return;

        if (this.isPlaying) {
            if (playIcon) playIcon.classList.add('hidden');
            if (pauseIcon) pauseIcon.classList.remove('hidden');
        } else {
            if (playIcon) playIcon.classList.remove('hidden');
            if (pauseIcon) pauseIcon.classList.add('hidden');
        }
    }

    updateStatus(text, color) {
        const statusText = document.getElementById('statusText');
        const statusIndicator = document.getElementById('statusIndicator');
        
        if (statusText) {
            statusText.textContent = text;
        }
        
        if (statusIndicator) {
            statusIndicator.className = `w-3 h-3 bg-${color}-500 rounded-full`;
            if (color === 'green') {
                statusIndicator.classList.add('animate-pulse');
            } else {
                statusIndicator.classList.remove('animate-pulse');
            }
        }
    }

    updateTrackInfo() {
        const trackTitle = document.getElementById('trackTitle');
        const trackArtist = document.getElementById('trackArtist');
        
        if (trackTitle) {
            trackTitle.textContent = this.currentShow;
        }
        
        if (trackArtist) {
            trackArtist.textContent = this.stationName;
        }
    }

    updateDisplay() {
        this.updateTrackInfo();
        this.updatePlayButton();
    }

    showError(message) {
        // Show error notification
        if (window.RadioStation && window.RadioStation.showNotification) {
            window.RadioStation.showNotification(message, 'error');
        } else {
            console.error(message);
        }
    }

    // Public methods for external use
    getCurrentTime() {
        return this.audio ? this.audio.currentTime : 0;
    }

    getDuration() {
        return this.audio ? this.audio.duration : 0;
    }

    getVolume() {
        return this.currentVolume;
    }

    isCurrentlyPlaying() {
        return this.isPlaying;
    }

    getStreamInfo() {
        return {
            streamUrl: this.streamUrl,
            stationName: this.stationName,
            currentShow: this.currentShow,
            isPlaying: this.isPlaying,
            volume: this.currentVolume
        };
    }
}

// Initialize player when DOM is loaded
let audioPlayer;

document.addEventListener('DOMContentLoaded', () => {
    audioPlayer = new AudioPlayer();
});

// Make player available globally
window.AudioPlayer = AudioPlayer;
window.audioPlayer = audioPlayer;

// Global functions for player control
window.togglePlay = () => {
    if (audioPlayer) {
        audioPlayer.togglePlay();
    }
};

window.setVolume = (volume) => {
    if (audioPlayer) {
        audioPlayer.setVolume(volume);
    }
};

// Auto-play when page loads (if user has interacted)
document.addEventListener('click', () => {
    if (audioPlayer && !audioPlayer.isCurrentlyPlaying()) {
        // Try to auto-play after user interaction
        setTimeout(() => {
            audioPlayer.play();
        }, 1000);
    }
}, { once: true }); 