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
          image.classList.add('event-image')
          image.src = event.image_url
          image.alt = event.title
          image.loading = 'lazy'

          card.appendChild(image)
        }

        const status = document.createElement('span')
        status.classList.add('event-status')
        status.innerText = event.status_label

        const title = document.createElement('h2')
        title.innerText = event.title

        const heading = document.createElement('div')
        heading.classList.add('event-heading')

        heading.appendChild(title)

        const date = new Date(event.date).toLocaleString('ru-RU', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })

        const meta = document.createElement('p')
        meta.classList.add('event-meta')
        meta.innerText = `${event.city} · ${date}`

        const address = document.createElement('p')
        address.classList.add('event-address')
        address.innerText = event.address || ''

        const description = document.createElement('p')
        description.classList.add('event-description')
        description.innerText = event.description

        card.appendChild(heading)
        card.appendChild(meta)

        if (event.address) {
          card.appendChild(address)
        }

        card.appendChild(description)
        card.appendChild(status)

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
