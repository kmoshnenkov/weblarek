import './scss/styles.scss';

import { Products } from './components/models/Products';
import { Cart } from './components/models/Cart';
import { Buyer } from './components/models/Buyer';
import { OrderRequest } from './types';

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
const elementModal      = ensureElement<HTMLElement>('#modal-container')
const elementBasket	    = cloneTemplate<HTMLElement>('#basket');
const elementOrder      = cloneTemplate<HTMLFormElement>('#order');
const elementContacts   = cloneTemplate<HTMLFormElement>('#contacts');

const header    = new Header(elementWrapper, events);
const gallery   = new Gallery(elementWrapper, events);
const basket    = new Basket(elementBasket, events);
const modal     = new Modal(elementModal);

const formOrder 	= new FormOrder(elementOrder, events);
const formContacts 	= new FormContacts(elementContacts, events);

// СЛОЙ ПРЕЗЕНТЕРА
// ============================================================================


/**
 * Обработчик изменения каталога товаров
 */
function onCatalogChanged() {

	// Получить список карточек в галерее
    const galleryList = products.getItems()
        .map(
            (item) => {
				// Копировать шаблон карточки для каталога
                const cardContent = cloneTemplate<HTMLElement>('#card-catalog');
				
				// Определить действия с товаром из карточки
                const cardActions = { onClick: () => products.setSelected(item) };
                
				// Создать карточку для каталога
                const card = new CardCatalog(cardContent, cardActions);

				// Отрендерить карточку
                return card.render(item)
            }
        );

	// Перенести список в каталог
    gallery.catalog = galleryList;

}


/**
 * Обработчик выбора товара для просмотра
 */
function onCardSelected() {

	// Получить выбранный товар
    const product = products.getSelected();

    if (!product) return;

    // Копировать шаблон карточки для просмотра товара
    const cardContent = cloneTemplate<HTMLElement>('#card-preview');

    // Проверить если товар находится в корзине
    const isCardInBasket  = cart.contains(product);
    // Проверить если товар является бесценным
    const isCardNonPriced = product.price === null;

    // Определить действия с товаром из карточки
    const cardActions = {
        onClick: () => {
			// Либо удалить, либо добавить товар
            isCardInBasket 
				? cart.remove(product) 
				: cart.append(product);
				
			// Закрыть модальное окно
            modal.hide();
        }
    }

    // Создать карточку для просмотра товара
    const card = new CardPreview(cardContent, cardActions);
 
	// Прописать название кнопки
    const TEXT_BASKET_APPEND = 'В корзину';
    const TEXT_BASKET_REMOVE = 'Удалить из корзины';
    const TEXT_BASKET_NPRICE = 'Недоступно';
    
    card.buttonText = isCardNonPriced ? TEXT_BASKET_NPRICE 
                    : isCardInBasket ? TEXT_BASKET_REMOVE 
                    : TEXT_BASKET_APPEND;

	// Сделать кнопку неактивной в случае бесценного товара
    card.buttonActive = !isCardNonPriced;

	// Отрендерить карточку в модальное окно
    modal.content = card.render(product);
	
	// Показать модальное окно
    modal.show();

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
function onBasketChanged() {

	// Обновить счетчик товаров в корзине
    header.counter = cart.getItems().length;

	// Получить список товаров в корзине
    const basketList = cart.getItems().map(
        (item, index) => {
			// Копировать шаблон карточки для корзины
            const cardContent = cloneTemplate<HTMLElement>('#card-basket');
			
			// Определить действия с товаром из карточки
            const cardActions = { onClick: () => cart.remove(item) };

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
function onOrderChanged() {
	
	// Перенести из формы в данные покупателя
    buyer.setInfo({
        payment: formOrder.payment,
        address: formOrder.address
    });

	// Произвести валидацию данных покупателя
    const buyerErrors = buyer.validate();
	
	// Выделить только вид платежа и адрес
    const orderErrors = [
        buyerErrors.payment, 
        buyerErrors.address
    ].filter(i => i);

	// Сделать кнопку неактивной в случае наличия ошибок
    formOrder.submitActive  = orderErrors.every(i => !i);
	
	// Вывести ошибки в форму заказа
    formOrder.errorsText    = orderErrors.join('; ');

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
 * Обработчик изменений в форме контактов покупателя
 */
function onContactsChanged() {
	
	// Перенести из формы в данные покупателя
    buyer.setInfo({
        email: formContacts.email,
        phone: formContacts.phone
    });

	// Произвести валидацию данных покупателя
    const buyerErrors = buyer.validate();
	
	// Выделить только электронную почту и номер телефона
    const contactsErrors = [
        buyerErrors.email,
        buyerErrors.phone
    ].filter(i => i);

	// Сделать кнопку неактивной в случае наличия ошибок
    formContacts.submitActive  = contactsErrors.every(i => !i);
	
	// Вывести ошибки в форму контактов
    formContacts.errorsText    = contactsErrors.join('; ');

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
            console.log(response);
        })
        .catch(error => {
			// Обработка ошибки
            throw Error('Ошибка отправки данных заказа на сервер: ', error)
        })

    // Очистить данные корзины и покупателя
    cart.clear();    
    buyer.clear();

    // Закрыть модальное окно
    modal.hide();

}

// Подписаться на события
events.on('catalog:changed', onCatalogChanged);
events.on('catalog:selected', onCardSelected);
events.on('basket:open', onBasketOpen);
events.on('basket:changed', onBasketChanged);
events.on('order:open', onOrderOpen);
events.on('order:changed', onOrderChanged);
events.on('contacts:open', onContactsOpen);
events.on('contacts:changed', onContactsChanged);
events.on('contacts:submit', onContactsSubmit);


// Загрузить данные с сервера
api.get()
    .then(response => {
		// Обработка успешного получения данных
        products.setItems(response.items);
    })
    .catch(error => {
		// Обработка ошибки
        throw Error('Ошибка при получении товаров c сервера: ', error)
    });