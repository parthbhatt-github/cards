import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,   // ✅ ADD THIS
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() title = ''
  @Input() username = ''
  @Input() content = ''
  @Input() imageUrl = ''


}