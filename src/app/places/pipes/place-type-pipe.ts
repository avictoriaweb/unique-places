import { Pipe, PipeTransform } from '@angular/core';
import { PlaceCategoryType } from '../types/place-category.type';

@Pipe({
  name: 'placeType',
})
export class PlaceTypePipe implements PipeTransform {
  transform(value: PlaceCategoryType, isPlural = true): string {
    if (isPlural) {
      switch (value) {
        case PlaceCategoryType.hotel:
          return 'Отели';
        case PlaceCategoryType.restaurant:
          return 'Рестораны';
        case PlaceCategoryType.entertainment:
          return 'Развлечения';
        case PlaceCategoryType.nature:
          return 'Природа';
        case PlaceCategoryType.culture:
          return 'Культура';
        case PlaceCategoryType.architecture:
          return 'Архитектура';
        case PlaceCategoryType.spa:
          return 'СПА и релакс';
        default: return '';
      }
    }else {
      switch (value) {
        case PlaceCategoryType.hotel:
          return 'Отель';
        case PlaceCategoryType.restaurant:
          return 'Ресторан';
        case PlaceCategoryType.entertainment:
          return 'Развлечения';
        case PlaceCategoryType.nature:
          return 'Природа';
        case PlaceCategoryType.culture:
          return 'Культура';
        case PlaceCategoryType.architecture:
          return 'Архитектура';
        case PlaceCategoryType.spa:
          return 'СПА и релакс';
        default: return '';
      }
    }
  }
}
