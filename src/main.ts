import './scss/styles.scss';

import { Products } from './components/models/Products';
import { Cart } from './components/models/Cart';
import { Buyer } from './components/models/Buyer';
import { IProduct, OrderRequest, OrderResponse, OrderSuccessResponse } from './types';

import { Loader } from './components/Loader';
import { Api } from './components/base/Api';
import { API_URL } from './utils/constants';
import { Header } from './components/views/Header';
import { cloneTemplate, ensureElement } from './utils/utils';
import { EventEmitter } from './components/base/Events';
import { CardCatalog } from './components/views/cards/CardCatalog';
import { CardPreview } from './components/views/cards/CardPreview';
import { Modal } from './components/views/Modal';
import { Gallery } from './components/views/Gallery';
import { Basket } from './components/views/Basket';
import { CardBasket } from './components/views/cards/CardBasket';
import { FormOrder } from './components/views/forms/FormOrder';
import { FormContacts } from './components/views/forms/FormContacts';
import { Success } from './components/views/Success';


// API и Брокер событий
// ============================================================================

const api       = new Loader(new Api(API_URL));
const events    = new EventEmitter();

// СЛОЙ МОДЕЛИ ДАННЫХ
// ============================================================================

const products  = new Products(events);
const cart      = new Cart(events);
const buyer     = new Buyer(events);

// СЛОЙ ПРЕДСТАВЛЕНИЯ
// ============================================================================

const elementWrapper	= ensureElement<HTMLElement>('.page__wrapper');
const elementModal      = ensureElement<HTMLElement>('#modal-container');
const elementBasket	    = cloneTemplate<HTMLElement>('#basket');
const elementSuccess	= cloneTemplate<HTMLElement>('#success');
const elementPreview	= cloneTemplate<HTMLElement>('#card-preview');
const elementOrder      = cloneTemplate<HTMLFormElement>('#order');
const elementContacts   = cloneTemplate<HTMLFormElement>('#contacts');

const modal     = new Modal(elementModal);
const header    = new Header(elementWrapper, events);
const gallery   = new Gallery(elementWrapper, events);
const basket    = new Basket(elementBasket, events);
const preview   = new CardPreview(elementPreview, events);
const success   = new Success(elementSuccess, events);


const formOrder 	= new FormOrder(elementOrder, events);
const formContacts 	= new FormContacts(elementContacts, events);

// СЛОЙ ПРЕЗЕНТЕРА
// ============================================================================

// Заменяет в IProduct свойство image: string => image: {src: string, alt: string}
// Используется для передачи в рендер карточки, использующих изображения.
function toImagedItem(item: IProduct): Object {
    return {...item, image: {src: item.image, alt: item.title}}
}

/**
 * Обработчик изменения каталога товаров
 */
function onCatalogChange() {

	// Получить список карточек в галерее
    const galleryList = products.getItems()
        .map(
            (item) => {
				// Копировать шаблон карточки для каталога
                const cardContent = cloneTemplate<HTMLElement>('#card-catalog');
				
				// Определить действия с товаром из карточки
                const cardActions = { onClick: () => events.emit('card:select', item) };
                
				// Создать карточку для каталога
                const card = new CardCatalog(cardContent, cardActions);

				// Отрендерить карточку
                return card.render(toImagedItem(item))
            }
        );

	// Перенести список в каталог
    gallery.catalog = galleryList;

}


/**
 * Обработчик выбора товара для просмотра
 */
function onCardSelect(product: IProduct) {

    products.setSelected(product);

    // Проверить если товар находится в корзине
    const isCardInBasket  = cart.contains(product);
    // Проверить если товар является бесценным
    const isCardNonPriced = product.price === null;

	// Прописать название кнопки
    const TEXT_BASKET_APPEND = 'В корзину';
    const TEXT_BASKET_REMOVE = 'Удалить из корзины';
    const TEXT_BASKET_NPRICE = 'Недоступно';
    
    preview.buttonText = isCardNonPriced ? TEXT_BASKET_NPRICE 
                    : isCardInBasket ? TEXT_BASKET_REMOVE 
                    : TEXT_BASKET_APPEND;

	// Сделать кнопку неактивной в случае бесценного товара
    preview.buttonActive = !isCardNonPriced;

	// Отрендерить карточку в модальное окно
    modal.content = preview.render(toImagedItem(product));
	
	// Показать модальное окно
    modal.show();

}


/**
 * Обработчик на действие в карточке просмотра
 */
function onPreviewChange() {

	// Получить выбранный товар
    const product = products.getSelected();

    if (!product) return;    

    // Либо удалить, либо добавить товар
    if (cart.contains(product)) {
        cart.remove(product);
    } else {
        cart.append(product);
    }
		
	// Закрыть модальное окно
    modal.hide();

}


/**
 * Обработчик открытия корзины
 */
