import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-story-item',
  templateUrl: './story-item.component.html',
  styleUrls: ['./story-item.component.css']
})
export class StoryItemComponent {
  @Input() profileImageUrl!: string;
  @Input() username!: string;
}
