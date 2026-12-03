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

    private _catalogChanged() {
        this._events.emit('catalog:changed');
    }

    private _catalogSelected() {
        this._events.emit('catalog:selected');
    }

    setItems(items: IProduct[]) {
        this._products = items;
        this._catalogChanged();
    }

    getItems(): IProduct[] {
        return this._products;
    }

    getItem(id: string): IProduct | undefined {
        return this._products.find(product => product.id === id)
    }

    setSelected(product: IProduct) {
        this._selected = product;
        this._catalogSelected();
    }

    getSelected(): IProduct | null {
        return this._selected;
    }
}