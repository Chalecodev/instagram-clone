import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css']
})
export class FeedComponent {
  @Input() title!: string;
  @Input() FeedImageUrl!: string;
  @Input() description!: string;
}
