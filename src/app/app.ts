import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from "./card/card";
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,              // ✅ THIS IS THE MAIN MISSING PIECE

  imports: [RouterOutlet, Card, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  posts = [{
    'title': 'Neat Tree',
    'imageUrl': 'tree.jpeg',
    'username': 'nature',
    'content': 'saw this awesome tree during my hike today'
  },

  {
    'title': 'snowy Mountain',
    'imageUrl': 'mountain.jpeg',
    'username': 'mountainlover',
    'content': 'Here is a picture of a snowy mountain'
  },

  {
    'title': 'Mountain Biking',
    'imageUrl': 'biking.jpeg',
    'username': 'biking122222',
    'content': 'i did some biking today'
  },
  {
    'title': 'Mountain Biking',
    'imageUrl': 'biking.jpeg',
    'username': 'biking122222',
    'content': 'i did some biking today'
  }
  ]

}
