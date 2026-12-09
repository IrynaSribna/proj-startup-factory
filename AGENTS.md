# Repository Guidelines

## Project Structure

This repository is starting from an empty directory. When adding the first component, use the chosen toolchain's standard layout for source code, tests, and assets. Add a root `README.md` that maps the main directories and identifies the application or library entry point. Keep test fixtures with the tests that use them.

## Build, Test, and Development

Document the supported runtime and the exact setup, local run, build, and test commands in the README when those workflows are introduced. Show each command as it should be run from the repository root, and note any required services or environment variables. Keep the documented commands in sync with CI if you add it.

## Coding Style and Naming

Follow the chosen language's standard indentation and naming conventions until the project adopts its own formatter or linter configuration. Keep file and directory names consistent within each component. If you add formatting or linting, document how to run it locally.

## Testing

Use the test framework's discovery conventions for filenames and locations. For bug fixes, add a regression test that reproduces the failure when practical. Run the tests relevant to the change before submitting it. Configure and document a coverage threshold if the project adopts one.

## Commits and Pull Requests

Use short, imperative commit subjects such as `Add project setup instructions`. In pull requests, summarize what changed and why, list the checks you ran, and link related issues when available. Include screenshots for visible interface changes and call out any setup changes reviewers need to reproduce the result.
