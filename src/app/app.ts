import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TopBanner } from './top-banner/top-banner';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, TopBanner],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('MorseType');
  code?: string;

  updatePreview(code: string) {
    this.code = code;
  }
}
