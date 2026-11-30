import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'placePrice',
})
export class PlacePricePipe implements PipeTransform {
  transform(value: number): string {
    switch (value) {
      case 1: return '€';
      case 2: return '€€';
      case 3: return '€€€';
      case 4: return '€€€€';
      default: return '€';
    }
  }
}
