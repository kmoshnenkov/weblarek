import { TCategoryKey, ICardActions, IProduct } from "../../../types";
import { categoryMap } from "../../../utils/constants";
import { ensureElement } from "../../../utils/utils";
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
    
    /**
     * Конструктор класса
     * @param container - DOM-контейнер карточки
     * @param actions - обработчики событий
     */
    constructor(container: HTMLElement, actions?: ICardActions) {
        super(container);

        this.textElement        = ensureElement<HTMLElement>('.card__text', this.container);
        this.categoryElement    = ensureElement<HTMLElement>('.card__category', this.container);        
        this.imageElement       = ensureElement<HTMLImageElement>('.card__image', this.container);        
        this.buttonElement      = ensureElement<HTMLButtonElement>('.card__button', this.container);

        if (actions?.onClick) {
            this.buttonElement.addEventListener('click', actions.onClick);
        }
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
    set image(value: string) {
        this.setImage(this.imageElement, value, this.title);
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