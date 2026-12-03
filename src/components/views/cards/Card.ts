import { IProduct } from "../../../types";
import { ensureElement } from "../../../utils/utils";
import { Component } from "../../base/Component";


// Тип данных для карточки товара
type TCard= Pick<IProduct, 'title' | 'price'>;

/**
 * Базовый класс карточки товара. Содержит общую информацию.
 */
export class Card<T extends Object> extends Component<T & TCard> {

    // DOM-элементы карточки
    protected titleElement: HTMLElement;
    protected priceElement: HTMLElement;

    /**
     * Конструктор класса
     * @param container - DOM-контейнер карточки
     */
    constructor(container: HTMLElement) {
        super(container)

        this.titleElement = ensureElement('.card__title', this.container);
        this.priceElement = ensureElement('.card__price', this.container);
    }

    /**
     * Сеттер наименование товара
     */
    set title(value: string) {
        this.titleElement.textContent = value;
    }

    /**
     * Сеттер стоимости товара
     */
    set price(value: number) {
        this.priceElement.textContent = String(value ?? 'Бесценно');
    }
    
}