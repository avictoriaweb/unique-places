import { Component, ElementRef, input, InputSignal, output, OutputEmitterRef, ViewChild } from '@angular/core';
import { PlaceType } from '../types/place.type';
import { PlacePricePipe } from '../pipes/place-price-pipe';
import { PlaceRatingPipe } from '../pipes/place-rating-pipe';
import { PlaceTagPipe } from '../pipes/place-tag-pipe';
import { TooltipDirective } from '../../shared/tooltip';

@Component({
  imports: [PlacePricePipe, PlaceRatingPipe, PlaceTagPipe, TooltipDirective],
  selector: 'app-place-popup-card',
  styleUrl: './place-popup-card.scss',
  templateUrl: './place-popup-card.html',
})
export class PlacePopupCard {
  place:InputSignal<PlaceType> = input.required<PlaceType>();
  isFavourite:InputSignal<boolean> = input<boolean>(false);


  toggledFavourite:OutputEmitterRef<PlaceType> = output<PlaceType>({ alias: 'toggleFavouritePlace' });
  close:OutputEmitterRef<void> = output<void>();
  @ViewChild('popup') popup!: ElementRef<HTMLElement>;

  toggleFavourite(event: Event):void {
    event.stopPropagation();
    if (this.place()) this.toggledFavourite.emit(this.place()!);
  }

  highlightPanel():void {
    this.popup.nativeElement.animate(
      [{ background: 'initial' }, { background: '#554874' }, { background: 'initial' }],
      {
        duration: 500,
        easing: 'ease',
      },
    );
  }

  closePopup():void {
    this.close.emit();
  }
}
