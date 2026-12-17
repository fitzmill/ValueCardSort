const $ = selector => document.querySelector(selector);
const deck = $("#deck");
const piles = [...document.querySelectorAll(".pile")];
const editor = $("#editor");
const placement = $("#placement");
const storageKey = "personal-values-v1";
const categories = ["Unsorted", ...piles.map(pile => pile.previousElementSibling.textContent.trim())];
categories.slice(1).forEach((label, i) => placement.add(new Option(label, i + 1)));

function freshDeck() {
  return values.map((_, id) => ({ id, zone: 0, comment: "" }));
}

function storageError(message) {
  $("#storage").textContent = message;
  $("#storage").classList.add("error");
}

function load() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return freshDeck();
    const cards = JSON.parse(saved);
    if (Array.isArray(cards) && cards.length >= values.length &&
        new Set(cards.map(card => card.id)).size === cards.length &&
        cards.every(card => Number.isInteger(card.id) && card.id >= 0 && card.id < cards.length &&
          (card.id < values.length || typeof card.name === "string") &&
          Number.isInteger(card.zone) && categories[card.zone] && typeof card.comment === "string")) {
      return cards;
    }
    storageError("Could not read the saved sort. Reset to enable saving.");
  } catch (error) {
    storageError(`Could not load this sort (${error.name}). Export to keep your work.`);
  }
  return freshDeck();
}

let cards = load();
let page = 0;
let pageSize = visibleCount();
let editing;

function save() {
  if (!$("#storage").classList.contains("error")) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cards));
    } catch (error) {
      storageError(`Not saved (${error.name}). Export to keep your work.`);
    }
  }
  render();
}

function visibleCount() {
  return Number(getComputedStyle(document.documentElement).getPropertyValue("--shown"));
}

function info(card) {
  return values[card.id] ?? [card.name, "", "star"];
}

function renderCard(card) {
  const [name, description, art] = info(card);
  const item = $("#card-template").content.firstElementChild.cloneNode(true);
  item.dataset.id = card.id;
  item.querySelector(".name").textContent = name;
  item.querySelector(".detail").textContent = card.zone ? card.comment : description;
  item.querySelector(".art").innerHTML = illustration(art);
  const button = item.querySelector(".comment");
  button.classList.toggle("filled", Boolean(card.comment));
  button.title = `${card.comment ? "Edit" : "Add"} comment for ${name}`;
  button.setAttribute("aria-label", button.title);
  return item;
}

function render() {
  const unsorted = cards.filter(card => !card.zone);
  const pages = Math.ceil(unsorted.length / pageSize);
  page = Math.max(0, Math.min(page, pages - 1));
  $("#remaining").textContent = unsorted.length;
  $("#page").textContent = pages ? `${page + 1} / ${pages}` : "0 / 0";
  $("#back").disabled = !page;
  $("#forward").disabled = page + 1 >= pages;
  $("#shuffle").disabled = unsorted.length < 2;
  const sorted = cards.length - unsorted.length;
  $("#status").textContent = `${sorted} of ${cards.length} sorted`;
  $("progress").max = cards.length;
  $("progress").value = sorted;
  deck.replaceChildren(...unsorted.slice(page * pageSize, (page + 1) * pageSize).map(renderCard));
  if (!pages) {
    deck.innerHTML = `<div class="complete"><span class="art">${illustration("trophy")}</span>
      <h2>All cards sorted</h2><p>Review your choices below or export your results.</p></div>`;
  }
  piles.forEach((pile, i) => {
    const group = cards.filter(card => card.zone === i + 1);
    pile.parentElement.querySelector(".count").textContent = group.length;
    pile.replaceChildren(...group.map(renderCard));
    if (!group.length) {
      pile.innerHTML = `<div class="empty"><svg aria-hidden="true"><use href="#empty"/></svg>Drop cards here</div>`;
    }
  });
}

