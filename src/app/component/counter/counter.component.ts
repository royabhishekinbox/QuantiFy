import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss'
})
export class CounterComponent {

  count = signal(0);

  increment()
  {
    this.count.update(v=>v+1);
  }

  decrement()
  {
    this.count.update(v=>(v>0?v-1:0));
  }

  reset()
  {
    this.count.set(0);
  }

}
