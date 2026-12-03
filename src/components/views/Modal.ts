import { ensureElement } from "../../utils/utils";
import { Component } from "../base/Component";


// Интерфейс данных модального окна
interface IModal {
    content: HTMLElement;
}

/**
 * Класс представления модального окна
 */
export class Modal extends Component<IModal> {
	
	// DOM-элементы модального окна
    protected contentElement: HTMLElement;
    protected closeButtonElement: HTMLButtonElement;

    /**
     * Конструктор класса
     * @param container - DOM-контейнер модального окна
     */	
    constructor(container: HTMLElement) {
        super(container);

        this.contentElement     = ensureElement<HTMLElement>('.modal__content', this.container);
        this.closeButtonElement = ensureElement<HTMLButtonElement>('.modal__close', this.container);

        const onClick = (event: Event) => {
            if ((event.target == this.container)
            ||  (event.target == this.closeButtonElement)) {
                this.hide();
            }
        }

        this.container.addEventListener('click', onClick);
    }

	/**
	 * Сеттер контента модального окна
	 */
    set content(element: HTMLElement) {
        this.contentElement.replaceChildren(element);
    }

	/**
	 * Метод открытия модального окна
	 */
    show() {
        this.container.classList.add('modal_active');
    }

	/**
	 * Метод закрытия модального окна
	 */
    hide() {
        this.container.classList.remove('modal_active');
    }
	
}