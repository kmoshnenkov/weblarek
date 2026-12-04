import { IProduct } from "../../types";
import { IEvents } from "../base/Events";

export class Products {
    protected _products: IProduct[];
    protected _selected: IProduct | null;
    protected _events: IEvents;

    constructor(events: IEvents) {
        this._products = [];
        this._selected = null;
        this._events = events;
    }

    private _catalogChange() {
        this._events.emit('catalog:change');
    }

    setItems(items: IProduct[]) {
        this._products = items;
        this._catalogChange();
    }

    getItems(): IProduct[] {
        return this._products;
    }

    getItem(id: string): IProduct | undefined {
        return this._products.find(product => product.id === id)
    }

    setSelected(product: IProduct) {
        this._selected = product;
    }

    getSelected(): IProduct | null {
        return this._selected;
    }
}