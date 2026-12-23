
// Mobile Navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });
}


// Job Category Tabs
const jobTabs = document.querySelectorAll("#jobTabs .nav-link");
const jobItems = document.querySelectorAll("#jobGrid .job-item");

jobTabs.forEach((tab) => {

  tab.addEventListener("click", () => {

    // Active tab
    jobTabs.forEach((item) => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

    // Selected category
    const filter = tab.dataset.filter;

    // Filter job cards
    jobItems.forEach((job) => {

      const category = job.dataset.category;

      job.hidden = !(filter === "all" || category === filter);

    });

  });

});


// Job Search
const jobSearch = document.querySelector("#job-search");

if (jobSearch) {
  jobSearch.addEventListener("submit", (event) => {

    event.preventDefault();

    const keyword = event.currentTarget
      .querySelector('input[type="search"]').value.trim();

    const location = event.currentTarget
      .querySelector('input[type="text"]').value.trim();

    const message = [keyword, location].filter(Boolean).join(" · ");

    document.querySelector("#jobs").scrollIntoView({
      behavior: "smooth"
    });

    if (message) {
      const headingText = document.querySelector(
        "#jobs .section-heading p"
      );

      if (headingText) {
        headingText.textContent =
          `Showing opportunities matching: ${message}`;
      }
    }

  });
}


const jobTabButtons = document.querySelectorAll("#jobTabs .nav-link");
const jobCards = document.querySelectorAll(".job-item");
const noJobsMessage = document.getElementById("noJobs");

jobTabButtons.forEach(tab => {

    tab.addEventListener("click", function () {

        jobTabButtons.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        const selectedCategory = this.dataset.filter;
        let visibleJobs = 0;

        jobCards.forEach(job => {

            if (
                selectedCategory === "all" ||
                job.dataset.category === selectedCategory
            ) {
                job.classList.remove("d-none");
                visibleJobs++;
            } else {
                job.classList.add("d-none");
            }

        });

        noJobsMessage.classList.toggle("d-none", visibleJobs > 0);

    });

});