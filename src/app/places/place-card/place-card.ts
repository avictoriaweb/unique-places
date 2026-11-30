import { Component, input, output } from '@angular/core';
import { Place } from '../place';
import { PlacePricePipe } from '../place-price-pipe';
import { PlaceRatingPipe } from '../place-rating-pipe';
import { PlaceTagPipe } from '../place-tag-pipe';
import { TooltipDirective } from '../../shared/tooltip';

@Component({
  imports: [PlacePricePipe, PlaceRatingPipe, PlaceTagPipe, TooltipDirective],
  selector: 'app-place-card',
  styleUrl: './place-card.scss',
  templateUrl: './place-card.html',
})
export class PlaceCard {
  place = input.required<Place>();
  isFavourite = input<boolean>(false);
  toggledFavourite = output<Place>({ alias: 'toggleFavouritePlace' });
  toggledDescription = output<Place>({ alias: 'toggleDescription' });
  toggleDescription(place: Place) {
    place.isExpanded = !place.isExpanded;
    this.toggledDescription.emit(this.place());
  }
  toggleFavourite(event: Event) {
    event.stopPropagation();
    this.toggledFavourite.emit(this.place());
  }
}
