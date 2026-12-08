(() => {
  const basic = {
    votes: [54, 36, 25, 14],
    selected: 1,
    count: 129
  };
  const premium = {
    votes: [60, 29, 23, 15],
    selected: null,
    count: 127,
    revealed: false
  };

  function percentages(votes) {
    const total = votes.reduce((sum, value) => sum + value, 0);
    const raw = votes.map(value => total ? value / total * 100 : 0);
    const rounded = raw.map(Math.floor);
    let remaining = 100 - rounded.reduce((sum, value) => sum + value, 0);
    const order = raw.map((value, index) => ({index, fraction:value - rounded[index]}))
      .sort((a,b) => b.fraction - a.fraction);
    for (let i = 0; i < remaining; i++) rounded[order[i].index]++;
    return rounded;
  }

  function renderBasic() {
    const card = document.getElementById("basic-poll");
    const values = percentages(basic.votes);
    card.querySelector(".vote-count").textContent = basic.count;
    card.querySelectorAll(".basic-option").forEach((button, index) => {
      const selected = basic.selected === index;
      button.classList.toggle("selected", selected);
      button.querySelector(".percent").textContent = `${values[index]}%`;
      button.querySelector(".bar i").style.width = `${values[index]}%`;
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function renderPremium() {
    const card = document.getElementById("premium-poll");
    const values = percentages(premium.votes);
    card.classList.toggle("show-results", premium.revealed);
    card.querySelector(".vote-count").textContent = premium.count;
    card.querySelectorAll(".premium-option").forEach((button, index) => {
      const selected = premium.selected === index;
      button.classList.toggle("selected", selected);
      button.querySelector(".percent").textContent = `${values[index]}%`;
      button.style.setProperty("--result", `${values[index]}%`);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  document.querySelectorAll("#basic-poll .basic-option").forEach(button => {
    button.addEventListener("click", () => {
      const next = Number(button.dataset.option);
      if (basic.selected !== next) {
        basic.votes[basic.selected] = Math.max(0, basic.votes[basic.selected] - 1);
        basic.votes[next]++;
        basic.selected = next;
        basic.count++;
      }
      renderBasic();
    });
  });

  document.querySelectorAll("#premium-poll .premium-option").forEach(button => {
    button.addEventListener("click", () => {
      const next = Number(button.dataset.option);
      if (premium.selected !== next) {
        if (premium.selected !== null) {
          premium.votes[premium.selected] = Math.max(0, premium.votes[premium.selected] - 1);
        }
        premium.votes[next]++;
        premium.selected = next;
        premium.count++;
      }
      premium.revealed = true;
      renderPremium();
    });
  });

  renderBasic();
  renderPremium();
})();
