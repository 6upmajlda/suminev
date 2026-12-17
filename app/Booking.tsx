"use client";

import { useState } from "react";
import Logo from "./Logo";

export function BookingButton() {
  function open() {
    document.querySelector<HTMLDialogElement>("#booking")?.showModal();
  }

  return (
    <button className="button" onClick={open} aria-haspopup="dialog">
      Забронировать стол
    </button>
  );
}

export function BookingDialog() {
  const [guests, setGuests] = useState(0);
  const [time, setTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  function reset() {
    setGuests(0);
    setTime("");
    setConfirmed(false);
  }

  function goBack() {
    if (time) setTime("");
    else setGuests(0);
  }

  return (
    <dialog id="booking" aria-labelledby="booking-title" onClose={reset}>
      <div className="booking">
        <div className="booking-content">
          <div className="booking-top">
            <Logo />
            <form method="dialog"><button>Закрыть</button></form>
          </div>
          <div className="steps" aria-live="polite">
            {confirmed && (
              <>
                <p className="label">ご予約　 /　 Ваш выбор</p>
                <h2 id="booking-title">Стол выбран.</h2>
                <p>Сегодня в {time}, {guests} человека.</p>
                <a className="button" href="#top" onClick={(event) => event.currentTarget.closest("dialog")?.close()}>
                  На главную
                </a>
              </>
            )}
            {time && !confirmed && (
              <>
                <p className="label">03 / 03　 Подтверждение</p>
                <h2 id="booking-title">Ваша бронь</h2>
                <p>Проверьте детали перед подтверждением.</p>
                <dl>
                  <div><dt>Визит</dt><dd>Сегодня</dd></div>
                  <div><dt>Гости</dt><dd>{guests} человека</dd></div>
                  <div><dt>Время</dt><dd>{time}</dd></div>
                </dl>
                <button className="button" onClick={() => setConfirmed(true)}>Подтвердить бронь</button>
              </>
            )}
            {guests > 0 && !time && (
              <>
                <p className="label">02 / 03　 Время</p>
                <h2 id="booking-title">Во сколько?</h2>
                <p>Свободные столы на сегодня.</p>
                {["18:30", "20:30"].map((slot) => (
                  <button className="choice" key={slot} onClick={() => setTime(slot)}>
                    {slot} <span>Выбрать</span>
                  </button>
                ))}
              </>
            )}
            {guests === 0 && (
              <>
                <p className="label">01 / 03　 Гости</p>
                <h2 id="booking-title">Сколько гостей?</h2>
                <p>Выберите компанию для ужина сегодня.</p>
                {[2, 4].map((count) => (
                  <button className="choice" key={count} onClick={() => setGuests(count)}>
                    {count} гостя <span>Выбрать</span>
                  </button>
                ))}
              </>
            )}
            {guests > 0 && !confirmed && (
              <button className="back" onClick={goBack}>Назад</button>
            )}
          </div>
        </div>
        <div className="booking-photo" />
      </div>
    </dialog>
  );
}
