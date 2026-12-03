import { IProduct } from "../../types";
import { IEvents } from "../base/Events";

export class Cart {
    protected _products: IProduct[];
    protected _events: IEvents;

    constructor(events: IEvents) {
        this._products = [];
        this._events = events;
    }

    private _basketChanged() {
        this._events.emit('basket:changed');
    }

    getItems(): IProduct[] {
        return this._products;
    }

    append(item: IProduct) {
        this._products.push(item);
        this._basketChanged();
    }

    remove(item: IProduct) {
        const index: number = this._products.indexOf(item);
        if (index !== -1) {
            this._products.splice(index, 1);
        }

        this._basketChanged();
    }

    contains(item: IProduct): boolean {
        return this._products.includes(item);
    }

    clear() {
        this._products.length = 0;
        this._basketChanged();
    }

    getTotalCost(): number {
        return this._products.reduce(
            (total, item) => total + (item.price ?? 0), 0
        );
    }

    getTotalCount(): number {
        return this._products.length;
    }
}