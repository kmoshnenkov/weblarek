import { IFormActions } from "../../../types";
import { ensureElement } from "../../../utils/utils";
import { Component } from "../../base/Component";


/**
 * Базовый класс формы. Содержит основную функциональность.
 */
export class Form<T> extends Component<T> {
	
	// DOM-элементы формы
	protected submitElement: HTMLButtonElement;
	protected errorsElement: HTMLElement;
	
    /**
     * Конструктор класса
     * @param container - DOM-контейнер формы
     * @param actions - обработчики событий
     */	
	constructor(container: HTMLFormElement, actions: IFormActions) {
		super(container);
		
		this.submitElement = ensureElement<HTMLButtonElement>('.button[type="submit"]', this.container);
		this.errorsElement = ensureElement<HTMLElement>('.form__errors', this.container);
		
		this.container.addEventListener('submit', event => this._submitForm(event, actions));
	}
	
	/**
	 * Метод обработки события на подтверждение формы
	 */
	private _submitForm(event: Event, actions: IFormActions) {
		event.preventDefault();
		
		if (actions?.onSubmit) actions.onSubmit();
	}

	/**
	 * Сеттер текста кнопки подтверждения
	 */
	set submitText(value: string) {
		this.submitElement.textContent = value;
	}

	/**
	 * Сеттер текста для вывода ошибок
	 */	
	set errorsText(value: string) {
		this.errorsElement.textContent = value;
	}
	
	/**
	 * Сеттер активации кнопки подтверждения
	 */
	set submitActive(enabled: boolean) {
		this.submitElement.disabled = !enabled;
	}
	
}