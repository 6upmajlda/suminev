import { BookingButton, BookingDialog } from "./Booking";
import Logo from "./Logo";
import { categories, teas } from "./menu";

function DishList({ dishes }: { dishes: string[][] }) {
  return (
    <ul className="dishes">
      {dishes.map(([name, description, price]) => (
        <li key={name}>
          <span>{name}</span>
          <strong>{price}</strong>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <header id="top">
        <a href="#top" aria-label="SUMI, в начало"><Logo /></a>
        <nav aria-label="Основное меню">
          <a href="#menu">Меню</a>
          <a href="#about">О ресторане</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <BookingButton />
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="label">Робата-бар　 /　 Москва</p>
            <h1>Японская <em>кухня у огня.</em></h1>
            <p className="description">
              Рыба, овощи и якитори с робаты. Готовим на углях у открытой стойки<span> и подаём прямо с огня</span>.
            </p>
            <div className="actions">
              <BookingButton />
              <a href="#menu">Смотреть меню</a>
            </div>
          </div>
          <figure>
            <img src="/yakitori.png" alt="Румяные шпажки якитори над углями" />
            <figcaption className="label">炉端焼き　 /　 Якитори на углях <span>SUMI　炭</span></figcaption>
          </figure>
        </section>

        <section id="menu">
          <p className="label">お品書き　 /　 Меню</p>
          <h2>Меню кухни</h2>
          <nav aria-label="Категории блюд">
            {categories.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
          <div className="categories">
            {categories.map(({ id, title, japanese, dishes }) => (
              <article key={id} id={id}>
                <h3>{title} <span lang="ja">{japanese}</span></h3>
                <DishList dishes={dishes} />
                <a href="#menu">К категориям ↑</a>
              </article>
            ))}
          </div>
        </section>

        <section className="dinner">
          <div>
            <p className="label">二人前　 /　 Сет для двоих</p>
            <h2>Ужин на двоих</h2>
          </div>
          <img src="/dinner.png" alt="Баклажан насу дэнгаку с кунжутом и зеленью" loading="lazy" />
          <div>
            <p className="description"><span>Четыре подачи в стол</span><span>.</span> Начнём с татаки, затем подадим шпажки и баклажан прямо с углей.</p>
            <ul>
              <li>Татаки из тунца</li>
              <li>Нэгима и насу дэнгаку</li>
              <li>Яки онигири</li>
              <li>Дайфуку с клубникой</li>
            </ul>
            <p className="price">3 200 ₽ <span className="label">На двоих</span></p>
          </div>
        </section>

        <section id="about">
          <div>
            <p className="label">店内　 /　 О ресторане</p>
            <h2>У стойки<br />робата-бара</h2>
            <p className="description">Суми по-японски значит «уголь». У нашей стойки видно, как повар переворачивает шпажки и кистью наносит последний слой тарэ.</p>
          </div>
          <img src="/bar.png" alt="Деревянная стойка робата-бара SUMI" loading="lazy" />
        </section>

        <section className="tea">
          <div>
            <p className="label">日本茶　 /　 Напитки</p>
            <h2>Японский чай</h2>
            <p className="description">Завариваем в кюсу — японском чайнике с боковой ручкой. Объём — 400 мл.</p>
          </div>
          <DishList dishes={teas} />
        </section>

        <section className="reserve">
          <div>
            <p className="label">ご予約　 /　 Бронирование</p>
            <h2>Стол у огня</h2>
            <p>Выберите число гостей и время ужина.</p>
          </div>
          <BookingButton />
        </section>
      </main>

      <footer id="contacts">
        <div>
          <p className="label">アクセス　 /　 Контакты</p>
          <h2>Как нас найти</h2>
        </div>
        <div>
          <p className="label">Адрес</p>
          <a href="https://yandex.ru/maps/?text=Москва%2C+Литейный+пер.%2C+8">Москва, Литейный пер., 8</a>
        </div>
        <div>
          <p className="label">Часы работы</p>
          <p>Ежедневно, 17:00–23:00</p>
        </div>
        <a className="label" href="#top">SUMI　炭　 /　 Робата-бар</a>
      </footer>
      <BookingDialog />
    </>
  );
}
