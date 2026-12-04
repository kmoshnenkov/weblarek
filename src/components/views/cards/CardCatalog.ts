import { TCategoryKey, ICardActions, IProduct } from "../../../types";
import { categoryMap } from "../../../utils/constants";
import { ensureElement } from "../../../utils/utils";
import { Card } from "./Card";


// Тип данных для карточки товара каталога
type TCardCatalog = Pick<IProduct, 'category'> & { image: {src: string, alt: string} };

/**
 * Класс карточки товара для каталога
 */
export class CardCatalog extends Card<TCardCatalog> {

    // DOM-элементы карточки
    protected imageElement: HTMLImageElement;
    protected categoryElement: HTMLElement;

    /**
     * Конструктор класса
     * @param container - DOM-контейнер карточки
     * @param actions - обработчики событий
     */
    constructor(container: HTMLElement, actions?: ICardActions) {
        super(container);

        this.imageElement       = ensureElement<HTMLImageElement>('.card__image', this.container);
        this.categoryElement    = ensureElement<HTMLElement>('.card__category', this.container);

        if (actions?.onClick) {
            this.container.addEventListener('click', actions.onClick);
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
    set image(value: { src: string, alt: string }) {
        this.setImage(this.imageElement, value.src, value.alt);
    }

}