import { IBuyer, TErrors } from "../../types";
import { IEvents } from "../base/Events";


export class Buyer {
    protected _info: IBuyer;
    protected _events: IEvents;

    constructor(events: IEvents) {
        this._info = { payment: '', email: '', phone: '', address: '' };
        this._events = events;
    }

    private _buyerChanged() {
        this._events.emit('buyer:changed');
    }

    setInfo(buyer: Partial<IBuyer>) {
        this._info = { ...this._info, ...buyer };
        this._buyerChanged();
    }

    getInfo(): IBuyer {
        return { ...this._info };
    }

    clear() {
        this._info = { payment: '', email: '', phone: '', address: '' };
        this._buyerChanged();
    }

    validate(): TErrors {
        const result: TErrors = {}
        if (!this._info.payment) {
            Object.assign(result, { payment: 'Выберите вид оплаты' })
        }
        if (this._info.email.length === 0) {
            Object.assign(result, { email: 'Укажите электронный адрес' })
        }
        if (this._info.phone.length === 0) {
            Object.assign(result, { phone: 'Укажите номер телефона' })
        }
        if (this._info.address.length === 0) {
            Object.assign(result, { address: 'Укажите адрес доставки' })
        }
        return result;
    }
}