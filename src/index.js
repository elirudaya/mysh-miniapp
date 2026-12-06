import './index.css'

function fetchAndShowEvents() {
  const events = document.querySelector('.events')
  const url = events.dataset.url

  events.innerHTML = ''

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка запроса')
      }

      return response.json()
    })
    .then((data) => {
      if (data.length === 0) {
        events.innerText = 'Пока нет мероприятий'
      }

      data.forEach((event) => {
        const card = document.createElement('article')
        card.classList.add('event-card')

        if (event.image_url) {
          const image = document.createElement('img')
          image.src = event.image_url
          image.alt = event.title

          card.appendChild(image)
        }

        const title = document.createElement('h2')
        title.innerText = event.title

        const city = document.createElement('p')
        city.innerText = event.city

        const date = document.createElement('p')
        date.innerText = new Date(event.date).toLocaleString('ru-RU')

        const address = document.createElement('p')
        address.innerText = event.address

        const description = document.createElement('p')
        description.innerText = event.description

        card.appendChild(title)
        card.appendChild(city)
        card.appendChild(date)
        card.appendChild(address)
        card.appendChild(description)

        events.appendChild(card)
      })
    })
    .catch(() => {
      events.innerText = 'Не удалось загрузить мероприятия'
    })
}

document.addEventListener('DOMContentLoaded', () => {
  const bodyClass = document.body.classList[0]

  if (
    bodyClass == 'index' ||
    bodyClass == 'events-page' ||
    bodyClass == 'past-page'
  ) {
    fetchAndShowEvents()
  }
})
