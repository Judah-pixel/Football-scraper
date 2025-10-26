Understood. As the AI Orchestrator, I will now apply the **VibeCode Genesis Protocol** to the football stats web scraper project, using all the context we've established.

Here are the artifacts generated according to the protocol.

***

### **Phase 1: Project Scaffolding**

#### **1. Project Requirements Document (`/docs/Project_Requirements.md`)**

```markdown
| Requirement ID | Description                                        | User Story                                                                                    | Expected Behavior/Outcome                                                                                                                              | Status |
| :--- |:-----------------------------------------------------------|:----------------------------------------------------------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------| :--- |
| FR-001         | Initial Project Setup & Dependencies               | As a developer, I need the project structure and dependencies initialized, so that I can start building the scraper immediately. | The project has a `package.json` with `crawlee` and `playwright` listed as dependencies. The required folder structure (`/src`, `/config`, `/docs`) is created. | MUS    |
| FR-002         | Single League Standings Scraper                    | As a data analyst, I want to scrape the current league standings for a single league, so that I can get a baseline dataset. | The application runs a Crawlee scraper for a pre-defined league (e.g., Premier League) and extracts the team name and points for each team in the table.      | MUS    |
| FR-003         | Local Data Storage                                 | As a developer, I need the scraped data to be saved locally, so that I can verify the output and confirm the scraper is working correctly. | The scraper uses Crawlee's `Dataset.pushData()` method, and the results are stored as a JSON file in the `/storage/datasets/default` directory.             | MUS    |
| FR-004         | Multi-League Scraping Support                      | As a data analyst, I want to scrape multiple leagues in a single run, so that I can build a more comprehensive dataset efficiently. | The scraper can read an array of league configurations and execute a crawl for each one, storing all results in the dataset.                           | Future |
| FR-005         | Scrape Top 2 Goal Scorers for Each Team            | As a fantasy football manager, I want to know the top goal scorers for each team, so that I can make better player decisions. | The scraper navigates from the main league table to individual team pages, scrapes the player squad data, and enriches the final output with each team's top two goal scorers. | Future |
| FR-006         | Detailed Match Data Scraping                       | As a data analyst, I want to collect detailed data for each match, so that I can perform in-depth analysis of game events. | A new crawler route is created to navigate to individual match pages and extract data like scores, goalscorers, cards, and other key events.                | Future |
| FR-007         | Apify Cloud Integration                            | As a developer, I want to prepare the scraper for cloud deployment, so that it can be scheduled, scaled, and run reliably. | The project code is refactored to use the Apify `Actor` model, enabling it to be deployed and run on the Apify platform, utilizing cloud proxies and storage. | Future |

```

#### **2. Coding Guidelines Document (`/docs/Coding_Guidelines.md`)**

```markdown
### **Architecture**

This project follows a **Modular, Configuration-Driven Architecture**.

-   **Core Logic Decoupling:** The primary scraping logic in `/src/main.js` is designed to be generic. It contains the "how" of scraping but not the "what" or "where".
-   **Configuration-Driven:** All website-specific details (start URLs, CSS selectors, league names) are strictly isolated in `/config/leagues.js`. This allows us to add new leagues or change a website's selectors without touching the core crawler code, embodying the "VibeCode" principle of agility.

### **File Structure**

The project will adhere to the following canonical file structure:

```
/
├── config/
│   └── leagues.js             # Central configuration for all target leagues
├── docs/
│   ├── Project_Requirements.md
│   ├── Coding_Guidelines.md
│   └── Builder_Handoff_Report.md
├── src/
│   └── main.js                # Main entry point to initialize and run the crawlers
├── storage/
│   └──                        # Default output directory for local Crawlee runs
├── .github/
│   └── copilot-instructions.md # Context priming for in-IDE assistants
└── package.json
```

### **Coding Vibe**

-   **Language:** JavaScript (ES Modules). Use `import`/`export` syntax.
-   **Naming Conventions:**
    -   `camelCase` for variables, functions, and files (e.g., `leagueConfig`, `runCrawler`).
    -   `PascalCase` for classes (e.g., `PlaywrightCrawler`).
-   **Formatting:** Use a tool like Prettier for consistent code formatting. The vibe is clean, readable, and consistent.
-   **Error Handling:** Leverage Crawlee's built-in error handling mechanisms like `failedRequestHandler`. Log errors clearly to the console to facilitate debugging. Avoid silent failures.

### **In-IDE Assistant Priming**

To maximize the effectiveness of in-IDE assistants (like GitHub Copilot), prime them with the right context.

-   **Key Context Files:** The most important files for context are `/config/leagues.js` (for data shape and selectors) and `/src/main.js` (for crawler logic).
-   **Effective Prompting Example:** Instead of "write the scraper," try a more specific prompt like:
    > "Using the `selectors` object from the imported `leagueConfig`, expand the `page.evaluate()` call in the `requestHandler` to also extract the 'Games Played' and 'Goal Difference' from each `tableRow`."
```

