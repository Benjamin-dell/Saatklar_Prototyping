import { mount } from 'svelte';
import Review from './Review.svelte';
import New from './New.svelte';
import catalog from './catalog.json';
import { plantCategory } from './plant-categories.ts';
import { phases, validAppointment } from './calendar.ts';
import './app.css';

const key = 'review.717a0247';
const state = JSON.parse(sessionStorage.getItem(key) || '{"plants":[],"entries":[]}');
const save = () => sessionStorage.setItem(key, JSON.stringify(state));
const plants = catalog.map(p => ({
  ...p, _id: p.slug, yieldSlug: p.slug, category: plantCategory(p.category, p.slug),
  balconySuitable: p.balcony?.suitable, minimumContainerLiters: p.balcony?.minimumContainerLiters
})).concat(state.plants);
export const page = { url: new URL(location.href) };
export function goto(path) {
  history.replaceState(null, '', '.' + path);
  page.url = new URL(location.href);
}
export function afterNavigate(callback) {
  window.addEventListener('popstate', () => {
    const from = { url: page.url };
    page.url = new URL(location.href);
    callback({ from, to: page });
  });
}
export function invalidateAll() { location.reload(); }

export function localRequest(path, options = {}) {
  const fail = message => Response.json({ message }, { status: 400 });
  if (path.startsWith('/api/plants/') && options.method === 'DELETE') {
    const id = decodeURIComponent(path.split('/').pop());
    state.plants = state.plants.filter(p => p._id !== id);
    save();
    return Response.json({ message: 'Die Pflanze wurde gelöscht.' });
  }
  if (path !== '/api/calendar') throw Error('Unbekannte Archivfunktion');
  if (options.body) {
    const { action, id, entry, plantId, completed } = JSON.parse(options.body);
    const current = state.entries.find(e => e.id === id);
    if (action === 'save' && validAppointment(entry)) {
      if (state.entries.some(e => e.id !== id && e.plantId === entry.plantId &&
        e.date === entry.date && e.activity === entry.activity)) return fail('Dieser Termin ist bereits im Kalender gespeichert.');
      if (current) Object.assign(current, entry);
      else state.entries.push({ ...entry, id: crypto.randomUUID(), completed: false });
    } else if (action === 'complete' && current) current.completed = completed;
    else if (action === 'removePlant') state.entries = state.entries.filter(e => e.plantId !== plantId);
    else if (action === 'remove') state.entries = state.entries.filter(e => e.id !== id);
    else return fail('Ungültiger Termin.');
    save();
  }
  return Response.json({ entries: state.entries });
}

export function enhance(form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = new FormData(form);
    const plant = Object.fromEntries(values);
    plant.name = plant.name.trim();
    if (!plant.name || plants.some(p => p.name.toLowerCase() === plant.name.toLowerCase())) {
      alert('Bitte wähle einen eindeutigen Pflanzennamen.');
      return;
    }
    for (const {field} of phases) plant[field] = values.getAll(field).map(Number);
    state.plants.push({ ...plant, _id: crypto.randomUUID(), canDelete: true,
      balconySuitable: plant.balcony === 'yes', minimumContainerLiters: Number(plant.liters) || undefined });
    save();
    location.assign('./?view=plants&added=1');
  });
}

const target = document.querySelector('#app');
if (page.url.searchParams.has('new')) mount(New, { target, props: { form: null } });
else mount(Review, { target, props: { data: { plants } } });
