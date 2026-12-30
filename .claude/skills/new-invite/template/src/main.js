const el = document.getElementById('countdown')
const days = Math.ceil((new Date(el.dataset.date) - Date.now()) / 86400000)
if (days > 0) {
  el.textContent = `${days.toLocaleString(document.documentElement.lang)} ${el.dataset.unit}`
  el.hidden = false
}
