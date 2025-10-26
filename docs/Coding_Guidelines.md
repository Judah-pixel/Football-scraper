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
