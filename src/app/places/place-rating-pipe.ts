import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'placeRating',
})
export class PlaceRatingPipe implements PipeTransform {
  transform(value: number): string {
    return value.toFixed(1);
  }
}
