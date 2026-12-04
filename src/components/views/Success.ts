import { ensureElement } from "../../utils/utils";
import { Component } from "../base/Component";
import { IEvents } from "../base/Events";


// Интерфейс данных
interface ISuccess {
    title: string;
    description: string;
}

/**
 * Класс представления окна успешной отправки данных заказа
 */
export class Success extends Component<ISuccess> {
	
	// DOM-элементы корзины
    protected titleElement: HTMLElement;
    protected descriptionElement: HTMLElement;
    protected buttonElement: HTMLButtonElement;
	
	// Брокер событий
    protected events: IEvents;

    /**
     * Конструктор класса
     * @param container - DOM-контейнер
     * @param events - Брокер событий
     */	
    constructor(container: HTMLElement, events: IEvents) {
        super(container);

        this.titleElement       = ensureElement<HTMLElement>('.order-success__title', this.container);
        this.descriptionElement = ensureElement<HTMLElement>('.order-success__description', this.container);
        this.buttonElement      = ensureElement<HTMLButtonElement>('.order-success__close', this.container);

        this.events = events;

        this.buttonElement.addEventListener('click', () => this._successClose());
    }

	/**
	 * Метод для генерации события закрытия окна
	 */
    private _successClose() {
        this.events.emit('success:close');
    }

	/**
	 * Сеттер заголовка окна
	 */
    set title(value: string) {
        this.descriptionElement.textContent = value;
    }

	/**
	 * Сеттер текста окна
	 */
    set description(value: string) {
        this.descriptionElement.textContent = value;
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