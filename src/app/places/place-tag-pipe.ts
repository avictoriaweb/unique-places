import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'placeTag',
})
export class PlaceTagPipe implements PipeTransform {
  transform(value: string): string {
    const trimmedValue = value.trim();
    if (!trimmedValue) {
      return '';
    }
    //возвращаем строку с первой буквой заглавной, остальные строчные
    return trimmedValue.charAt(0).toUpperCase() + trimmedValue.slice(1).toLowerCase();
  }
}
