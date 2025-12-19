const nav = document.querySelector('.header__nav');
const toggleBtn = document.querySelector('.header__toggle')

toggleBtn.addEventListener('click', () => {
  nav.classList.toggle('active')
})

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  let toScrollY = scrollY

  if (toScrollY > 0) {
    header.classList.add('active')
  } else {
    header.classList.remove('active')
  }

  console.log(toScrollY)
})