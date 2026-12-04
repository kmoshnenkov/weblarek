import { TCategoryKey, ICardActions, IProduct } from "../../../types";
import { categoryMap } from "../../../utils/constants";
import { ensureElement } from "../../../utils/utils";
import { IEvents } from "../../base/Events";
import { Card } from "./Card";


// Тип данных для карточки просмотра товара
type TCardPreview = Pick<IProduct, 'image' | 'category' | 'description'>

/**
 * Класс просмотра карточки товара
 */
export class CardPreview extends Card<TCardPreview> {

    // DOM-элементы карточки
    protected textElement: HTMLElement;
    protected categoryElement: HTMLElement;
    protected imageElement: HTMLImageElement;    
    protected buttonElement: HTMLButtonElement;

    protected events: IEvents;
    
    /**
     * Конструктор класса
     * @param container - DOM-контейнер карточки
     * @param actions - обработчики событий
     */
    constructor(container: HTMLElement, events: IEvents) {
        super(container);

        this.textElement        = ensureElement<HTMLElement>('.card__text', this.container);
        this.categoryElement    = ensureElement<HTMLElement>('.card__category', this.container);        
        this.imageElement       = ensureElement<HTMLImageElement>('.card__image', this.container);        
        this.buttonElement      = ensureElement<HTMLButtonElement>('.card__button', this.container);

        this.events = events;
        
        this.buttonElement.addEventListener('click', () => this._previewChanged());
        
    }

    private _previewChanged() {
        this.events.emit('preview:change');
    }

    /**
     * Сеттер категории товара
     */
    set category(value: string) {
        this.categoryElement.textContent = value;

        for (const key in categoryMap) {
            this.categoryElement.classList.toggle(
                categoryMap[key as TCategoryKey],
                key === value
            )
        }
    }

    /**
     * Сеттер изображения товара
     */
    set image(value: { src: string, alt: string }) {
        this.setImage(this.imageElement, value.src, value.alt);
    }
 

    /**
     * Сеттер описания товара
     */
    set description(value: string) {
        this.textElement.textContent = value;
    }

    /**
     * Сеттер текста кнопки
     */
    set buttonText(value: string) {
        this.buttonElement.textContent = value;
    }

    /**
     * Сеттер активации кнопки
     */
    set buttonActive(enabled: boolean) {
        this.buttonElement.disabled = !enabled;
    }
  
}