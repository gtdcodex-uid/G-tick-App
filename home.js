const tabContent ={
    calendar:{
        title:"Efficient Calendar Views",
        points:['✔ Yearly View helps map out your year with clarity.','✔ Monthly View provides a clear overview.','✔ Weekly View highlights busy and free time blocks.',
            '✔ Agenda View ensures tasks are executed in order.','✔ Multi-Day View enables dynamic adjustments.','✔ Multi-Week View lets you easily adjust your schedule across weeks.'
        ]
    },
    split:{
        title:"Task and Calendar, Side by Side",
        points:['✔ See both in one view, no more switching back and forth.','✔ Drag to schedule tasks or organize them across lists effortlessly.',
            '✔ List-first when turning your to-dos into a structured schedule.','✔ Calendar-first when spotting open time slots to fill with tasks.'
        ]
    },
    sticky:{
        title:'Desktop Sticky Notes',
        points:['✔ Pin it to your desktop, and never forget a task.','✔ Neatly organize your sticky notes with one click.',
            '✔ Shortcut keys enable instant capturing of ideas.','✔ Choose from a variety of colors.']
    }
}
let activeTab = 'calendar'
const toggle = document.querySelector('#toggle-menu')
const tabHeaders = document.querySelector('.powerful-features-card-headers');
const tabTitle = document.querySelector('#tab-title');
const tabPoints = document.querySelector('#tab-points');
const slider = document.querySelector('.recommended-slider');
const prev = document.querySelector('#slide-prev');
const next = document.querySelector('#slide-next');
const toggleMenu = document.querySelector('#toggle-menu');
const navLinks = document.querySelector('.nav-links');



function setMenu(open) {
  navLinks.classList.toggle('show', open);
  toggleMenu.classList.toggle('open', open);
  toggleMenu.setAttribute('aria-expanded', open);
}

toggleMenu.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('show'));
});

navLinks.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
next.addEventListener("click", () => {
  slider.scrollBy({ left: slider.clientWidth * 0.85, behavior: "smooth" });
});
prev.addEventListener("click", () => {
  slider.scrollBy({ left: -slider.clientWidth * 0.85, behavior: "smooth" });
});

 
function renderTabs() {
  tabTitle.textContent = tabContent[activeTab].title;
  tabPoints.innerHTML = "";


   tabContent[activeTab].points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    tabPoints.appendChild(li);
  });

    document.querySelectorAll('.card-headers').forEach((header) => {
    header.classList.toggle("active", header.dataset.tab === activeTab);
  });
}
 
tabHeaders.addEventListener("click", (e) => {
  const header = e.target.closest('.card-headers');
  if (!header) return;
  activeTab = header.dataset.tab;
  renderTabs();
});
renderTabs()