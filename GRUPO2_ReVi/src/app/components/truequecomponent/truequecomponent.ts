import { Component } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { Explorar } from './explorar/explorar';
import { Chatiacomponent } from '../chatiacomponent/chatiacomponent';

@Component({
  selector: 'app-truequecomponent',
  imports: [RouterOutlet, Explorar, Chatiacomponent],
  templateUrl: './truequecomponent.html',
  styleUrl: './truequecomponent.css',
})
export class Truequecomponent {
  constructor(public route: ActivatedRoute) {}
}
