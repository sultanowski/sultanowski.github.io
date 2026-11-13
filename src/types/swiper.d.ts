declare module "swiper" {
  export interface SwiperOptions {
    modules?: any[];
    direction?: "horizontal" | "vertical";
    allowTouchMove?: boolean;
    navigation?: {
      nextEl?: string;
      prevEl?: string;
    };
    slidesPerView?: number;
    effect?: string;
    speed?: number;
    fadeEffect?: {
      crossFade?: boolean;
    };
    controller?: {
      control?: any;
    };
  }

  export default class Swiper {
    constructor(selector: string, options?: SwiperOptions);
    controller: {
      control?: Swiper;
    };
  }
}

declare module "swiper/modules" {
  export const Navigation: any;
  export const EffectFade: any;
  export const Keyboard: any;
  export const A11y: any;
}

declare module "swiper/css";
declare module "swiper/css/navigation";
declare module "swiper/css/effect-fade";
declare module "swiper/css/keyboard";
declare module "swiper/css/a11y";
