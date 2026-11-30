import { Component, ElementRef, input, output, ViewChild } from '@angular/core';
import { Place } from '../place';
import { PlacePricePipe } from '../place-price-pipe';
import { PlaceRatingPipe } from '../place-rating-pipe';
import { PlaceTagPipe } from '../place-tag-pipe';
import { TooltipDirective } from '../../shared/tooltip';

@Component({
  imports: [PlacePricePipe, PlaceRatingPipe, PlaceTagPipe, TooltipDirective],
  selector: 'app-place-popup-card',
  styleUrl: './place-popup-card.scss',
  templateUrl: './place-popup-card.html',
})
export class PlacePopupCard {
  place = input.required<Place>();
  isFavourite = input<boolean>(false);

  constructor(public elementRef: ElementRef) {}

  toggledFavourite = output<Place>({ alias: 'toggleFavouritePlace' });
  close = output<void>();
  @ViewChild('popup') popup!: ElementRef<HTMLElement>;

  toggleFavourite(event: Event) {
    event.stopPropagation();
    if (this.place()) this.toggledFavourite.emit(this.place()!);
  }

  highlightPanel() {
    this.popup.nativeElement.animate(
      [{ background: 'initial' }, { background: '#554874' }, { background: 'initial' }],
      {
        duration: 500,
        easing: 'ease',
      },
    );
  }

  closePopup() {
    this.close.emit();
  }
}
