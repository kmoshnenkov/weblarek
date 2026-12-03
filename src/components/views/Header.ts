import { ensureElement } from "../../utils/utils";
import { Component } from "../base/Component";
import { IEvents } from "../base/Events";


// Интерфейс данных шапки страницы
interface IHeader {
    counter: number;
}

/**
 * Класс представления шапки страницы
 */
export class Header extends Component<IHeader> {
    
	// DOM-элементы шапки страницы
    protected counterElement: HTMLElement;
    protected basketButton: HTMLButtonElement;
	
	// Брокер событий
    protected events: IEvents;

    /**
     * Конструктор класса
     * @param container - DOM-контейнер шапки
     * @param events - Брокер событий
     */		
    constructor(container: HTMLElement, events: IEvents) {
        super(container);

        this.counterElement = ensureElement<HTMLElement>('.header__basket-counter', this.container);
        this.basketButton   = ensureElement<HTMLButtonElement>('.header__basket', this.container);

        this.events = events;

        this.basketButton.addEventListener('click', () => this._basketOpen());
    }

	/**
	 * Метод генерации события открытия корзины
	 */
    private _basketOpen() {
        this.events.emit('basket:open');
    }

	/**
	 * Сеттер счетчика товаров в корзине
	 */
    set counter(value: number) {
        this.counterElement.textContent = String(value);
    }

}