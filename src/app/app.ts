import { Component, signal, computed, effect, ViewChild } from '@angular/core';
import { Place } from './places/place';
import { ObjectType } from './places/objectType.type';
import { PlaceCard } from './places/place-card/place-card';
import { PlacePopupCard } from './places/place-popup-card/place-popup-card';
import { TooltipDirective } from './shared/tooltip';
import { PlaceTypePipe } from './places/place-type-pipe';

@Component({
  selector: 'app-root',
  styleUrl: './app.scss',
  imports: [PlaceCard, PlacePopupCard, TooltipDirective, PlaceTypePipe],
  templateUrl: './app.html',
})
export class App {
  @ViewChild(PlacePopupCard) placeDetails?: PlacePopupCard;
  private readonly favouritesStorageKey = 'unique-places-storage-key';

  places = signal<Place[]>([
    {
      id: 1,
      imageUrl: '/images/objects/place-01.png',
      name: 'Aegean Hideaway',
      type: ObjectType.hotel,
      city: 'Имеровигли',
      country: 'Греция',
      rating: 5.0,
      price: 3,
      tags: ['скала', 'панорамный вид', 'тихое место'],
      shortDescription:
        'Отель, высеченный прямо в скале над морем, где из каждого номера открывается панорамный вид на бескрайний горизонт. Пространство словно становится частью природного ландшафта, а мягкий свет и натуральные материалы ',
      description:
        'Long description Отель, высеченный прямо в скале над морем, где из каждого номера открывается панорамный вид на бескрайний горизонт. Пространство словно становится частью природного ландшафта, а мягкий свет и натуральные материалы ',
    },
    {
      id: 2,
      imageUrl: '/images/objects/place-02.png',
      name: 'Aqua Vista',
      type: ObjectType.restaurant,
      city: 'Мале',
      country: 'Мальдивы',
      rating: 4.9,
      price: 2,
      tags: ['Под водой', 'Вид на рыб'],
      shortDescription:
        'Ресторан на глубине 5 метров под водой с панорамным видом на бескрайний океан и его обитателей. Огромные стеклянные стены создают ощущение полного погружения: вокруг проплывают тропические рыбы, а солнечные лучи',
      description:
        'Long description Ресторан на глубине 5 метров под водой с панорамным видом на бескрайний океан и его обитателей. Огромные стеклянные стены создают ощущение полного погружения: вокруг проплывают тропические рыбы, а солнечные лучи ',
    },
    {
      id: 3,
      imageUrl: '/images/objects/place-03.png',
      name: 'Mist Springs',
      type: ObjectType.spa,
      city: 'Хаконе',
      country: 'Япония',
      rating: 4.7,
      price: 2,
      tags: ['Лес', 'Горячие источники', 'Туман', 'Природные бассейны'],
      shortDescription:
        'Уединённый термальный комплекс среди горного леса, где природные бассейны растворяются в утреннем тумане. Природные горячие источники',
      description:
        'Уединённый термальный комплекс среди горного леса, где природные бассейны растворяются в утреннем тумане. Природные горячие источники каскадом спускаются по склону, окружённому густой зеленью и скалами. Здесь можно провести несколько часов в тёплой воде, наслаждаясь тишиной, прохладным горным воздухом и шумом небольших водопадов. Пространство дополнено уютными зонами отдыха, органично вписанными в окружающий пейзаж.',
    },
    {
      id: 4,
      imageUrl: '/images/objects/place-04.png',
      name: 'Skyline Cinema',
      type: ObjectType.entertainment,
      city: 'Дубай',
      country: 'ОАЭ',
      rating: 4.4,
      price: 1,
      tags: ['На крыше', 'Вид на город'],
      shortDescription:
        'Кинотеатр на крыше небоскрёба, где фильмы смотрят под открытым небом на фоне сияющей панорамы ночного города.',
      description:
        'Long description Кинотеатр на крыше небоскрёба, где фильмы смотрят под открытым небом на фоне сияющей панорамы ночного города.',
    },
    {
      id: 5,
      imageUrl: '/images/objects/place-05.png',
      name: 'Echoes of Stone',
      type: ObjectType.culture,
      city: 'Матера',
      country: 'Италия',
      rating: 4.9,
      price: 1,
      tags: ['Пещеры', 'Иммерсивное искусство'],
      shortDescription:
        'Галерея внутри древних пещер, где произведения искусства оживают с помощью света, звука и проекций прямо на каменных стенах.',
      description:
        'Long description Галерея внутри древних пещер, где произведения искусства оживают с помощью света, звука и проекций прямо на каменных стенах.',
    },
    {
      id: 6,
      imageUrl: '/images/objects/place-06.png',
      name: 'Aurora Glass Lodge',
      type: ObjectType.hotel,
      city: 'Рованиеми',
      country: 'Финляндия',
      rating: 4.8,
      price: 2,
      tags: ['Стеклянная крыша', 'Северное сияние'],
      shortDescription:
        'Стеклянные домики посреди заснеженного леса, где северное сияние можно наблюдать прямо из кровати. Панорамные стены и прозрачная крыша открывают вид на звёздное небо и бескрайние снежные пейзажи, сохраняя внутри тепло и уют. ',
      description:
        'Long description Стеклянные домики посреди заснеженного леса, где северное сияние можно наблюдать прямо из кровати. Панорамные стены и прозрачная крыша открывают вид на звёздное небо и бескрайние снежные пейзажи, сохраняя внутри тепло и уют. ',
    },
  ]);

  favourites = signal<number[]>([]);

  articlesFilterCategories = Object.values(ObjectType);

  selectedCategory = signal<ObjectType | null>(null);
  selectedPlace = signal<Place | null>(null);

  filteredPlaces = computed(() => {
    const currentCategory = this.selectedCategory();
    const allPlaces = this.places();

    if (!currentCategory) {
      return allPlaces;
    }

    return allPlaces.filter((place) => place.type === currentCategory);
  });

  favouritesCount = computed(() => this.favourites().length);

  constructor() {
    const savedFavourites = localStorage.getItem(this.favouritesStorageKey);
    if (savedFavourites) {
      const favourites: [number] = JSON.parse(savedFavourites);
      this.favourites.set(favourites);
    }

    effect(() => {
      localStorage.setItem(this.favouritesStorageKey, JSON.stringify(this.favourites()));
    });
  }

  selectCategory(category: ObjectType | null): void {
    this.selectedCategory.set(category);
  }

  toggleFavouritePlace(placeToToggle: Place) {
    const id = placeToToggle.id;

    this.favourites.update((currentIds) =>
      currentIds.includes(id) ? currentIds.filter((item) => item !== id) : [...currentIds, id],
    );
  }
  isFavourite(placeId: number): boolean {
    return this.favourites().includes(placeId);
  }
  toggleDescription(place: Place) {
    if (this.selectedPlace()?.id === place.id) {
      this.placeDetails?.highlightPanel();
    } else {
      this.selectedPlace.set(place);
    }
  }
}
