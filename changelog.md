# Changelog

## Version 1.3.3 - 2026-12-15

### Added
- **Results dock**: fixed bottom-center action dock (redo, home, download) with hint row and full-width top/bottom gradient fades.
- **Test suites**: tests/e2e.sh (20 checks) and tests/features.sh (14 checks per commit era).

### Changed
- Fades sit under the rail, view dock, and version link (z-order fixes); softer alpha.
- Results Home icon clears quiz-active so the dock no longer leaks onto the chooser.

## Version 1.3.2 - 2026-12-15

### Added
- **Redo Quiz** button on the results screen replays the last-loaded set directly.
- **Arrow key navigation**: Up/Down map to previous/next question alongside Left/Right.
- **F key** flags/unflags the current question.
- **Cache busting**: versioned query strings on all js script tags so reloads pick up changes.

### Changed
- Option-row highlights (correct/incorrect and hover) are rounded 10px bands with 8px gaps between rows; the hairline separator fades on hover instead of flashing.
- Selected answer index badge in reveal-at-end mode is dark blue instead of bright fill.
- Answered rail block is neutral in reveal-at-end mode; green/red only once revealed.
- Next button unhides on first answer (was hidden until re-render).
- Results screen formatted: centered heading, score card with top glow, filter and action rows as classes; "Your answer:" / "Correct answer:" labels bold with green/rust values; home action is an icon button.

## Version 1.3.0 - 2026-12-15

### Added
- **Redesigned UI**: dark slate ground with blue accent, system sans face, tabbed chooser (Recommended default, Upload or Paste), master-detail Recommended panel with independently scrolling columns, glass overlay sidebar, view dock (home + sidebar toggle), sticky column titles with fade, animated tab panels and quiz entry.
- **GitHub token support**: `?gh_token=` or `localStorage.githubToken` raised API rate limit; directory listings cached 10 min in localStorage.
- **Home button** in the view dock returns to the chooser from any quiz.

### Changed
- Local GeneTech bundled-directory loader removed (stashed).
- Next button always visible, disabled until answered; delayed-feedback mode can advance per question.
- Chooser and quiz shells lock to the viewport; only lists and the quiz column scroll.

## Version 1.2.7 - 2026-05-10

### Added
- **New Recommended Quizzes**: Added Molecular Biology (2026), Animal Cell Technology (2026), and Plant Cell Technology (2026) to the recommended quizzes list.

## Version 1.2.6 - 2026-01-04

### Added
- **Persistent Settings**: The application now saves user preferences (Shuffle Questions, Shuffle Choices, Delayed Feedback, Filter Incorrect Answers) and the last loaded GitHub URL (for Recommended Quizzes) to local storage, restoring them automatically on page reload.

### Fixed
- **UI Responsiveness**: Improved text wrapping for recommended quiz buttons and hot directory links to prevent horizontal overflow when using long quiz names.

## Version 1.2.5 - 2025-12-31

### Added
- **Per-Question Shuffle Control**: Added support for the `"shuffleOptions": false` JSON field, allowing individual questions to opt-out of answer shuffling and maintain their original order.

## Version 1.2.4 - 2025-12-25

### Added
- **Incorrect Answer Filter**: Added a "Show Only Incorrect Answers" checkbox to the results page, allowing users to focus on their mistakes.

### Changed
- **Score Display**: Enhanced the visual style of the final score display to make it more prominent and engaging.

### Fixed
- **Layout Stability**: Fixed layout issues that caused unintended horizontal scrolling and empty whitespace on the answer page.
- **Image Responsiveness**: Ensured images within questions and answers do not overflow their containers.
- **Box Sizing**: Applied a global `box-sizing: border-box` reset for consistent element sizing.

## Version 1.2.3 - 2025-12-15

### Added
- **Natural Sorting for Questions and Options**: Questions and their answer options are now numerically sorted (e.g., 1, 2, 10, 11) when shuffling is disabled. This applies to both the main quiz view and detailed results.
- **Natural Sorting for Hot Directory Listings**: Quiz files listed in the "hot directory" are now numerically sorted by their names, ensuring a logical order (e.g., quiz-1, quiz-2, quiz-10).

