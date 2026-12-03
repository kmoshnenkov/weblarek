import { IBuyer, TPayment } from "../../../types";
import { ensureElement } from "../../../utils/utils";
import { IEvents } from "../../base/Events";
import { Form } from "./Form";


// Тип данных для формы заказа
type TOrder = Pick<IBuyer, 'payment' | 'address'>

/**
 * Класс формы оформления заказа
 */
export class FormOrder extends Form<TOrder> {
	
	// DOM-элементы формы
	protected paymentCardElement: HTMLButtonElement;
	protected paymentCashElement: HTMLButtonElement;
	protected addressElement: HTMLInputElement;
	
	// Брокер событий
	protected events: IEvents;
	
    /**
     * Конструктор класса
     * @param container - DOM-контейнер формы
     * @param events - Брокер событий
     */			
	constructor(container: HTMLFormElement, events: IEvents) {
		super(container, { onSubmit: () => this._orderSubmit()});
		
		this.paymentCardElement = ensureElement<HTMLButtonElement>('.button[name="card"]', this.container);
		this.paymentCashElement = ensureElement<HTMLButtonElement>('.button[name="cash"]', this.container);
		this.addressElement = ensureElement<HTMLInputElement>('.form__input[name="address"]', this.container);
		
		this.events = events;

		this.paymentCardElement.addEventListener('click', () => this.payment = 'CARD');
		this.paymentCashElement.addEventListener('click', () => this.payment = 'CASH');
		this.addressElement.addEventListener('input', () => this._orderChanged());
		
	}

	/**
	 * Метод генерации события на подтверждение формы
	 */
	private _orderSubmit() {
		this.events.emit('contacts:open');
	}

	/**
	 * Метод генерации события на изменение формы
	 */
	private _orderChanged() {
		this.events.emit('order:changed');
	}

	/**
	 * Геттер вида оплаты
	 */
	get payment(): TPayment {
		return this.paymentCardElement.classList.contains('button_alt-active') ? 'CARD'
			 : this.paymentCashElement.classList.contains('button_alt-active') ? 'CASH'
			 : '';
	}
	
	/**
	 * Сеттер вида оплаты
	 */	
	set payment(value: TPayment) {	
		this.paymentCardElement.classList.toggle('button_alt-active', value === 'CARD');
		this.paymentCashElement.classList.toggle('button_alt-active', value === 'CASH');
		this._orderChanged();
	}

	/**
	 * Геттер адреса доставки
	 */
	get address(): string {
		return this.addressElement.value;
	}

	/**
	 * Сеттер адреса доставки
	 */	
	set address(value: string) {
		this.addressElement.value = value;
		this._orderChanged();
	}
	
}