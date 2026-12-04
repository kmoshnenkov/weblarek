import { IBuyer } from "../../../types";
import { ensureElement } from "../../../utils/utils";
import { IEvents } from "../../base/Events";
import { Form } from "./Form";


// Тип данных для формы контактов покупателя
type TContacts = Pick<IBuyer, 'email' | 'phone'>;

/**
 * Класс формы контактов покупателя
 */
export class FormContacts extends Form<TContacts> {
	
	// DOM-элементы формы
	protected emailInput: HTMLInputElement;
	protected phoneInput: HTMLInputElement;
	
	// Брокер событий
	protected events: IEvents;
	
    /**
     * Конструктор класса
     * @param container - DOM-контейнер формы
     * @param events - Брокер событий
     */		
	constructor(container: HTMLFormElement, events: IEvents) {
		super(container, { onSubmit: () => this._contactsSubmit()});
		
		this.emailInput = ensureElement<HTMLInputElement>('.form__input[name="email"]', this.container);
		this.phoneInput = ensureElement<HTMLInputElement>('.form__input[name="phone"]', this.container);
		
		this.events = events;

		this.emailInput.addEventListener('input', () => this._contactsChange({email: this.emailInput.value}));
		this.phoneInput.addEventListener('input', () => this._contactsChange({phone: this.phoneInput.value}));
	}

	/**
	 * Метод генерации события на подтверждение формы
	 */
	private _contactsSubmit() {
		this.events.emit('contacts:submit');
	}

	/**
	 * Метод генерации события на изменение формы
	 */
	private _contactsChange(value: object) {
		this.events.emit('contacts:change', value);
	}

	/**
	 * Сеттер электронной почты
	 */	
	set email(value: string) {
		this.emailInput.value = value;
	}	

	/**
	 * Сеттер электронной почты
	 */
	set phone(value: string) {
		this.phoneInput.value = value;
	}
	
}