import { PlaceCategoryType } from './place-category.type';

export type PlaceType = {
  id:number;
  imageUrl:string;
  name:string;
  type:PlaceCategoryType;
  city:string;
  country:string;
  rating:number;
  price:number;
  tags:string[];
  shortDescription:string;
  description:string;
  isExpanded?:boolean;
}
