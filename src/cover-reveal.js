// Interactive "funding reveal" for the sample cover.
//
// The page works without JavaScript: the cover renders at a fixed split and
// the controls stay hidden. This script wires up the slider and button, then
// un-hides them (progressive enhancement).

const INITIAL_PERCENT = 68

const cover = document.querySelector('.cover')
const slider = cover.querySelector('input[type="range"]')
const divider = cover.querySelector('.divider')
const button = document.querySelector('.reveal-button')
const buttonLabel = button.querySelector('span')
const hint = document.getElementById('hint')
const status = document.querySelector('[role="status"]')

const COPY = {
  idle: 'Drag the line to see the artwork develop.',
  complete: 'Greenlit! The sample has reached its goal.',
  reset: 'Cover preview reset.',
}

/**
 * Render the cover at a given funding percentage.
 * @param {number} percent  0–100
 * @param {{ animate?: boolean }} [options]  animate when triggered by the button
 */
function render(percent, { animate = false } = {}) {
  const complete = percent === 100

  cover.classList.toggle('playing', animate)
  cover.classList.toggle('complete', complete)
  cover.style.setProperty('--split', `${percent}%`)

  slider.value = percent
  slider.setAttribute('aria-valuetext', `${percent}% in colour`)

  buttonLabel.textContent = complete ? 'Reset preview' : 'Try the reveal'
  button.classList.toggle('reset', complete)
  hint.textContent = complete ? COPY.complete : COPY.idle

  // Announce button-driven changes to screen readers; dragging is announced
  // by the slider itself via aria-valuetext.
  if (animate || complete) status.textContent = complete ? COPY.complete : COPY.reset
}

slider.addEventListener('input', () => render(slider.valueAsNumber))

// Cancel any in-flight animation as soon as the user grabs the slider.
slider.addEventListener('pointerdown', () => cover.classList.remove('playing'))

button.addEventListener('click', () => {
  const next = slider.valueAsNumber === 100 ? INITIAL_PERCENT : 100
  render(next, { animate: true })
})

render(INITIAL_PERCENT)

for (const el of [slider, divider, button]) el.hidden = false
