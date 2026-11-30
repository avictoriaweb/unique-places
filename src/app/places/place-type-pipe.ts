import { Pipe, PipeTransform } from '@angular/core';
import { ObjectType } from './objectType.type';

@Pipe({
  name: 'placeType',
})
export class PlaceTypePipe implements PipeTransform {
  transform(value: ObjectType, isPlural = true): string {
    if (isPlural) {
      switch (value) {
        case ObjectType.hotel:
          return 'Отели';
        case ObjectType.restaurant:
          return 'Рестораны';
        case ObjectType.entertainment:
          return 'Развлечения';
        case ObjectType.nature:
          return 'Природа';
        case ObjectType.culture:
          return 'Культура';
        case ObjectType.architecture:
          return 'Архитектура';
        case ObjectType.spa:
          return 'СПА и релакс';
        default: return '';
      }
    }else {
      switch (value) {
        case ObjectType.hotel:
          return 'Отель';
        case ObjectType.restaurant:
          return 'Ресторан';
        case ObjectType.entertainment:
          return 'Развлечения';
        case ObjectType.nature:
          return 'Природа';
        case ObjectType.culture:
          return 'Культура';
        case ObjectType.architecture:
          return 'Архитектура';
        case ObjectType.spa:
          return 'СПА и релакс';
        default: return '';
      }
    }
  }
}