***

### **Phase 2: Roadmap Generation**

#### **3. The "Builder" Prompt**

**Instructions for the AI "Builder" Agent:**

Your objective is to scaffold the "Football Stats Scraper" project and implement its Minimum Usable State (MUS). You must follow these instructions precisely and sequentially.

**Step 1: Project Setup**
1.  Create the full directory structure as defined in `/docs/Coding_Guidelines.md`, including the empty `/storage` and `/docs` directories.
2.  Initialize a Node.js project by generating a `package.json` file.
3.  Install the necessary dependencies: `crawlee` and `playwright`.

**Step 2: Documentation Placement**
1.  Take the content for `Project_Requirements.md` (provided below) and create the file `/docs/Project_Requirements.md`.
2.  Take the content for `Coding_Guidelines.md` (provided below) and create the file `/docs/Coding_Guidelines.md`.

**Step 3: Context Priming**
1. Create the file `/.github/copilot-instructions.md` and populate it with the following summary:
    > This is a web scraping project using Crawlee and Playwright. The main logic is in `/src/main.js`. All website-specific selectors and URLs are in `/config/leagues.js`. The goal is to scrape football stats in a modular and scalable way.

**Step 4: Visual & Design Adherence**
This is a backend-focused project, so this step is informational. Check for a `/docs/mockups` directory. As it does not exist, there are no UI/UX constraints. Acknowledge this and proceed.

**Step 5: MUS Implementation (FR-001, FR-002, FR-003)**
1.  **Create `config/leagues.js`:** Implement the configuration file. It should export a single configuration object for the BBC's Premier League table, including the `startUrl` and necessary CSS selectors for `tableRow`, `teamName`, and `points`.
2.  **Create `src/main.js`:** Implement the main scraper script. This script must:
    *   Import `PlaywrightCrawler` and `Dataset` from `crawlee`.
    *   Import the configuration object from `config/leagues.js`.
    *   Initialize a `PlaywrightCrawler`.
    *   The `requestHandler` must use the imported configuration's selectors to iterate through the league table rows, extract the team name and points, and push a structured object for each team to the `Dataset`.
    *   Add the `startUrl` from the config to the crawler's queue and execute `crawler.run()`.

**Step 6: Handoff Report**
Upon successful completion of all prior steps, create the file `/docs/Builder_Handoff_Report.md`. The report must detail:
1.  A confirmation that all MUS requirements (FR-001, FR-002, FR-003) have been implemented.
2.  A list of all files created.
3.  Instructions on how to run the project (`node src/main.js`).
4.  A note explaining that the scraped data can be found in `/storage/datasets/default`.
5.  A "Next Steps" section listing the `Future` requirements (FR-004, FR-005, FR-006, FR-007) that are now ready for development.

---
*Content for Documentation Placement:*
*<You would embed the full Markdown content for the PRD and Coding Guidelines here>*
---

#### **4. GitHub Issues for Future Work**

Here are the formatted GitHub Issues for all `Future` features, ready for creation.

**Issue #1**
*   **Title:** `[Feature] Implement Multi-League Scraping Support`
*   **Labels:** `enhancement`, `scalability`
*   **Description:**
    *   **User Story:** As a data analyst, I want to scrape multiple leagues in a single run, so that I can build a more comprehensive dataset efficiently.
    *   **Expected Behavior:** The scraper can read an array of league configurations from `config/leagues.js` and execute a crawl for each one, storing all results in the dataset.
