export function levelPicker(
  name: string,
  level: number,
  count: number,
  select: (i: number) => void,
  cancel: () => void,
  titles?: string[],
) {
  const picker = document.createElement("dialog");
  picker.className = "ponds";
  picker.innerHTML =
    '<form method="dialog"><button aria-label="Close">×</button></form><strong></strong><section></section>';
  picker.querySelector("strong")!.textContent =
    "Choose a " + name.toLowerCase();
  if (titles) picker.classList.add("trips");
  if (count === 8)
    picker.querySelector("section")!.style.gridTemplateColumns =
      "repeat(4,1fr)";
  for (let i = 0; i < count; i++) {
    const button = document.createElement("button");
    button.textContent = titles?.[i] ?? String(i + 1);
    if (i === level) button.setAttribute("aria-current", "true");
    button.onclick = () => select(i);
    picker.querySelector("section")!.append(button);
  }
  document.body.append(picker);
  const choose = document.createElement("button");
  choose.className = "choose";
  choose.textContent = name + " " + (level + 1) + " ▾";
  choose.onclick = () => {
    cancel();
    picker.showModal();
  };
  document.body.append(choose);
  return {
    get open() {
      return picker.open;
    },
    remove() {
      picker.remove();
      choose.remove();
    },
  };
}
