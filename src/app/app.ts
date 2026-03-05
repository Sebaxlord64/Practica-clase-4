import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Panorama } from './components/panorama/panorama';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Panorama],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}