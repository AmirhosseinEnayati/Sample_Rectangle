import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RectComponent } from "./rect/rect";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, RectComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  rectSize = {
    width: '100',
    height: '100',
  };
}
