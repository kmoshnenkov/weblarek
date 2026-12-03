import { ICardActions } from "../../../types";
import { ensureElement } from "../../../utils/utils";
import { Card } from "./Card";


// Тип данных для карточки товара корзины
type TCardBasket = {
    index: number;
}

/**
 * Класс карточки для корзины
 */
export class CardBasket extends Card<TCardBasket> {

    // DOM-элементы карточки
    protected indexElement: HTMLElement;
    protected buttonElement: HTMLButtonElement;

    /**
     * Конструктор класса
     * @param container - DOM-контейнер карточки
     * @param actions - обработчики событий
     */
    constructor(container: HTMLElement, actions?: ICardActions) {
        super(container);

        this.indexElement   = ensureElement<HTMLElement>('.basket__item-index', this.container);
        this.buttonElement  = ensureElement<HTMLButtonElement>('.basket__item-delete', this.container);

        if (actions?.onClick) {
            this.buttonElement.addEventListener('click', actions.onClick);
        }
    }

    /**
     * Сеттер номера карточки в корзине
     */
    set index(value: number) {
        this.indexElement.textContent = String(value);
    }

}