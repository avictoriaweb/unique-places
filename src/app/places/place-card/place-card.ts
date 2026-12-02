import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { PlaceType } from '../types/place.type';
import { PlacePricePipe } from '../pipes/place-price-pipe';
import { PlaceRatingPipe } from '../pipes/place-rating-pipe';
import { PlaceTagPipe } from '../pipes/place-tag-pipe';
import { TooltipDirective } from '../../shared/tooltip';

@Component({
  imports: [PlacePricePipe, PlaceRatingPipe, PlaceTagPipe, TooltipDirective],
  selector: 'app-place-card',
  styleUrl: './place-card.scss',
  templateUrl: './place-card.html',
})
export class PlaceCard {
  place: InputSignal<PlaceType> = input.required<PlaceType>();
  isFavourite: InputSignal<boolean> = input<boolean>(false);
  toggledFavourite:OutputEmitterRef<PlaceType> = output<PlaceType>({ alias: 'toggleFavouritePlace' });
  toggledDescription:OutputEmitterRef<PlaceType> = output<PlaceType>({ alias: 'toggleDescription' });
  toggleDescription(place: PlaceType):void {
    place.isExpanded = !place.isExpanded;
    this.toggledDescription.emit(this.place());
  }
  toggleFavourite(event: Event):void {
    event.stopPropagation();
    this.toggledFavourite.emit(this.place());
  }
}
