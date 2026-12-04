import { ensureElement } from "../../utils/utils";
import { Component } from "../base/Component";
import { IEvents } from "../base/Events";


// Интерфейс данных корзины товаров
interface IBasket {
    price: number;
    list: HTMLElement[];
    buttonText: string;
}

/**
 * Класс представления корзины товаров
 */
export class Basket extends Component<IBasket> {
	
	// DOM-элементы корзины
    protected listElement: HTMLElement;
    protected priceElement: HTMLElement;
    protected buttonElement: HTMLButtonElement;
	
	// Брокер событий
    protected events: IEvents;

    /**
     * Конструктор класса
     * @param container - DOM-контейнер корзины
     * @param events - Брокер событий
     */	
    constructor(container: HTMLElement, events: IEvents) {
        super(container);

        this.listElement    = ensureElement<HTMLElement>('.basket__list', this.container);
        this.priceElement   = ensureElement<HTMLElement>('.basket__price', this.container);
        this.buttonElement  = ensureElement<HTMLButtonElement>('.basket__button', this.container);

        this.events = events;

        this.buttonElement.addEventListener('click', () => this._orderOpen());
        this.buttonElement.disabled = true;
    }

	/**
	 * Метод для генерации события перехода к оформлению заказа
	 */
    private _orderOpen() {
        this.events.emit('order:open');
    }

	/**
	 * Сеттер списка карточек корзины
	 */
    set list(items: HTMLElement[]) {
        this.listElement.replaceChildren(...items);
    }

	/**
	 * Сеттер суммарной стоимости корзины
	 */
    set price(value: number) {
        this.priceElement.textContent = String(value);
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