### Fixed
- **Modifier Key Conflict**: Prevented keyboard shortcuts (e.g., for option selection) from activating when modifier keys (Ctrl, Alt, Shift, Meta) are pressed, resolving conflicts with system-level shortcuts like Ctrl+C.

## Version 1.2.2 - 2025-12-14

### Added
- KaTeX Integration: Added support for rendering LaTeX mathematical equations in questions and answers.

## Version 1.2.1 - 2025-11-10

### Added
- **Load from GitHub URL**: Users can now load quizzes directly from a GitHub repository URL.
- **Recommended Quizzes**: A new section on the initial screen provides quick access to a predefined list of recommended quizzes.
- **Dynamic Quiz Listing**: When a GitHub directory URL is loaded, a list of available `.json` quiz files is displayed.

### Changed
- **Unified Input Field**: The text area for pasting JSON and the input for GitHub URLs have been combined into a single "universal" input field.
- **UI Refinements**: The initial setup screen has been reorganized to accommodate the new loading options.

## Version 1.2.0 - 2025-11-10

### Added
- **Mobile-Friendly Design**: Implemented responsive layout for optimal viewing on mobile devices.
- **Animated Progress Bar**: Progress bar now slides up/down with animation on mobile.
- **Hide/Show Progress Button**: Added a floating arrow button on mobile to toggle progress bar visibility.
- **Beautified Initial Page**: Redesigned the quiz loading screen with a modern aesthetic, new font, and improved layout.

### Changed
- **Progress Bar Positioning**: On mobile, the progress bar is now fixed at the bottom of the screen.
- **Font Consistency**: Answer option buttons now use the 'Poppins' font for a unified look.
- **UI/UX Refinements**:
    - Fixed `TypeError` by ensuring DOM elements are loaded before script execution.
    - Ensured file input element is completely hidden.
    - Corrected "Click to Upload" button placement on desktop.
    - Removed all code comments for a cleaner codebase.

## Version 1.1.0 - 2025-11-10

### Added
- **Application Version Display**: The current version number is now displayed in the bottom right corner of the screen.
- **Delayed Feedback Mode**: New option to hide answer correctness until the entire quiz is submitted.
- **Question Flagging**: Users can now flag questions for later review using a '🚩' button.
- **Submit All Button**: In delayed feedback mode, a "Submit All" button appears to finalize the quiz.
- **Enhanced Navigation**: The vertical progress bar now allows jumping to any question during the quiz.
- **Answered Question Indicator**: The progress bar now visually indicates which questions have been answered in delayed feedback mode.
- **Incomplete Quiz Confirmation**: A confirmation prompt appears if the user tries to submit an incomplete quiz.
- **File Upload Button**: Added a "Click to Upload" button as an alternative to drag-and-drop.

### Changed
- **Consistent Answer Shuffling**: Answer choices are now shuffled only once at the beginning of the quiz.
- **UI/UX Improvements**:
    - Optimized progress bar updates for smoother navigation.
    - Selected answers are no longer hoverable.
    - The flag button now uses emojis for a more compact design.

## Version 1.0.1 - 2025-11-08

### Added
- Implemented toggleable checkboxes for shuffling question order and answer choices.
- Added a visual indicator (red styling) for incorrect answer selections.
- Displayed the name of the loaded JSON file below the quiz title.
- Enabled drag and drop of new JSON files anytime, allowing quizzes to be loaded without page reload.

### Changed
- Expanded the drag-and-drop region to cover the entire page for improved usability.
- Set 'Shuffle Choices' to be enabled by default.
- Modified question counter and progress bar to display sequential question numbers (1, 2, 3...) when questions are shuffled.
- Ensured detailed results are displayed in the order questions were answered.

## Version 1.0.0 - 2025-11-05

- Initial release of the Quiz App.
- Features include loading quizzes from JSON files, a vertical progress bar, question navigation, and results summary with download option.