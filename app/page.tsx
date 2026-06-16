"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const products = [
  {
    name: "Клубничный мармелад",
    price: "250 ₽",
    image: "/marmeladnaya-bukhta/strawberry.png",
  },
  {
    name: "Лимонный мармелад",
    price: "220 ₽",
    image: "/marmeladnaya-bukhta/lemon.png",
  },
  {
    name: "Яблочный мармелад",
    price: "230 ₽",
    image: "/marmeladnaya-bukhta/apple.png",
  },
  {
    name: "Подарочный набор",
    price: "790 ₽",
    image: "/marmeladnaya-bukhta/gift-box.png",
  },

  ];

  function openOrder(product: string) {
    setSelectedProduct(product);
    setIsOpen(true);
  }

  return (
    <main className="min-h-screen bg-orange-50 text-slate-900">
      <header className="fixed left-0 top-0 z-50 w-full bg-pink-500 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold">🍬 Мармеладная Бухта</h1>

          <nav className="hidden gap-8 font-semibold md:flex">
            <a href="#home">Главная</a>
            <a href="#about">О нас</a>
            <a href="#catalog">Каталог</a>
            <a href="#reviews">Отзывы</a>
            <a href="#contacts">Контакты</a>
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="bg-gradient-to-r from-pink-200 to-orange-200 px-6 pb-24 pt-32 text-center"
      >
        <div className="mx-auto max-w-7xl">
          <Image
            src="/marmeladnaya-bukhta/hero.png"
            alt="Мармеладная Бухта"
            width={1400}
            height={700}
            className="mx-auto rounded-3xl shadow-2xl"
            priority
          />

          <a
            href="#catalog"
            className="mt-10 inline-block rounded-xl bg-pink-500 px-8 py-4 text-xl text-white transition hover:scale-105 hover:bg-pink-600"
          >
            Смотреть каталог
          </a>
        </div>
      </section>

      <section id="about" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-10 text-5xl font-bold">О магазине</h2>

          <p className="text-xl leading-9">
            Интернет-магазин «Мармеладная Бухта» предлагает широкий выбор
            натурального мармелада, сладких подарочных наборов и вкуснейших
            десертов. Мы используем качественные ингредиенты и заботимся о
            каждом клиенте.
          </p>
        </div>
      </section>

      <section id="catalog" className="bg-orange-100 px-6 py-24">
        <h2 className="mb-16 text-center text-5xl font-bold">
          Каталог товаров
        </h2>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
          {products.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white p-6 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={300}
                height={300}
                className="mx-auto mb-5 h-56 w-full rounded-xl object-cover"
              />

              <h3 className="text-2xl font-bold">{item.name}</h3>

              <p className="mt-3 text-xl font-semibold text-pink-600">
                {item.price}
              </p>

              <button
                onClick={() => openOrder(item.name)}
                className="mt-6 rounded-xl bg-pink-500 px-5 py-3 text-white hover:bg-pink-600"
              >
                Заказать
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <h2 className="mb-16 text-center text-5xl font-bold">
          Почему выбирают нас
        </h2>

        <div className="mx-auto grid max-w-6xl gap-8 text-center text-xl font-semibold md:grid-cols-4">
          <div className="rounded-2xl bg-orange-50 p-8 shadow">
            🚚 Быстрая доставка
          </div>

          <div className="rounded-2xl bg-orange-50 p-8 shadow">
            🍬 Натуральные ингредиенты
          </div>

          <div className="rounded-2xl bg-orange-50 p-8 shadow">
            🎁 Подарочная упаковка
          </div>

          <div className="rounded-2xl bg-orange-50 p-8 shadow">
            ⭐ Более 1000 клиентов
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-orange-100 px-6 py-24">
        <h2 className="mb-16 text-center text-5xl font-bold">
          Отзывы покупателей
        </h2>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <p className="italic">“Очень вкусный мармелад, дети в восторге!”</p>
            <h4 className="mt-4 font-bold">Анна</h4>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <p className="italic">“Подарочный набор выглядит красиво и ярко.”</p>
            <h4 className="mt-4 font-bold">Мария</h4>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <p className="italic">“Заказ пришёл быстро, всё свежее и вкусное.”</p>
            <h4 className="mt-4 font-bold">Алексей</h4>
          </div>
        </div>
      </section>

      <section id="contacts" className="bg-pink-600 px-6 py-24 text-white">
        <div className="text-center">
          <h2 className="mb-8 text-5xl font-bold">Контакты</h2>
          <p>Email: info@marmelad.ru</p>
          <p className="mt-2">Телефон: +7 (999) 555-55-55</p>
          <p className="mt-2">г. Кызыл</p>
        </div>
      </section>

      <footer className="bg-slate-950 py-8 text-center text-white">
        © 2026 Интернет-магазин «Мармеладная Бухта»
      </footer>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5">
          <div className="relative w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-5 top-4 text-3xl font-bold text-gray-500 hover:text-black"
            >
              ×
            </button>

            <h2 className="mb-8 text-center text-3xl font-bold">
              Оформление заказа
            </h2>

            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Спасибо за заказ! Мы свяжемся с вами в ближайшее время.");
                setIsOpen(false);
              }}
            >
              <input
                required
                type="text"
                placeholder="Ваше имя"
                className="rounded-xl border p-4"
              />

              <input
                required
                type="tel"
                placeholder="Телефон"
                className="rounded-xl border p-4"
              />

              <select
                required
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="rounded-xl border p-4"
              >
                <option value="">Выберите товар</option>
                {products.map((item) => (
                  <option key={item.name}>{item.name}</option>
                ))}
              </select>

              <input
                required
                type="number"
                min="1"
                placeholder="Количество"
                className="rounded-xl border p-4"
              />

              <textarea
                placeholder="Комментарий к заказу"
                rows={4}
                className="rounded-xl border p-4"
              />

              <button
                type="submit"
                className="rounded-xl bg-pink-500 py-4 text-lg font-bold text-white hover:bg-pink-600"
              >
                Отправить заказ
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}