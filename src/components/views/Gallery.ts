import { ensureElement } from "../../utils/utils";
import { Component } from "../base/Component";
import { IEvents } from "../base/Events";


// Интерфейс данных галереи
interface IGallery {
    catalog: HTMLElement[];
}

/**
 * Класс представления галереи. Предназначен для отображения каталога товаров.
 */
export class Gallery extends Component<IGallery> {
	
	// DOM-элемент каталога товаров
    protected catalogElement: HTMLElement;

	// Брокер событий
    protected events: IEvents;

    /**
     * Конструктор класса
     * @param container - DOM-контейнер галереи
     * @param events - Брокер событий
     */		
    constructor(container: HTMLElement, events: IEvents) {
        super(container);

        this.events = events

        this.catalogElement = ensureElement('.gallery', this.container);
    }
	
	/**
	 * Сеттер каталога товаров
	 */	
    set catalog(items: HTMLElement[]) {
        this.catalogElement.replaceChildren(...items);
    }
	
}