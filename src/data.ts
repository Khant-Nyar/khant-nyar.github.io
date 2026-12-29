// Edit this file only to make the portfolio yours. All displayed copy, links and images live here.
// Content and images mirror the live site https://khantsithuphyo.github.io; About/Resume/Interests copy there is still
// template sample text, and Twitter/Instagram/LinkedIn are generic placeholders because the live site has no real links for them.
// Blog posts live in the `blog` export at the bottom (migrated from the live site's /blog/; see the comment there).

export const profile = {
    name: "Khant Si Thu Phyo",
    background: "images/image.png",
    hero: {
        before: "I'm a ",
        highlight: "Computer Science Student",
        after: " from ",
        origin: "Myanmar",
        introBefore: "Nice to meet you, my name is ",
        introAfter: ". I am now a student at CTI.",
        quote: "Great Power Comes From Great Responsibility",
    },
    email: "khantsithuphyo@gmail.com",
    phone: "+95 664 212 400",
    address: "A108 Adam Street, New York, NY 535022",
};

export const nav = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "resume", label: "Resume" },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Contact" },
] as const;

export type PageId = (typeof nav)[number]["id"];

export const ui = { blog: "My Blog", more: "More" };

export const socials = [
    { icon: "twitter", label: "Twitter", href: "https://twitter.com/", color: "#15a3ba" },
    { icon: "facebook", label: "Facebook", href: "https://facebook.com/khantsithuphyo2001", color: "#1877f2" },
    { icon: "instagram", label: "Instagram", href: "https://instagram.com/", color: "#f8bd21" },
    { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/", color: "#dd3b4c" },
    { icon: "github", label: "GitHub", href: "https://github.com/Khant-Nyar", color: "#212529" },
];

export const about = {
    label: "About",
    title: "Learn more about me",
    photo: "images/me.jpg",
    role: "Full Stack Developer & Freelance Pentester - Blue Team",
    intro: "I love programmer & always I'm searching something new to learn why being up to date is the challenge of each person in IT industry.",
    details: [
        [{ label: "Birthday", value: "1 May 1995" }, { label: "Age", value: "30" }],
        [{ label: "Website", value: "www.example.com" }, { label: "Degree", value: "Master" }],
        [{ label: "Phone", value: "+123 456 7890" }, { label: "Email", value: "email@example.com" }],
        [{ label: "City", value: "New York, USA" }, { label: "Freelance", value: "Available" }],
    ],
    text: "Officiis eligendi itaque labore et dolorum mollitia officiis optio vero. Quisquam sunt adipisci omnis et ut. Nulla accusantium dolor incidunt officia tempore. Et eius omnis. Cupiditate ut dicta maxime officiis quidem quia. Sed et consectetur qui quia repellendus itaque neque. Aliquid amet quidem ut quaerat cupiditate. Ab et eum qui repellendus omnis culpa magni laudantium dolores.",
    stats: [
        { value: "232", label: "Happy Clients" },
        { value: "521", label: "Projects" },
        { value: "1,463", label: "Hours Of Support" },
        { value: "15", label: "Hard Workers" },
    ],
    skillsHeading: "Skills",
    skills: [
        { name: "HTML", level: 100 },
        { name: "PHP", level: 80 },
        { name: "CSS", level: 90 },
        { name: "WORDPRESS/CMS", level: 90 },
        { name: "JAVASCRIPT", level: 75 },
        { name: "PHOTOSHOP", level: 55 },
    ],
    interestsHeading: "Interests",
    interests: [
        { icon: "image", label: "Lorem Ipsum", color: "#f5c518" },
        { icon: "chart", label: "Dolor Sitema", color: "#3b82f6" },
        { icon: "calendar", label: "Sed perspiciatis", color: "#e8395f" },
        { icon: "paintbrush", label: "Magni Dolores", color: "#a855f7" },
        { icon: "database", label: "Nemo Enim", color: "#2e9fe6" },
        { icon: "target", label: "Eiusmod Tempor", color: "#f59e0b" },
        { icon: "file", label: "Midela Teren", color: "#14b8a6" },
        { icon: "shield", label: "Pira Neve", color: "#6366f1" },
        { icon: "anchor", label: "Dirada Pack", color: "#eab308" },
        { icon: "power", label: "Moton Ideal", color: "#ec4899" },
        { icon: "radio", label: "Verdo Park", color: "#f97316" },
        { icon: "fingerprint", label: "Flavor Nivelanda", color: "#22c55e" },
    ],
    testimonialsHeading: "Testimonials",
    // Left empty on purpose: the testimonials block stays hidden until entries are added.
    testimonials: [] as { quote: string; name: string; role: string }[],
};

export type TimelineItem = { title: string; when?: string; where?: string; text?: string; points?: string[] };

export const resume = {
    label: "Resume",
    title: "Check my resume",
    summaryHeading: "Summary",
    summary: {
        title: "ALICE BARKLEY",
        text: "Innovative and deadline-driven Graphic Designer with 3+ years of experience designing and developing user-centered digital/print marketing material from initial concept to final, polished deliverable.",
        points: ["Portland par 127, Orlando, FL", "(123) 456-7891", "alice.barkley@example.com"],
    } as TimelineItem,
    educationHeading: "Education",
    education: [
        {
            title: "MASTER OF FINE ARTS & GRAPHIC DESIGN",
            when: "2015 - 2016",
            where: "Rochester Institute of Technology, Rochester, NY",
            text: "Qui deserunt veniam. Et sed aliquam labore tempore sed quisquam iusto autem sit. Ea vero voluptatum qui ut dignissimos deleniti nerada porti sandmarkend",
        },
        {
            title: "BACHELOR OF FINE ARTS & GRAPHIC DESIGN",
            when: "2010 - 2014",
            where: "Rochester Institute of Technology, Rochester, NY",
            text: "Quia nobis sequi est occaecati aut. Repudiandae et iusto quae reiciendis et quis Eius vel ratione eius unde vitae rerum voluptates asperiores voluptatem Earum molestiae consequatur neque etlon sader mart dila",
        },
    ] as TimelineItem[],
    experienceHeading: "Professional Experience",
    experience: [
        {
            title: "SENIOR GRAPHIC DESIGN SPECIALIST",
            when: "2019 - Present",
            where: "Experion, New York, NY",
            points: [
                "Lead in the design, development, and implementation of the graphic, layout, and production communication materials",
                "Delegate tasks to the 7 members of the design team and provide counsel on all aspects of the project.",
                "Supervise the assessment of all graphic materials in order to ensure quality and accuracy of the design",
                "Oversee the efficient use of production project budgets ranging from $2,000 - $25,000",
            ],
        },
        {
            title: "GRAPHIC DESIGN SPECIALIST",
            when: "2017 - 2018",
            where: "Stepping Stone Advertising, New York, NY",
            points: [
                "Developed numerous marketing programs (logos, brochures, infographics, presentations, and advertisements).",
                "Managed up to 5 projects or tasks at a given time while under pressure",
                "Recommended and consulted with clients on the most appropriate graphic design",
                "Created 4+ design presentations and proposals a month for clients and account managers",
            ],
        },
    ] as TimelineItem[],
};

export type WorkCategory = "Web App" | "Mobile App" | "Cyber Sec" | "CTF";

export const portfolio = {
    label: "Portfolio",
    title: "Selected projects",
    filters: [
        { id: "all", label: "All" },
        { id: "web-app", label: "Web App" },
        { id: "mobile-app", label: "Mobile App" },
        { id: "cyber-sec", label: "Cyber Sec" },
        { id: "ctf", label: "CTF" },
    ],
    empty: "No projects in this category yet.",
    // Placeholder projects using the existing portfolio images; replace titles/links with real work.
    items: [
        { title: "Task Board Web App", category: "Web App", image: "images/portfolio/portfolio-1.jpg" },
        { title: "Vulnerability Lab", category: "Cyber Sec", image: "images/portfolio/portfolio-2.jpg" },
        { title: "Habit Tracker App", category: "Mobile App", image: "images/portfolio/portfolio-3.jpg" },
        { title: "CTF Writeup Hub", category: "CTF", image: "images/portfolio/portfolio-4.jpg" },
        { title: "API Dashboard", category: "Web App", image: "images/portfolio/portfolio-5.jpg" },
        { title: "Expense Tracker App", category: "Mobile App", image: "images/portfolio/portfolio-6.jpg" },
        { title: "SIEM Alert Monitor", category: "Cyber Sec", image: "images/portfolio/portfolio-7.jpg" },
        { title: "Forensics Challenge Kit", category: "CTF", image: "images/portfolio/portfolio-8.jpg" },
        { title: "Portfolio CMS", category: "Web App", image: "images/portfolio/portfolio-9.jpg" },
    ] as { title: string; category: WorkCategory; image: string }[],
};

export const contact = {
    label: "Contact",
    title: "Contact me",
    cards: [
        { icon: "map-pin", title: "My Address", value: profile.address },
        { icon: "share", title: "Social Profiles", value: "Twitter, Facebook, Instagram, LinkedIn, GitHub" },
        { icon: "mail", title: "Email Me", value: profile.email, href: "mailto:" + profile.email },
        { icon: "phone", title: "Call Me", value: profile.phone, href: "tel:" + profile.phone.replace(/\s+/g, "") },
    ],
    form: {
        name: "Your Name",
        email: "Your Email",
        subject: "Subject",
        message: "Message",
        submit: "Send Message",
        sending: "Sending...",
        success: "Thanks! Your message has been sent.",
        error: "Something went wrong while sending. Please try again.",
        missingEndpoint: "The contact form is not configured yet. Set VITE_FORMSPREE_ENDPOINT in .env.",
        errors: {
            name: "Please enter your name.",
            email: "Please enter your email.",
            emailInvalid: "Please enter a valid email address.",
            subject: "Please enter a subject.",
            message: "Please write a short message.",
        },
    },
};

export type BlogPost = {
    slug: string;
    title: string;
    date: string;
    dateISO: string;
    categories: string[];
    excerpt: string;
    image?: string;
    body: string;
};

// Posts migrated from the owner's live blog (https://khantsithuphyo.github.io/blog/). That blog runs
// the Chirpy theme's default demo content, so these five are theme documentation, not personal writing.
// Bodies are pre-cleaned HTML: code blocks flattened, in-page #anchors dropped (they would clash with
// hash routing), links pointing at #blog/<slug>. enable-google-pv's five screenshots were already 404
// on the source image host and are omitted. Edit or replace any post here.
export const blog = {
    label: "Blog",
    title: "My blog",
    readMore: "Read more",
    back: "Back to blog",
    sidebar: {
        recentHeading: "Recent posts",
        categoriesHeading: "Categories",
        aboutHeading: "About the author",
        aboutLink: "More about me",
    },
    posts: [
        {
            slug: "getting-started",
            title: "Getting Started",
            date: "Aug 9, 2019",
            dateISO: "2019-08-09",
            categories: ["Blogging", "Tutorial"],
            excerpt: "Prerequisites Follow the instructions in the Jekyll Docs to complete the installation of the basic environment. Git also needs to be installed…",
            body: `<h2 id="prerequisites">Prerequisites</h2><p>Follow the instructions in the <a href="https://jekyllrb.com/docs/installation/" target="_blank" rel="noopener noreferrer">Jekyll Docs</a> to complete the installation of the basic environment. <a href="https://git-scm.com/" target="_blank" rel="noopener noreferrer">Git</a> also needs to be installed.</p><h2 id="installation">Installation</h2><h3 id="creating-a-new-site">Creating a New Site</h3><p>There are two ways to create a new repository for this theme:</p><ul><li><strong>Using the Chirpy Starter</strong> - Easy to upgrade, isolates irrelevant project files so you can focus on writing.<li><strong>GitHub Fork</strong> - Convenient for custom development, but difficult to upgrade. Unless you are familiar with Jekyll and are determined to tweak or contribute to this project, this approach is not recommended.</ul><h4 id="option-1-using-the-chirpy-starter">Option 1. Using the Chirpy Starter</h4><p>Sign in to GitHub and browse to <a href="https://github.com/cotes2020/chirpy-starter" target="_blank" rel="noopener noreferrer"><strong>Chirpy Starter</strong></a>, click the button <kbd>Use this template</kbd> &gt; <kbd>Create a new repository</kbd>, and name the new repository <code>USERNAME.github.io</code>, where <code>USERNAME</code> represents your GitHub username.</p><h4 id="option-2-github-fork">Option 2. GitHub Fork</h4><p>Sign in to GitHub to <a href="https://github.com/cotes2020/jekyll-theme-chirpy/fork" target="_blank" rel="noopener noreferrer">fork <strong>Chirpy</strong></a>, and then rename it to <code>USERNAME.github.io</code> (<code>USERNAME</code> means your username).</p><p>Next, clone your site to local machine. In order to build JavaScript files later, we need to install <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">Node.js</a>, and then run the tool:</p><pre class="code"><code>$ bash tools/init
</code></pre><blockquote class="prompt-info"><p>If you don’t want to deploy your site on GitHub Pages, append option <code>--no-gh</code> at the end of the above command.</p></blockquote><p>The above command will:</p><ol><li>Check out the code to the <a href="https://github.com/cotes2020/jekyll-theme-chirpy/tags" target="_blank" rel="noopener noreferrer">latest tag</a> (to ensure the stability of your site: as the code for the default branch is under development).<li>Remove non-essential sample files and take care of GitHub-related files.<li>Build JavaScript files and export to <code>assets/js/dist/</code>, then make them tracked by Git.<li>Automatically create a new commit to save the changes above.</ol><h3 id="installing-dependencies">Installing Dependencies</h3><p>Before running local server for the first time, go to the root directory of your site and run:</p><pre class="code"><code>$ bundle
</code></pre><h2 id="usage">Usage</h2><h3 id="configuration">Configuration</h3><p>Update the variables of <code>_config.yml</code> as needed. Some of them are typical options:</p><ul><li><code>url</code><li><code>avatar</code><li><code>timezone</code><li><code>lang</code></ul><h3 id="customizing-stylesheet">Customizing Stylesheet</h3><p>If you need to customize the stylesheet, copy the theme’s <code>assets/css/style.scss</code> to the same path on your Jekyll site, and then add the custom style at the end of it.</p><p>Starting with version <code>4.1.0</code>, if you want to overwrite the SASS variables defined in <code>_sass/addon/variables.scss</code>, copy the main sass file <code>_sass/jekyll-theme-chirpy.scss</code> into the <code>_sass</code> directory in your site’s source, then create a new file <code>_sass/variables-hook.scss</code> and assign new value.</p><h3 id="customing-static-assets">Customing Static Assets</h3><p>Static assets configuration was introduced in version <code>5.1.0</code>. The CDN of the static assets is defined by file <code>_data/origin/cors.yml</code>, and you can replace some of them according to the network conditions in the region where your website is published.</p><p>Also, if you’d like to self-host the static assets, please refer to the <a href="https://github.com/cotes2020/chirpy-static-assets#readme" target="_blank" rel="noopener noreferrer"><em>chirpy-static-assets</em></a>.</p><h3 id="running-local-server">Running Local Server</h3><p>You may want to preview the site contents before publishing, so just run it by:</p><pre class="code"><code>$ bundle exec jekyll s
</code></pre><p>Or run the site on Docker with the following command:</p><pre class="code"><code>$ docker run -it --rm \\
    --volume="$PWD:/srv/jekyll" \\
    -p 4000:4000 jekyll/jekyll \\
    jekyll serve
</code></pre><p>After a few seconds, the local service will be published at <em><a href="http://127.0.0.1:4000" target="_blank" rel="noopener noreferrer">http://127.0.0.1:4000</a></em>.</p><h2 id="deployment">Deployment</h2><p>Before the deployment begins, check out the file <code>_config.yml</code> and make sure the <code>url</code> is configured correctly. Furthermore, if you prefer the <a href="https://help.github.com/en/github/working-with-github-pages/about-github-pages#types-of-github-pages-sites" target="_blank" rel="noopener noreferrer"><strong>project site</strong></a> and don’t use a custom domain, or you want to visit your website with a base URL on a web server other than <strong>GitHub Pages</strong>, remember to change the <code>baseurl</code> to your project name that starts with a slash, e.g, <code>/project-name</code>.</p><p>Now you can choose <em>ONE</em> of the following methods to deploy your Jekyll site.</p><h3 id="deploy-by-using-github-actions">Deploy by Using GitHub Actions</h3><p>There are a few things to get ready for.</p><ul><li>If you’re on the GitHub Free plan, keep your site repository public.<li><p>If you have committed <code>Gemfile.lock</code> to the repository, and your local machine is not running Linux, go the the root of your site and update the platform list of the lock-file:</p><pre class="code"><code>$ bundle lock --add-platform x86_64-linux
</code></pre></ul><p>Next, configure the <em>Pages</em> service.</p><ol><li><p>Browse to your repository on GitHub. Select the tab <em>Settings</em>, then click <em>Pages</em> in the left navigation bar. Then, in the <strong>Source</strong> section (under <em>Build and deployment</em>), select <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow" target="_blank" rel="noopener noreferrer"><strong>GitHub Actions</strong></a> from the dropdown menu.</p><li><p>Push any commits to GitHub to trigger the <em>Actions</em> workflow. In the <em>Actions</em> tab of your repository, you should see the workflow <em>Build and Deploy</em> running. Once the build is complete and successful, the site will be deployed automatically.</p></ol><p>At this point, you can go to the URL indicated by GitHub to access your site.</p><h3 id="manually-build-and-deploy">Manually Build and Deploy</h3><p>On self-hosted servers, you cannot enjoy the convenience of <strong>GitHub Actions</strong>. Therefore, you should build the site on your local machine and then upload the site files to the server.</p><p>Go to the root of the source project, and build your site as follows:</p><pre class="code"><code>$ JEKYLL_ENV=production bundle exec jekyll b
</code></pre><p>Or build the site on Docker:</p><pre class="code"><code>$ docker run -it --rm \\
    --env JEKYLL_ENV=production \\
    --volume="$PWD:/srv/jekyll" \\
    jekyll/jekyll \\
    jekyll build
</code></pre><p>Unless you specified the output path, the generated site files will be placed in folder <code>_site</code> of the project’s root directory. Now you should upload those files to the target server.</p>`,
        },
        {
            slug: "text-and-typography",
            title: "Text and Typography",
            date: "Aug 8, 2019",
            dateISO: "2019-08-08",
            categories: ["Blogging", "Demo"],
            excerpt: "This post is to show Markdown syntax rendering on Chirpy, you can also use it as an example of writing. Now, let’s start looking at text and…",
            image: "images/blog/devices-mockup.png",
            body: `<p>This post is to show Markdown syntax rendering on <a href="https://github.com/cotes2020/jekyll-theme-chirpy/fork" target="_blank" rel="noopener noreferrer"><strong>Chirpy</strong></a>, you can also use it as an example of writing. Now, let’s start looking at text and typography.</p><h2 id="headings">Headings</h2><h1 class="mt-5">H1 - heading</h1><h2 data-toc-skip="">H2 - heading</h2><h3 data-toc-skip="">H3 - heading</h3><h4>H4 - heading</h4><h2 id="paragraph">Paragraph</h2><p>Quisque egestas convallis ipsum, ut sollicitudin risus tincidunt a. Maecenas interdum malesuada egestas. Duis consectetur porta risus, sit amet vulputate urna facilisis ac. Phasellus semper dui non purus ultrices sodales. Aliquam ante lorem, ornare a feugiat ac, finibus nec mauris. Vivamus ut tristique nisi. Sed vel leo vulputate, efficitur risus non, posuere mi. Nullam tincidunt bibendum rutrum. Proin commodo ornare sapien. Vivamus interdum diam sed sapien blandit, sit amet aliquam risus mattis. Nullam arcu turpis, mollis quis laoreet at, placerat id nibh. Suspendisse venenatis eros eros.</p><h2 id="lists">Lists</h2><h3 id="ordered-list">Ordered list</h3><ol><li>Firstly<li>Secondly<li>Thirdly</ol><h3 id="unordered-list">Unordered list</h3><ul><li>Chapter<ul><li>Section<ul><li>Paragraph</ul></ul></ul><h3 id="todo-list">ToDo list</h3><ul class="task-list"><li class="task-list-item"><span class="task-mark" aria-hidden="true">○</span>Job<ul class="task-list"><li class="task-list-item"><span class="task-mark" aria-hidden="true">✓</span>Step 1<li class="task-list-item"><span class="task-mark" aria-hidden="true">✓</span>Step 2<li class="task-list-item"><span class="task-mark" aria-hidden="true">○</span>Step 3</ul></ul><h3 id="description-list">Description list</h3><dl><dt>Sun<dd>the star around which the earth orbits<dt>Moon<dd>the natural satellite of the earth, visible by reflected light from the sun</dl><h2 id="block-quote">Block Quote</h2><blockquote><p>This line shows the <em>block quote</em>.</p></blockquote><h2 id="prompts">Prompts</h2><blockquote class="prompt-tip"><p>An example showing the <code>tip</code> type prompt.</p></blockquote><blockquote class="prompt-info"><p>An example showing the <code>info</code> type prompt.</p></blockquote><blockquote class="prompt-warning"><p>An example showing the <code>warning</code> type prompt.</p></blockquote><blockquote class="prompt-danger"><p>An example showing the <code>danger</code> type prompt.</p></blockquote><h2 id="tables">Tables</h2><div class="blog-table"><table><thead><tr><th style="text-align: left">Company<th style="text-align: left">Contact<th style="text-align: right">Country<tbody><tr><td style="text-align: left">Alfreds Futterkiste<td style="text-align: left">Maria Anders<td style="text-align: right">Germany<tr><td style="text-align: left">Island Trading<td style="text-align: left">Helen Bennett<td style="text-align: right">UK<tr><td style="text-align: left">Magazzini Alimentari Riuniti<td style="text-align: left">Giovanni Rovelli<td style="text-align: right">Italy</table></div><h2 id="links">Links</h2><p><a href="http://127.0.0.1:4000" target="_blank" rel="noopener noreferrer">http://127.0.0.1:4000</a></p><h2 id="footnote">Footnote</h2><p>Click the hook will locate the footnote<sup id="fnref:footnote" role="doc-noteref">1</sup>, and here is another footnote<sup id="fnref:fn-nth-2" role="doc-noteref">2</sup>.</p><h2 id="inline-code">Inline code</h2><p>This is an example of <code>Inline Code</code>.</p><h2 id="filepath">Filepath</h2><p>Here is the <code>/path/to/the/file.extend</code>.</p><h2 id="code-blocks">Code blocks</h2><h3 id="common">Common</h3><pre class="code"><code>This is a common code snippet, without syntax highlight and line number.
</code></pre><h3 id="specific-language">Specific Language</h3><pre class="code"><code>if [ $? -ne 0 ]; then
  echo "The command was not successful.";
  #do the needful / exit
fi;
</code></pre><h3 id="specific-filename">Specific filename</h3><pre class="code"><code>@import
  "colors/light-typography",
  "colors/dark-typography";
</code></pre><h2 id="mathematics">Mathematics</h2><p>The mathematics powered by <a href="https://www.mathjax.org/" target="_blank" rel="noopener noreferrer"><strong>MathJax</strong></a>:</p>\\[\\sum_{n=1}^\\infty 1/n^2 = \\frac{\\pi^2}{6}\\]<p>When $a \\ne 0$, there are two solutions to $ax^2 + bx + c = 0$ and they are</p>\\[x = {-b \\pm \\sqrt{b^2-4ac} \\over 2a}\\]<h2 id="mermaid-svg">Mermaid SVG</h2><pre class="code"><code> gantt
  title  Adding GANTT diagram functionality to mermaid
  apple :a, 2017-07-20, 1w
  banana :crit, b, 2017-07-23, 1d
  cherry :active, c, after b a, 1d
</code></pre><h2 id="images">Images</h2><h3 id="default-with-caption">Default (with caption)</h3><p><img src="./images/blog/mockup.png" alt="Desktop View" loading="lazy"> <em>Full screen width and center alignment</em></p><h3 id="left-aligned">Left aligned</h3><p><img src="./images/blog/mockup.png" alt="Desktop View" loading="lazy"></p><h3 id="float-to-left">Float to left</h3><p><img src="./images/blog/mockup.png" alt="Desktop View" loading="lazy"> Praesent maximus aliquam sapien. Sed vel neque in dolor pulvinar auctor. Maecenas pharetra, sem sit amet interdum posuere, tellus lacus eleifend magna, ac lobortis felis ipsum id sapien. Proin ornare rutrum metus, ac convallis diam volutpat sit amet. Phasellus volutpat, elit sit amet tincidunt mollis, felis mi scelerisque mauris, ut facilisis leo magna accumsan sapien. In rutrum vehicula nisl eget tempor. Nullam maximus ullamcorper libero non maximus. Integer ultricies velit id convallis varius. Praesent eu nisl eu urna finibus ultrices id nec ex. Mauris ac mattis quam. Fusce aliquam est nec sapien bibendum, vitae malesuada ligula condimentum.</p><h3 id="float-to-right">Float to right</h3><p><img src="./images/blog/mockup.png" alt="Desktop View" loading="lazy"> Praesent maximus aliquam sapien. Sed vel neque in dolor pulvinar auctor. Maecenas pharetra, sem sit amet interdum posuere, tellus lacus eleifend magna, ac lobortis felis ipsum id sapien. Proin ornare rutrum metus, ac convallis diam volutpat sit amet. Phasellus volutpat, elit sit amet tincidunt mollis, felis mi scelerisque mauris, ut facilisis leo magna accumsan sapien. In rutrum vehicula nisl eget tempor. Nullam maximus ullamcorper libero non maximus. Integer ultricies velit id convallis varius. Praesent eu nisl eu urna finibus ultrices id nec ex. Mauris ac mattis quam. Fusce aliquam est nec sapien bibendum, vitae malesuada ligula condimentum.</p><h3 id="darklight-mode--shadow">Dark/Light mode &amp; Shadow</h3><p>The image below will toggle dark/light mode based on theme preference, notice it has shadows.</p><p><img src="./images/blog/devtools-light.png" alt="light mode only" loading="lazy"> <img src="./images/blog/devtools-dark.png" alt="dark mode only" loading="lazy"></p><h2 id="video">Video</h2><iframe src="https://www.youtube.com/embed/Balreaj8Yqs" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen=""></iframe><h2 id="reverse-footnote">Reverse Footnote</h2><div class="footnotes" role="doc-endnotes"><ol><li id="fn:footnote" role="doc-endnote"><p>The footnote source &#8617;</p><li id="fn:fn-nth-2" role="doc-endnote"><p>The 2nd footnote source &#8617;</p></ol></div>`,
        },
        {
            slug: "enable-google-pv",
            title: "Enable Google Page Views",
            date: "Jan 4, 2021",
            dateISO: "2021-01-04",
            categories: ["Blogging", "Tutorial"],
            excerpt: "The content of this post applies only to Universal Analytics property (UA), not Google Analytics 4 (GA 4). In addition, since UA is about to be…",
            body: `<blockquote class="prompt-danger"><p>The content of this post applies only to <a href="https://support.google.com/analytics/answer/10220206" target="_blank" rel="noopener noreferrer"><em>Universal Analytics property</em></a> (UA), not <a href="https://support.google.com/analytics/answer/10089681" target="_blank" rel="noopener noreferrer"><em>Google Analytics 4</em></a> (GA 4). In addition, since <a href="https://support.google.com/analytics/answer/11583528" target="_blank" rel="noopener noreferrer">UA is about to be deprecated on Jul 1, 2023</a>, the Page Views feature of <a href="https://github.com/cotes2020/jekyll-theme-chirpy/" target="_blank" rel="noopener noreferrer"><em>Chirpy</em></a> will also be deprecated at that time.</p></blockquote><p>This post is to enable Page Views on the <a href="https://github.com/cotes2020/jekyll-theme-chirpy/" target="_blank" rel="noopener noreferrer"><strong>Chirpy</strong></a> theme based blog that you just built. This requires technical knowledge and it’s recommended to keep the <code>google_analytics.pv.*</code> empty unless you have a good reason. If your website has low traffic, the page views count would discourage you to write more blogs. With that said, let’s start with the setup.</p><h2 id="set-up-google-analytics">Set up Google Analytics</h2><h3 id="create-ga-account-and-property">Create GA account and property</h3><p>First, you need to set up your account on Google analytics. While you create your account, you must create your first <strong>Property</strong> as well.</p><ol><li>Head to <a href="https://analytics.google.com/" target="_blank" rel="noopener noreferrer">https://analytics.google.com/</a> and click on <strong>Start Measuring</strong><li>Enter your desired <em>Account Name</em> and choose the desired checkboxes<li>Enter your desired <em>Property Name</em>. This is the name of the tracker project that appears on your Google Analytics dashboard<li>Enter the required information <em>About your business</em><li>Hit <em>Create</em> and accept any license popup to set up your Google Analytics account and create your property</ol><h3 id="create-data-stream">Create Data Stream</h3><p>With your property created, you now need to set up Data Stream to track your blog traffic. After you signup, the prompt should automatically take you to create your first <strong>Data Stream</strong>. If not, follow these steps:</p><ol><li>Go to <strong>Admin</strong> on the left column<li>Select the desired property from the drop-down on the second column<li>Click on <strong>Data Streams</strong><li>Add a stream and click on <strong>Web</strong><li>Enter your blog’s URL</ol><p>It should look like this:</p><p>Now, click on the new data stream and grab the <strong>Measurement ID</strong>. It should look something like <code>G-V6XXXXXXXX</code>. Copy this to your <code>_config.yml</code> file:</p><pre class="code"><code>google_analytics:
  id: 'G-V6XXXXXXX'   # fill in your Google Analytics ID
  # Google Analytics pageviews report settings
  pv:
    proxy_endpoint:   # fill in the Google Analytics superProxy endpoint of Google App Engine
    cache_path:       # the local PV cache data, friendly to visitors from GFW region
</code></pre><p>When you push these changes to your blog, you should start seeing the traffic on your Google Analytics. Play around with the Google Analytics dashboard to get familiar with the options available as it takes like 5 mins to pick up your changes. You should now be able to monitor your traffic in real time.</p><h2 id="setup-page-views">Setup Page Views</h2><p>There is a detailed <a href="https://developers.google.com/analytics/solutions/google-analytics-super-proxy" target="_blank" rel="noopener noreferrer">tutorial</a> available to set up Google Analytics superProxy. But, if you are interested to just quickly get your Chirpy-based blog display page views, follow along. These steps were tested on a Linux machine. If you are running Windows, you can use the Git bash terminal to run Unix-like commands.</p><h3 id="setup-google-app-engine">Setup Google App Engine</h3><ol><li><p>Visit <a href="https://console.cloud.google.com/appengine" target="_blank" rel="noopener noreferrer">https://console.cloud.google.com/appengine</a></p><li><p>Click on <strong>Create Application</strong></p><li><p>Click on <strong>Create Project</strong></p><li><p>Enter the name and choose the data center close to you</p><li><p>Select <strong>Python</strong> language and <strong>Standard</strong> environment</p><li><p>Enable billing account. Yeah, you have to link your credit card. But, you won’t be billed unless you exceed your free quota. For a simple blog, the free quota is more than sufficient.</p><li><p>Go to your App Engine dashboard on your browser and select <strong>API &amp; Services</strong> from the left navigation menu</p><li><p>Click on <strong>Enable APIs and Services</strong> button on the top</p><li><p>Enable the following APIs: <em>Google Analytics API</em></p><li><p>On the left, Click on <em>OAuth Consent Screen</em> and accept <strong>Configure Consent Screen</strong>. Select <strong>External</strong> since your blog is probably hosted for the public. Click on <strong>Publish</strong> under <em>Publishing Status</em></p><li><p>Click on <strong>Credentials</strong> on the left and create a new <strong>OAuth Client IDs</strong> credential. Make sure to add an entry under <code>Authorized redirect URIs</code> that matches: <code>https://&lt;project-id&gt;.&lt;region&gt;.r.appspot.com/admin/auth</code></p><li><p>Note down the <strong>Your Client ID</strong> and <strong>Your Client Secret</strong>. You’ll need this in the next section.</p><li><p>Download and install the cloud SDK for your platform: <a href="https://cloud.google.com/sdk/docs/quickstart" target="_blank" rel="noopener noreferrer">https://cloud.google.com/sdk/docs/quickstart</a></p><li><p>Run the following commands:</p><pre class="code"><code>[root@bc96abf71ef8 /]# gcloud init

~snip~

Go to the following link in your browser:

    https://accounts.google.com/o/oauth2/auth?response_type=code&amp;client_id=XYZ.apps.googleusercontent.com&amp;redirect_uri=ABCDEFG

Enter verification code: &lt;VERIFICATION CODE THAT YOU GET AFTER YOU VISIT AND AUTHENTICATE FROM THE ABOVE LINK&gt;

You are logged in as: [blah_blah@gmail.com].

Pick cloud project to use:
[1] chirpy-test-300716
[2] Create a new project
Please enter numeric choice or text value (must exactly match list
item): 1


[root@bc96abf71ef8 /]# gcloud info
# Your selected project info should be displayed here
</code></pre></ol><h3 id="setup-google-analytics-superproxy">Setup Google Analytics superProxy</h3><ol><li><p>Clone the <strong>Google Analytics superProxy</strong> project on Github: <a href="https://github.com/googleanalytics/google-analytics-super-proxy" target="_blank" rel="noopener noreferrer">https://github.com/googleanalytics/google-analytics-super-proxy</a> to your local.</p><li><p>Remove the first 2 lines in the <a href="https://github.com/googleanalytics/google-analytics-super-proxy/blob/master/src/app.yaml#L1-L2" target="_blank" rel="noopener noreferrer"><code>src/app.yaml</code></a> file:</p><pre class="code"><code>- application: your-project-id
- version: 1
</code></pre><li><p>In <code>src/config.py</code>, add the <code>OAUTH_CLIENT_ID</code> and <code>OAUTH_CLIENT_SECRET</code> that you gathered from your App Engine Dashboard.</p><li><p>Enter any random key for <code>XSRF_KEY</code>, your <code>config.py</code> should look similar to this</p><pre class="code"><code>#!/usr/bin/python2.7

__author__ = 'pete.frisella@gmail.com (Pete Frisella)'

# OAuth 2.0 Client Settings
AUTH_CONFIG = {
  'OAUTH_CLIENT_ID': 'YOUR_CLIENT_ID',
  'OAUTH_CLIENT_SECRET': 'YOUR_CLIENT_SECRET',
  'OAUTH_REDIRECT_URI': '%s%s' % (
    'https://chirpy-test-XXXXXX.ue.r.appspot.com',
    '/admin/auth'
  )
}

# XSRF Settings
XSRF_KEY = 'OnceUponATimeThereLivedALegend'
</code></pre><blockquote class="prompt-info"><p>You can configure a custom domain instead of <code>https://PROJECT_ID.REGION_ID.r.appspot.com</code>. But, for the sake of keeping it simple, we will be using the Google provided default URL.</p></blockquote><li><p>From inside the <code>src/</code> directory, deploy the app</p><pre class="code"><code>[root@bc96abf71ef8 src]# gcloud app deploy
Services to deploy:

descriptor:      [/tmp/google-analytics-super-proxy/src/app.yaml]
source:          [/tmp/google-analytics-super-proxy/src]
target project:  [chirpy-test-XXXX]
target service:  [default]
target version:  [VESRION_NUM]
target url:      [https://chirpy-test-XXXX.ue.r.appspot.com]


Do you want to continue (Y/n)? Y

Beginning deployment of service [default]...
╔════════════════════════════════════════════════════════════╗
╠═ Uploading 1 file to Google Cloud Storage                 ═╣
╚════════════════════════════════════════════════════════════╝
File upload done.
Updating service [default]...done.
Setting traffic split for service [default]...done.
Deployed service [default] to [https://chirpy-test-XXXX.ue.r.appspot.com]

You can stream logs from the command line by running:
$ gcloud app logs tail -s default

To view your application in the web browser run:
$ gcloud app browse
</code></pre><li><p>Visit the deployed service. Add a <code>/admin</code> to the end of the URL.</p><li><p>Click on <strong>Authorize Users</strong> and make sure to add yourself as a managed user.</p><li><p>If you get any errors, please Google it. The errors are self-explanatory and should be easy to fix.</p></ol><p>If everything went good, you’ll get this screen:</p><h3 id="create-google-analytics-query">Create Google Analytics Query</h3><p>Head to <code>https://PROJECT_ID.REGION_ID.r.appspot.com/admin</code> and create a query after verifying the account. <strong>GA Core Reporting API</strong> query request can be created in <a href="https://ga-dev-tools.appspot.com/query-explorer/" target="_blank" rel="noopener noreferrer">Query Explorer</a>.</p><p>The query parameters are as follows:</p><ul><li><strong>start-date</strong>: fill in the first day of blog posting<li><strong>end-date</strong>: fill in <code>today</code> (this is a parameter supported by GA Report, which means that it will always end according to the current query date)<li><strong>metrics</strong>: select <code>ga:pageviews</code><li><strong>dimensions</strong>: select <code>ga:pagePath</code></ul><p>In order to reduce the returned results and reduce the network bandwidth, we add custom filtering rules <sup id="fnref:ga-filters" role="doc-noteref">1</sup>:</p><ul><li><p><strong>filters</strong>: fill in <code>ga:pagePath=~^/posts/.*/$;ga:pagePath!@=</code>.</p><p>Among them, <code>;</code> means using <em>logical AND</em> to concatenate two rules.</p><p>If the <code>site.baseurl</code> is specified, change the first filtering rule to <code>ga:pagePath=~^/BASE_URL/posts/.*/$</code>, where <code>BASE_URL</code> is the value of <code>site.baseurl</code>.</p></ul><p>After <kbd>Run Query</kbd>, copy the generated contents of <strong>API Query URI</strong> at the bottom of the page and fill in the <strong>Encoded URI for the query</strong> of SuperProxy on GAE.</p><p>After the query is saved on GAE, a <strong>Public Endpoint</strong> (public access address) will be generated, and we will get the query result in JSON format when accessing it. Finally, click <kbd>Enable Endpoint</kbd> in <strong>Public Request Endpoint</strong> to make the query effective, and click <kbd>Start Scheduling</kbd> in <strong>Scheduling</strong> to start the scheduled task.</p><h2 id="configure-chirpy-to-display-page-view">Configure Chirpy to Display Page View</h2><p>Once all the hard part is done, it is very easy to enable the Page View on Chirpy theme. Your superProxy dashboard should look something like below and you can grab the required values.</p><p>Update the <code>_config.yml</code> file of <a href="https://github.com/cotes2020/jekyll-theme-chirpy/" target="_blank" rel="noopener noreferrer"><strong>Chirpy</strong></a> project with the values from your dashboard, to look similar to the following:</p><pre class="code"><code>google_analytics:
  id: 'G-V6XXXXXXX'   # fill in your Google Analytics ID
  pv:
    proxy_endpoint: 'https://PROJECT_ID.REGION_ID.r.appspot.com/query?id=&lt;ID FROM SUPER PROXY&gt;'
    cache_path:       # the local PV cache data, friendly to visitors from GFW region
</code></pre><p>Now, you should see the Page View enabled on your blog.</p><h2 id="reference">Reference</h2><div class="footnotes" role="doc-endnotes"><ol><li id="fn:ga-filters" role="doc-endnote"><p><a href="https://developers.google.com/analytics/devguides/reporting/core/v3/reference#filters" target="_blank" rel="noopener noreferrer">Google Analytics Core Reporting API: Filters</a> &#8617;</p></ol></div>`,
        },
        {
            slug: "customize-the-favicon",
            title: "Customize the Favicon",
            date: "Aug 11, 2019",
            dateISO: "2019-08-11",
            categories: ["Blogging", "Tutorial"],
            excerpt: "The favicons of Chirpy are placed in the directory assets/img/favicons/. You may want to replace them with your own. The following sections will…",
            body: `<p>The <a href="https://www.favicon-generator.org/about/" target="_blank" rel="noopener noreferrer">favicons</a> of <a href="https://github.com/cotes2020/jekyll-theme-chirpy/" target="_blank" rel="noopener noreferrer"><strong>Chirpy</strong></a> are placed in the directory <code>assets/img/favicons/</code>. You may want to replace them with your own. The following sections will guide you to create and replace the default favicons.</p><h2 id="generate-the-favicon">Generate the favicon</h2><p>Prepare a square image (PNG, JPG, or SVG) with a size of 512x512 or more, and then go to the online tool <a href="https://realfavicongenerator.net/" target="_blank" rel="noopener noreferrer"><strong>Real Favicon Generator</strong></a> and click the button <kbd>Select your Favicon image</kbd> to upload your image file.</p><p>In the next step, the webpage will show all usage scenarios. You can keep the default options, scroll to the bottom of the page, and click the button <kbd>Generate your Favicons and HTML code</kbd> to generate the favicon.</p><h2 id="download--replace">Download &amp; Replace</h2><p>Download the generated package, unzip and delete the following two from the extracted files:</p><ul><li><code>browserconfig.xml</code><li><code>site.webmanifest</code></ul><p>And then copy the remaining image files (<code>.PNG</code> and <code>.ICO</code>) to cover the original files in the directory <code>assets/img/favicons/</code> of your Jekyll site. If your Jekyll site doesn’t have this directory yet, just create one.</p><p>The following table will help you understand the changes to the favicon files:</p><div class="blog-table"><table><thead><tr><th>File(s)<th style="text-align: center">From Online Tool<th style="text-align: center">From Chirpy<tbody><tr><td><code>*.PNG</code><td style="text-align: center">✓<td style="text-align: center">✗<tr><td><code>*.ICO</code><td style="text-align: center">✓<td style="text-align: center">✗</table></div><blockquote class="prompt-info"><p>✓ means keep, ✗ means delete.</p></blockquote><p>The next time you build the site, the favicon will be replaced with a customized edition.</p>`,
        },
        {
            slug: "write-a-new-post",
            title: "Writing a New Post",
            date: "Aug 8, 2019",
            dateISO: "2019-08-08",
            categories: ["Blogging", "Tutorial"],
            excerpt: "This tutorial will guide you how to write a post in the Chirpy template, and it’s worth reading even if you’ve used Jekyll before, as many features…",
            body: `<p>This tutorial will guide you how to write a post in the <em>Chirpy</em> template, and it’s worth reading even if you’ve used Jekyll before, as many features require specific variables to be set.</p><h2 id="naming-and-path">Naming and Path</h2><p>Create a new file named <code>YYYY-MM-DD-TITLE.EXTENSION</code> and put it in the <code>_posts</code> of the root directory. Please note that the <code>EXTENSION</code> must be one of <code>md</code> and <code>markdown</code>. If you want to save time of creating files, please consider using the plugin <a href="https://github.com/jekyll/jekyll-compose" target="_blank" rel="noopener noreferrer"><code>Jekyll-Compose</code></a> to accomplish this.</p><h2 id="front-matter">Front Matter</h2><p>Basically, you need to fill the <a href="https://jekyllrb.com/docs/front-matter/" target="_blank" rel="noopener noreferrer">Front Matter</a> as below at the top of the post:</p><pre class="code"><code>---
title: TITLE
date: YYYY-MM-DD HH:MM:SS +/-TTTT
categories: [TOP_CATEGORIE, SUB_CATEGORIE]
tags: [TAG]     # TAG names should always be lowercase
---
</code></pre><blockquote class="prompt-tip"><p>The posts’ <em>layout</em> has been set to <code>post</code> by default, so there is no need to add the variable <em>layout</em> in the Front Matter block.</p></blockquote><h3 id="timezone-of-date">Timezone of Date</h3><p>In order to accurately record the release date of a post, you should not only set up the <code>timezone</code> of <code>_config.yml</code> but also provide the post’s timezone in variable <code>date</code> of its Front Matter block. Format: <code>+/-TTTT</code>, e.g. <code>+0800</code>.</p><h3 id="categories-and-tags">Categories and Tags</h3><p>The <code>categories</code> of each post are designed to contain up to two elements, and the number of elements in <code>tags</code> can be zero to infinity. For instance:</p><pre class="code"><code>---
categories: [Animal, Insect]
tags: [bee]
---
</code></pre><h3 id="author-information">Author Information</h3><p>The author information of the post usually does not need to be filled in the <em>Front Matter</em> , they will be obtained from variables <code>social.name</code> and the first entry of <code>social.links</code> of the configuration file by default. But you can also override it as follows:</p><p>Adding author information in <code>_data/authors.yml</code> (If your website doesn’t have this file, don’t hesitate to create one).</p><pre class="code"><code>&lt;author_id&gt;:
  name: &lt;full name&gt;
  twitter: &lt;twitter_of_author&gt;
  url: &lt;homepage_of_author&gt;
</code></pre><p>And then use <code>author</code> to specify a single entry or <code>authors</code> to specify multiple entries:</p><pre class="code"><code>---
author: &lt;author_id&gt;                     # for single entry
# or
authors: [&lt;author1_id&gt;, &lt;author2_id&gt;]   # for multiple entries
---
</code></pre><p>Having said that, the key <code>author</code> can also identify multiple entries.</p><blockquote class="prompt-info"><p>The benefit of reading the author information from the file <code>_data/authors.yml</code> is that the page will have the meta tag <code>twitter:creator</code>, which enriches the <a href="https://developer.twitter.com/en/docs/twitter-for-websites/cards/guides/getting-started#card-and-content-attribution" target="_blank" rel="noopener noreferrer">Twitter Cards</a> and is good for SEO.</p></blockquote><h2 id="table-of-contents">Table of Contents</h2><p>By default, the <strong>T</strong>able <strong>o</strong>f <strong>C</strong>ontents (TOC) is displayed on the right panel of the post. If you want to turn it off globally, go to <code>_config.yml</code> and set the value of variable <code>toc</code> to <code>false</code>. If you want to turn off TOC for a specific post, add the following to the post’s <a href="https://jekyllrb.com/docs/front-matter/" target="_blank" rel="noopener noreferrer">Front Matter</a>:</p><pre class="code"><code>---
toc: false
---
</code></pre><h2 id="comments">Comments</h2><p>The global switch of comments is defined by variable <code>comments.active</code> in the file <code>_config.yml</code>. After selecting a comment system for this variable, comments will be turned on for all posts.</p><p>If you want to close the comment for a specific post, add the following to the <strong>Front Matter</strong> of the post:</p><pre class="code"><code>---
comments: false
---
</code></pre><h2 id="mathematics">Mathematics</h2><p>For website performance reasons, the mathematical feature won’t be loaded by default. But it can be enabled by:</p><pre class="code"><code>---
math: true
---
</code></pre><h2 id="mermaid">Mermaid</h2><p><a href="https://github.com/mermaid-js/mermaid" target="_blank" rel="noopener noreferrer"><strong>Mermaid</strong></a> is a great diagrams generation tool. To enable it on your post, add the following to the YAML block:</p><pre class="code"><code>---
mermaid: true
---
</code></pre><p>Then you can use it like other markdown languages: surround the graph code with <code>\`\`\`mermaid</code> and <code>\`\`\`</code>.</p><h2 id="images">Images</h2><h3 id="caption">Caption</h3><p>Add italics to the next line of an image，then it will become the caption and appear at the bottom of the image:</p><pre class="code"><code>![img-description](/path/to/image)
_Image Caption_
</code></pre><h3 id="size">Size</h3><p>In order to prevent the page content layout from shifting when the image is loaded, we should set the width and height for each image.</p><pre class="code"><code>![Desktop View](/assets/img/sample/mockup.png){: width="700" height="400" }
</code></pre><blockquote class="prompt-info"><p>For an SVG, you have to at least specify its <em>width</em>, otherwise it won’t be rendered.</p></blockquote><p>Starting from <em>Chirpy v5.0.0</em>, <code>height</code> and <code>width</code> support abbreviations (<code>height</code> → <code>h</code>, <code>width</code> → <code>w</code>). The following example has the same effect as the above:</p><pre class="code"><code>![Desktop View](/assets/img/sample/mockup.png){: w="700" h="400" }
</code></pre><h3 id="position">Position</h3><p>By default, the image is centered, but you can specify the position by using one of the classes <code>normal</code>, <code>left</code>, and <code>right</code>.</p><blockquote class="prompt-warning"><p>Once the position is specified, the image caption should not be added.</p></blockquote><ul><li><p><strong>Normal position</strong></p><p>Image will be left aligned in below sample:</p><pre class="code"><code>![Desktop View](/assets/img/sample/mockup.png){: .normal }
</code></pre><li><p><strong>Float to the left</strong></p><pre class="code"><code>![Desktop View](/assets/img/sample/mockup.png){: .left }
</code></pre><li><p><strong>Float to the right</strong></p><pre class="code"><code>![Desktop View](/assets/img/sample/mockup.png){: .right }
</code></pre></ul><h3 id="darklight-mode">Dark/Light mode</h3><p>You can make images follow theme preferences in dark/light mode. This requires you to prepare two images, one for dark mode and one for light mode, and then assign them a specific class (<code>dark</code> or <code>light</code>):</p><pre class="code"><code>![Light mode only](/path/to/light-mode.png){: .light }
![Dark mode only](/path/to/dark-mode.png){: .dark }
</code></pre><h3 id="shadow">Shadow</h3><p>The screenshots of the program window can be considered to show the shadow effect:</p><pre class="code"><code>![Desktop View](/assets/img/sample/mockup.png){: .shadow }
</code></pre><h3 id="cdn-url">CDN URL</h3><p>If you host the images on the CDN, you can save the time of repeatedly writing the CDN URL by assigning the variable <code>img_cdn</code> of <code>_config.yml</code> file:</p><pre class="code"><code>img_cdn: https://cdn.com
</code></pre><p>Once <code>img_cdn</code> is assigned, the CDN URL will be added to the path of all images (images of site avatar and posts) starting with <code>/</code>.</p><p>For instance, when using images:</p><pre class="code"><code>![The flower](/path/to/flower.png)
</code></pre><p>The parsing result will automatically add the CDN prefix <code>https://cdn.com</code> before the image path:</p><pre class="code"><code>&lt;img src="https://cdn.com/path/to/flower.png" alt="The flower"&gt;
</code></pre><h3 id="image-path">Image Path</h3><p>When a post contains many images, it will be a time-consuming task to repeatedly define the path of the images. To solve this, we can define this path in the YAML block of the post:</p><pre class="code"><code>---
img_path: /img/path/
---
</code></pre><p>And then, the image source of Markdown can write the file name directly:</p><pre class="code"><code>![The flower](flower.png)
</code></pre><p>The output will be:</p><pre class="code"><code>&lt;img src="/img/path/flower.png" alt="The flower"&gt;
</code></pre><h3 id="preview-image">Preview Image</h3><p>If you want to add an image at the top of the post, please provide an image with a resolution of <code>1200 x 630</code>. Please note that if the image aspect ratio does not meet <code>1.91 : 1</code>, the image will be scaled and cropped.</p><p>Knowing these prerequisites, you can start setting the image’s attribute:</p><pre class="code"><code>---
image:
  path: /path/to/image
  alt: image alternative text
---
</code></pre><p>Note that the <code>img_path</code> can also be passed to the preview image, that is, when it has been set, the attribute <code>path</code> only needs the image file name.</p><p>For simple use, you can also just use <code>image</code> to define the path.</p><pre class="code"><code>---
image: /path/to/image
---
</code></pre><h3 id="lqip">LQIP</h3><p>For preview images:</p><pre class="code"><code>---
image:
  lqip: /path/to/lqip-file # or base64 URI
---
</code></pre><blockquote><p>You can observe LQIP in the preview image of post <a href="/posts/text-and-typography/"><em>Text and Typography</em></a>.</p></blockquote><p>For normal images:</p><pre class="code"><code>![Image description](/path/to/image){: lqip="/path/to/lqip-file" }
</code></pre><h2 id="pinned-posts">Pinned Posts</h2><p>You can pin one or more posts to the top of the home page, and the fixed posts are sorted in reverse order according to their release date. Enable by:</p><pre class="code"><code>---
pin: true
---
</code></pre><h2 id="prompts">Prompts</h2><p>There are several types of prompts: <code>tip</code>, <code>info</code>, <code>warning</code>, and <code>danger</code>. They can be generated by adding the class <code>prompt-{type}</code> to the blockquote. For example, define a prompt of type <code>info</code> as follows:</p><pre class="code"><code>&gt; Example line for prompt.
{: .prompt-info }
</code></pre><h2 id="syntax">Syntax</h2><h3 id="inline-code">Inline Code</h3><pre class="code"><code>\`inline code part\`
</code></pre><h3 id="filepath-hightlight">Filepath Hightlight</h3><pre class="code"><code>\`/path/to/a/file.extend\`{: .filepath}
</code></pre><h3 id="code-block">Code Block</h3><p>Markdown symbols <code>\`\`\`</code> can easily create a code block as follows:</p><pre class="code"><code>\`\`\`
This is a plaintext code snippet.
\`\`\`
</code></pre><h4 id="specifying-language">Specifying Language</h4><p>Using <code>\`\`\`{language}</code> you will get a code block with syntax highlight:</p><pre class="code"><code>\`\`\`yaml
key: value
\`\`\`
</code></pre><blockquote class="prompt-danger"><p>The Jekyll tag <code>{% highlight %}</code> is not compatible with this theme.</p></blockquote><h4 id="line-number">Line Number</h4><p>By default, all languages except <code>plaintext</code>, <code>console</code>, and <code>terminal</code> will display line numbers. When you want to hide the line number of a code block, add the class <code>nolineno</code> to it:</p><pre class="code"><code>\`\`\`shell
echo 'No more line numbers!'
\`\`\`
{: .nolineno }
</code></pre><h4 id="specifying-the-filename">Specifying the Filename</h4><p>You may have noticed that the code language will be displayed at the top of the code block. If you want to replace it with the file name, you can add the attribute <code>file</code> to achieve this:</p><pre class="code"><code>\`\`\`shell
# content
\`\`\`
{: file="path/to/file" }
</code></pre><h4 id="liquid-codes">Liquid Codes</h4><p>If you want to display the <strong>Liquid</strong> snippet, surround the liquid code with <code>{% raw %}</code> and <code>{% endraw %}</code>:</p><pre class="code"><code>{% raw %}
\`\`\`liquid
{% if product.title contains 'Pack' %}
  This product's title contains the word Pack.
{% endif %}
\`\`\`
{% endraw %}
</code></pre><p>Or adding <code>render_with_liquid: false</code> (Requires Jekyll 4.0 or higher) to the post’s YAML block.</p><h2 id="videos">Videos</h2><p>You can embed a video with the following syntax:</p><pre class="code"><code>{% include embed/{Platform}.html id='{ID}' %}
</code></pre><p>Where <code>Platform</code> is the lowercase of the platform name, and <code>ID</code> is the video ID.</p><p>The following table shows how to get the two parameters we need in a given video URL, and you can also know the currently supported video platforms.</p><div class="blog-table"><table><thead><tr><th>Video URL<th>Platform<th style="text-align: left">ID<tbody><tr><td><a href="https://www.youtube.com/watch?v=H-B46URT4mg" target="_blank" rel="noopener noreferrer">https://www.<strong>youtube</strong>.com/watch?v=<strong>H-B46URT4mg</strong></a><td><code>youtube</code><td style="text-align: left"><code>H-B46URT4mg</code><tr><td><a href="https://www.twitch.tv/videos/1634779211" target="_blank" rel="noopener noreferrer">https://www.<strong>twitch</strong>.tv/videos/<strong>1634779211</strong></a><td><code>twitch</code><td style="text-align: left"><code>1634779211</code></table></div><h2 id="learn-more">Learn More</h2><p>For more knowledge about Jekyll posts, visit the <a href="https://jekyllrb.com/docs/posts/" target="_blank" rel="noopener noreferrer">Jekyll Docs: Posts</a>.</p>`,
        },
    ] as BlogPost[],
};