function move(card, zone) {
  if (zone !== card.zone) {
    cards.splice(cards.indexOf(card), 1);
    card.zone = zone;
    cards.unshift(card);
    if (!zone) page = 0;
    else piles[zone - 1].scrollTop = 0;
  }
  save();
}

function openCard(card, comment = false) {
  editing = card;
  const [name, description, art] = card ? info(card) : ["Add value", "", "star"];
  $("#editor .art").innerHTML = illustration(art);
  $("#title").textContent = name;
  $("#definition").textContent = description;
  $("#custom").hidden = $("#name").disabled = Boolean(card);
  $("#name").value = "";
  placement.value = card?.zone ?? 0;
  $("#note").value = card?.comment ?? "";
  editor.showModal();
  (comment ? $("#note") : card ? placement : $("#name")).focus();
}

$("#editor form").onsubmit = event => {
  event.preventDefault();
  if (!editing) {
    editing = { id: cards.length, name: $("#name").value.trim(), zone: 0 };
    cards.unshift(editing);
    if (placement.value === "0") page = 0;
  }
  editing.comment = $("#note").value.trim();
  editor.close();
  move(editing, Number(placement.value));
  const item = $(`[data-id="${editing.id}"]`) ?? deck.querySelector(".card");
  (item?.querySelector(".card-body") ?? $("#add")).focus({ preventScroll: true });
};

const board = $("main");
board.addEventListener("click", event => {
  const item = event.target.closest(".card");
  if (item) openCard(cards.find(card => card.id === Number(item.dataset.id)), Boolean(event.target.closest(".comment")));
});

// Pointer capture keeps a drag active across columns, including on touch screens.
let drag;
function updateTarget() {
  const zone = document.elementFromPoint(drag.x, drag.y)?.closest("[data-zone]");
  drag.target?.classList.remove("over");
  drag.target = zone && Number(zone.dataset.zone) !== drag.card.zone ? zone : null;
  drag.target?.classList.add("over");
}

function scrollAtEdge() {
  const dy = drag.y < 52 ? -12 : drag.y > innerHeight - 52 ? 12 : 0;
  if (dy) {
    window.scrollBy(0, dy);
    updateTarget();
  }
  drag.frame = requestAnimationFrame(scrollAtEdge);
}

board.addEventListener("pointerdown", event => {
  const item = event.target.closest(".card");
  if (!item || event.button !== 0 || !event.isPrimary || event.target.closest(".comment")) return;
  drag = {
    item, id: event.pointerId, x: event.clientX, y: event.clientY,
    card: cards.find(card => card.id === Number(item.dataset.id)),
  };
});

window.addEventListener("pointermove", event => {
  if (!drag || drag.id !== event.pointerId) return;
  const { clientX: x, clientY: y } = event;
  if (!drag.ghost) {
    if (Math.hypot(x - drag.x, y - drag.y) < 6) return;
    board.setPointerCapture(drag.id);
    const rect = drag.item.getBoundingClientRect();
    drag.dx = drag.x - rect.left;
    drag.dy = drag.y - rect.top;
    const ghost = document.createElement("div");
    ghost.className = drag.card.zone ? "floating pile" : "floating";
    ghost.inert = true;
    ghost.style.width = `${rect.width}px`;
    const copy = drag.item.cloneNode(true);
    copy.style.height = `${rect.height}px`;
    ghost.append(copy);
    document.body.append(ghost);
    drag.ghost = ghost;
    drag.item.classList.add("drag-source");
    document.body.classList.add("dragging");
    drag.frame = requestAnimationFrame(scrollAtEdge);
  }
  drag.x = x;
  drag.y = y;
  drag.ghost.style.left = `${x - drag.dx}px`;
  drag.ghost.style.top = `${y - drag.dy}px`;
  updateTarget();
});

