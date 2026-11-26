const projects = [
   
{
    id: "ecoli",
    title: "Investigation of E. coli Infection",
    category: "Academic",
    description: "An academic investigation exploring E. coli infection.",
    link: "projects/ecoli.html",

    images:[
    {
        src: "../images/projects/ecoli/ecoli-test.jpg",
        alt: "E. coli investigation project image"
    }
],
    documents: [
    {
        title: "E. coli Investigation Report",
        file: "../documents/projects/ecoli-report/ecoli-report.pdf"
    }
],
    videos: [],
    resources: []
},
    {
    id: "bacterial-growth",
    title: "Effects of Temperature and pH on Bacterial Growth",
    category: "Academic",
    description: "An investigation into how temperature and pH affect bacterial growth.",
    link: "projects/bacterial-growth.html",

    images: [],
    documents: [],
    videos: [],
    resources: []
},
   {
    id: "chemistry",
    title: "Chemistry Practical Investigations",
    category: "Academic",
    description: "A collection of chemistry laboratory practicals.",
    link: "projects/chemistry.html",

    images: [],
    documents: [],
    videos: [],
    resources: []
},
    {
    id: "portfolio",
    title: "Personal Portfolio Website",
    category: "Technical",
    description: "A personal portfolio website showcasing my skills and projects.",
    link: "projects/portfolio.html",

    images: [],
    documents: [],
    videos: [],
    resources: []
},
    {
    id: "intelligents",
    title: "The Intelligents",
    category: "Volunteering",
    description: "Mentoring and motivating high school learners.",
    link: "projects/intelligents.html",
    
    images: [],
    documents: [],
    videos: [],
    resources: []
},
    {
    id: "callas-foundation",
    title: "Callas Foundation Outreach",
    category: "Volunteering",
    description: "Participating in community food distribution initiatives.",
    link: "projects/callas-foundation.html",

    images: [],
    documents: [],
    videos: [],
    resources: []
}
        
];

 const projectsContainer = document.getElementById("projects-container");

function displayProjects(category = "All") {
    if (!projectsContainer) return;

    const filteredProjects = category === "All"
        ? projects
        : projects.filter(project => project.category === category);

    projectsContainer.innerHTML = filteredProjects.map(project => `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <span>${project.category}</span>
            <br>
            <a href="${project.link}" class="contact-link">
                View Project
            </a>
        </div>
    `).join("");
}

if (projectsContainer) {
    displayProjects();

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelector(".filter-btn.active")?.classList.remove("active");
            button.classList.add("active");

            displayProjects(button.dataset.category);
        });
    });
}
const projectPage = document.querySelector(".project-details");

if (projectPage) {
    const projectId = projectPage.dataset.projectId;
    const currentProject = projects.find(project => project.id === projectId);

    if (currentProject) {
        const gallery = document.getElementById("project-gallery");
        const documents = document.getElementById("project-documents");
        const videos = document.getElementById("project-videos");
        const resources = document.getElementById("project-resources");
        {

        if (gallery) {
    gallery.innerHTML = currentProject.images.map(image => `
        <img src="${image.src}" alt="${image.alt}" class="gallery-image">
    `).join("");

    const lightbox = document.getElementById("image-lightbox");
    const lightboxImage = document.getElementById("lightbox-image");

    gallery.querySelectorAll(".gallery-image").forEach(image => {
        image.addEventListener("click", () => {
            lightboxImage.src = image.src;
            lightbox.style.display = "flex";
        });
    });

    lightbox.addEventListener("click", () => {
        lightbox.style.display = "none";
    });
}
        }

        if (documents) {
            documents.innerHTML = currentProject.documents.map(document => `
                <div class="project-resource-card">
                    <h3>${document.title}</h3>
                    <a href="${document.file}" target="_blank">View Document</a>
                </div>
            `).join("");
        }

        if (videos) {
            videos.innerHTML = currentProject.videos.map(video => `
                <div class="project-resource-card">
                    <h3>${video.title}</h3>
                    <video controls>
                        <source src="${video.src}" type="video/mp4">
                        Your browser does not support video playback.
                    </video>
                </div>
            `).join("");
        }

        if (resources) {
            resources.innerHTML = currentProject.resources.map(resource => `
                <div class="project-resource-card">
                    <h3>${resource.title}</h3>
                    <a href="${resource.url}" target="_blank" rel="noopener noreferrer">
                        Visit Resource
                    </a>
                </div>
            `).join("");
        }
    }
}