import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-task2',
  imports: [CommonModule],
  templateUrl: './task2.html',
  styleUrl: './task2.css',
})
export class Task2 {

audios = [
  { name: 'Song 1', url: 'assets/audio1.mp3' },
  { name: 'Song 2', url: 'assets/audio2.mp3' },
  { name: 'Song 3', url: 'assets/audio3.mp3' }
];

  currentIndex = 0;
  isPlaying = false;

  playPause(audioRef: HTMLAudioElement) {
    if (this.isPlaying) {
      audioRef.pause();
    } else {
      audioRef.play();
    }
    this.isPlaying = !this.isPlaying;
  }

  next(audioRef: HTMLAudioElement) {
    audioRef.pause();
    this.currentIndex = (this.currentIndex + 1) % this.audios.length;
    this.isPlaying = false;
  }

  prev(audioRef: HTMLAudioElement) {
    audioRef.pause();
    this.currentIndex =
      (this.currentIndex - 1 + this.audios.length) % this.audios.length;
    this.isPlaying = false;
  }
}