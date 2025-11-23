import { Component } from '@angular/core';

@Component({
  selector: 'app-game-zone',
  imports: [],
  templateUrl: './game-zone.html',
  styleUrl: './game-zone.scss',
})
export class GameZone {
  private audio = new Audio('assets/sound/beep.mp3'); 
  private isSpacePressed = false;

  words = [
    'SOS',
    'HELLO',
    'WORLD',
    'MORSE',
    'HELP',
  ]

  ngOnInit() {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);

    // Evita que la tecla espacio haga scroll en la página
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space') e.preventDefault();
    });
  }

  ngOnDestroy() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
  }

  startGame() {
    console.log('Game started!');
    this.startSound(false);
    this.sendWord();

  }

  sendWord() {
    const randomIndex = Math.floor(Math.random() * this.words.length);
    const selectedWord = this.words[randomIndex];
    console.log('Selected word:', selectedWord);
  }
  
  handleKeyDown = (event: KeyboardEvent) => {
    if (event.code === 'Space' && !this.isSpacePressed) {
      this.isSpacePressed = true;
      this.startSound();
    }
  };

  handleKeyUp = (event: KeyboardEvent) => {
    if (event.code === 'Space') {
      this.isSpacePressed = false;
      this.stopSound();
    }
  };

  private startSound(loop: boolean = true) {
    this.audio.loop = loop ;
    this.audio.currentTime = 0;
    this.audio.play();
  }

  private stopSound() {
    this.audio.pause();
    this.audio.currentTime = 0;
  }
}


