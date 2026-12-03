import { ensureElement } from "../../../utils/utils";
import { Component } from "../../base/Component";

interface IModal {
    content: HTMLElement;
}

export class Modal extends Component<IModal> {
    protected contentElement: HTMLElement;
    protected closeButtonElement: HTMLButtonElement;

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

    set content(element: HTMLElement) {
        this.contentElement.replaceChildren(...element.children);
    }

    show() {
        this.container.classList.add('modal_active');
    }

    hide() {
        this.container.classList.remove('modal_active');
    }
}