function onBasketOpen() {
	
	// Отрендерить корзину в модальное окно
    modal.content = basket.render();
	
	// Показать модальное окно
    modal.show();

}


/**
 * Обработчик изменения корзины
 */
function onBasketChange() {

	// Обновить счетчик товаров в корзине
    header.counter = cart.getItems().length;

	// Получить список товаров в корзине
    const basketList = cart.getItems().map(
        (item, index) => {
			// Копировать шаблон карточки для корзины
            const cardContent = cloneTemplate<HTMLElement>('#card-basket');
			
			// Определить действия с товаром из карточки
            const cardActions = { onClick: () => events.emit('basket:remove', item) };

			// Создать карточку для корзины
            const card = new CardBasket(cardContent, cardActions);

			// Отрендерить карточку
            return card.render({...item, index: index + 1});
        });

	// Получить суммарную цену товаров в корзине
    const basketPrice = cart.getTotalCost();

	// Отрендерить корзину
    basket.render({ list: basketList, price: basketPrice });

	// Сделать кнопку неактивной в случае пустой корзины
    basket.buttonActive = (basketList.length !== 0);

}


/**
 * Обработчик удаления товара из корзины
 */
function onBasketRemove(product: IProduct) {

    cart.remove(product);

}


/**
 * Обработчик открытия формы заказа
 */
function onOrderOpen() {

	// Отрендерить форму заказа в модальное окно
    modal.content = formOrder.render();
	
	// Показать модальное окно
    modal.show();

}


/**
 * Обработчик изменений в форме заказа
 */
function onOrderChange(value: object) {

    buyer.setInfo({...value});   

}


/**
 * Обработчик изменений в модели данных покупателя
 */
function onBuyerChange() {

    // Получить данные из модели
    const buyerInfo = buyer.getInfo();

	// Произвести валидацию данных покупателя
    const buyerErrors = buyer.validate();
	
    formOrder.payment = buyerInfo.payment;
    formOrder.address = buyerInfo.address;

	// Выделить только вид платежа и адрес
    const orderErrors = [
        buyerErrors.payment, 
        buyerErrors.address
    ].filter(i => i);    

	// Сделать кнопку неактивной в случае наличия ошибок
    formOrder.submitActive  = orderErrors.every(i => !i);
	
	// Вывести ошибки в форму заказа
    formOrder.errorsText    = orderErrors.join('; ');

	// Выделить только электронную почту и номер телефона
    const contactsErrors = [
        buyerErrors.email,
        buyerErrors.phone
    ].filter(i => i);

    formContacts.email = buyerInfo.email;
    formContacts.phone = buyerInfo.phone;

	// Сделать кнопку неактивной в случае наличия ошибок
    formContacts.submitActive  = contactsErrors.every(i => !i);
	
	// Вывести ошибки в форму контактов
    formContacts.errorsText    = contactsErrors.join('; ');

}


/**
 * Обработчик открытия формы контактов покупателя
 */
function onContactsOpen() {
	
	// Отрендерить форму контактов в модальное окно
    modal.content = formContacts.render();
	
	// Показать модальное окно
    modal.show();

}


/**
 * Обработчик на оправку данных покупателя и корзины
 */
function onContactsSubmit() {

    // Составить запрос из данных покупателя и корзины
    const request: OrderRequest = {    
        ...buyer.getInfo(),
        total: cart.getTotalCost(),    
        items: cart.getItems().map(i => i.id)
    }

    // Отправить запрос на сервер методом POST
    api.post(request)
        .then(response => {
			// Обработка успешной отправки данных
            modal.content = success.render({
                description: `Списано ${(response as OrderSuccessResponse).total} синапсов`
            });
            modal.show();

            // Очистить данные корзины и покупателя
            cart.clear();   
            buyer.clear();
        })
        .catch(error => {
			// Обработка ошибки
            console.log('Ошибка отправки данных заказа на сервер: ', error);
        });
}


/**
 * Обработчик закрытие окна успешной отправки
 */
function onSuccessClose() {

    modal.hide();

}


// Подписаться на события
events.on('catalog:change', onCatalogChange);
events.on('card:select', onCardSelect);
events.on('basket:open', onBasketOpen);
events.on('basket:change', onBasketChange);
events.on('basket:remove', onBasketRemove);
events.on('order:open', onOrderOpen);
events.on('order:change', onOrderChange);
events.on('contacts:change', onOrderChange);
events.on('contacts:open', onContactsOpen);
events.on('contacts:submit', onContactsSubmit);
events.on('preview:change', onPreviewChange);
events.on('buyer:change', onBuyerChange)
events.on('success:close', onSuccessClose);


// Загрузить данные с сервера
api.get()
    .then(response => {
		// Обработка успешного получения данных
        products.setItems(response.items);
    })
    .catch(error => {
		// Обработка ошибки
        console.log('Ошибка при получении товаров c сервера: ', error);
    });