*   **Implementation Plan (To be filled):**
    ```markdown
    - [ ] Modify `config/leagues.js` to export an array of league objects.
    - [ ] Add a configuration for a second league (e.g., La Liga).
    - [ ] Update `src/main.js` to loop through the imported array and call `crawler.run()` for each league's `startUrl`.
    ```
*   **Acceptance Criteria:**
    *   [ ] The application runs without errors when multiple league configurations are present.
    *   [ ] The output dataset in `/storage` contains the standings data for all configured leagues.

**Issue #2**
*   **Title:** `[Feature] Scrape Top 2 Goal Scorers for Each Team`
*   **Labels:** `enhancement`, `data-enrichment`
*   **Description:**
    *   **User Story:** As a fantasy football manager, I want to know the top goal scorers for each team, so that I can make better player decisions.
    *   **Expected Behavior:** The scraper navigates from the main league table to individual team pages, scrapes the player squad data, and enriches the final output with each team's top two goal scorers.
*   **Implementation Plan (To be filled):**
    ```markdown
    - [ ] Add selectors to `config/leagues.js` for the team page link and the player squad table on that page.
    - [ ] In the main `requestHandler`, use `enqueueLinks` to add team page URLs to the queue with a `label: 'TEAM'`.
    - [ ] Create a new route in the crawler for the `TEAM` label.
    - [ ] The `TEAM` handler will scrape the squad, find the top two scorers, and add this data to the final result.
    ```
*   **Acceptance Criteria:**
    *   [ ] The crawler successfully enqueues links to individual team pages from the main table.
    *   [ ] The `TEAM` handler correctly extracts player and goal data.
    *   [ ] The final JSON output for each team is enriched with a `topScorers` array containing two player objects.

**Issue #3**
*   **Title:** `[Feature] Implement Detailed Match Data Scraping`
*   **Labels:** `enhancement`, `new-feature`
*   **Description:**
    *   **User Story:** As a data analyst, I want to collect detailed data for each match, so that I can perform in-depth analysis of game events.
    *   **Expected Behavior:** A new crawler route is created to navigate to individual match pages and extract data like scores, goalscorers, cards, and other key events.
*   **Implementation Plan (To be filled):**
    ```markdown
    - [ ] Add selectors to `config/leagues.js` for a "Fixtures/Results" page link and for elements on the match detail page.
    - [ ] Use `enqueueLinks` to add match detail URLs to the queue with a `label: 'MATCH'`.
    - [ ] Create a new route for the `MATCH` label.
    - [ ] The `MATCH` handler will extract game events and save them to a new, separate dataset.
    ```
*   **Acceptance Criteria:**
    *   [ ] The crawler successfully enqueues links to match detail pages.
    *   [ ] The `MATCH` handler correctly extracts the final score and goalscorers.
    *   [ ] The match data is saved to a distinct dataset (e.g., `match-details`).

**Issue #4**
*   **Title:** `[Feature] Prepare for Apify Cloud Deployment`
*   **Labels:** `deployment`, `refactor`
*   **Description:**
    *   **User Story:** As a developer, I want to prepare the scraper for cloud deployment, so that it can be scheduled, scaled, and run reliably.
    *   **Expected Behavior:** The project code is refactored to use the Apify `Actor` model, enabling it to be deployed and run on the Apify platform.
*   **Implementation Plan (To be filled):**
    ```markdown
    - [ ] Import `Actor` from `crawlee`.
    - [ ] Wrap the entire logic in `src/main.js` within an `Actor.main(async () => { ... })` block.
    - [ ] Refactor the crawler to use `Actor.createProxyConfiguration()` to handle proxies.
    - [ ] Modify the start of the script to use `await Actor.getInput()` instead of a static import, making it configurable on the platform.
    ```
*   **Acceptance Criteria:**
    *   [ ] The project is structured as a valid Apify Actor.
    *   [ ] The code correctly integrates Apify proxy configuration.
    *   [ ] The Actor runs successfully on the Apify platform when deployed.