function endDrag(event) {
  if (!drag || (event.pointerId !== undefined && drag.id !== event.pointerId)) return;
  if (drag.ghost) {
    cancelAnimationFrame(drag.frame);
    drag.ghost.remove();
    drag.item.classList.remove("drag-source");
    document.body.classList.remove("dragging");
    drag.target?.classList.remove("over");
    if (event.type === "pointerup" && drag.target) move(drag.card, Number(drag.target.dataset.zone));
  }
  drag = null;
}
window.addEventListener("pointerup", endDrag);
window.addEventListener("pointercancel", endDrag);
window.addEventListener("blur", endDrag);
window.addEventListener("keydown", event => {
  if (event.key === "Escape") endDrag(event);
});

$("#back").onclick = () => { page--; render(); };
$("#forward").onclick = () => { page++; render(); };
$("#add").onclick = () => openCard(null);
$("#shuffle").onclick = () => {
  const unsorted = cards.filter(card => !card.zone);
  for (let i = unsorted.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [unsorted[i], unsorted[j]] = [unsorted[j], unsorted[i]];
  }
  cards = [...unsorted, ...cards.filter(card => card.zone)];
  page = 0;
  save();
};
$("#instructions").onclick = () => $("#how").showModal();
$("#reset").onclick = () => $("#confirm").showModal();
$("#clear").onclick = () => {
  $("#confirm").close();
  cards = freshDeck();
  page = 0;
  if ($("#storage").classList.contains("error")) {
    $("#storage").classList.remove("error");
    $("#storage").textContent = "Saved in this browser";
  }
  save();
};
document.querySelectorAll(".close, .cancel").forEach(button => {
  button.onclick = () => button.closest("dialog").close();
});
function renderReport() {
  const report = $("#report");
  const heading = document.createElement("div");
  heading.className = "report-heading";
  heading.append($(".brand").cloneNode(true));
  const date = new Date().toLocaleDateString("en-US", { dateStyle: "long" });
  const sorted = cards.filter(card => card.zone);
  heading.append(`${date}  ·  ${sorted.length} of ${cards.length} sorted`);
  report.replaceChildren(heading);
  if (sorted.length < cards.length) {
    const notice = document.createElement("p");
    notice.textContent = "Unsorted cards and their comments are not included.";
    report.append(notice);
  }

  piles.forEach((pile, index) => {
    const zone = index + 1;
    const group = sorted.filter(card => card.zone === zone);
    const table = $("#report-table").content.firstElementChild.cloneNode(true);
    table.dataset.zone = zone;
    const count = document.createElement("span");
    count.textContent = `${group.length} ${group.length === 1 ? "value" : "values"}`;
    table.querySelector("h2").append(pile.previousElementSibling.querySelector("svg").cloneNode(true), categories[zone], count);
    const body = table.tBodies[0];
    for (const card of group) {
      const [name, description, art] = info(card);
      const row = body.insertRow();
      row.insertCell().innerHTML = illustration(art);
      const title = document.createElement("strong");
      title.textContent = name;
      row.insertCell().append(title, description);
      row.insertCell().textContent = card.comment;
    }
    if (!group.length) {
      const empty = body.insertRow().insertCell();
      empty.colSpan = 3;
      empty.textContent = "No cards placed here.";
    }
    report.append(table);
  });
}

let boardScroll;
$("#export").onclick = () => {
  boardScroll = window.scrollY;
  renderReport();
  document.body.classList.add("previewing");
  window.scrollTo(0, 0);
  $("#print").focus({ preventScroll: true });
};
$("#print").onclick = () => window.print();
$("#return").onclick = () => {
  document.body.classList.remove("previewing");
  $("#report").replaceChildren();
  window.scrollTo(0, boardScroll);
  $("#export").focus({ preventScroll: true });
};
window.addEventListener("beforeprint", renderReport);
window.addEventListener("afterprint", () => {
  if (!document.body.classList.contains("previewing")) $("#report").replaceChildren();
});
window.addEventListener("resize", () => {
  const size = visibleCount();
  if (size !== pageSize) {
    page = Math.floor(page * pageSize / size);
    pageSize = size;
    render();
  }
});
render();
