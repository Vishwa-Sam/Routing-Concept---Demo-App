# Angular Task Management App: Routing Concepts

---

## Overview
This app was developed as a learning project to demonstrate and explain the full spectrum of Angular routing capabilities within a practical, task-driven application context. Its primary goal is to showcase route configuration, navigation, dynamic data handling, and advanced routing features such as query parameters, route guards, resolveFn, and programmatic navigation. The app integrates both signals and observables along with routing for modern, responsive data updates.

---

## Features
Display user tasks: View tasks per user and interact with individual items.

Add tasks: Create new tasks and add them to the user's list.

Remove tasks: Delete unwanted tasks directly from the list.

Date-based filtering: Filter tasks according to their date, improving organization and usability.

---

## Routing Concepts Covered

Defining Routes: Multiple routes configured to switch between task views, user lists, and details.

Dynamic Data & Route Parameters: Routes accept user/task IDs and other parameters to dynamically display data.

Query Parameters: Tasks and lists can be filtered using query strings, enabling contextual navigation and stateful URLs.

resolveFn Usage: Data is resolved before route activation to streamline screen loading and improve user experience.

Programmatic Navigation: Components use Angular's router API to navigate between routes based on user actions or app state.

Route Guards: Critical routes are protected using guards to control user access and task list visibility.

Signals & Observables with Routing: The app demonstrates both Angular's reactive signals and RxJS observables for updating and reacting to route data or parameter changes.

---

## Technical Highlights
Utilizes Angular’s powerful router module for single-page navigation and state management.

Modular design: views, data, and navigation are decoupled for easy maintainability.

Seamless page navigation using links and programmatic router methods.

Handles loading and errors gracefully with guards and resolver functions.

Modern Angular features: combines signals (for fine-grained reactivity) and observables (for broader event streams) to keep UI in sync with route changes and dynamic parameters.

All features are explained and showcased through annotated, organized code and user-friendly UI.

---

## Learning Objectives
This project will help you understand:

How routing works in Angular applications, both basic and advanced techniques.

Best practices for passing dynamic data and query params through routes.

The difference between signals and observables, and when to use them alongside routing.

Setting up and using route guards and resolvers for robust navigation and user experience.

Programmatic navigation strategies for custom flows and redirection.

Conclusion
This app is not only a functional task manager but also a practical guide to mastering Angular routing, data updates, and navigation patterns in modern web development. It’s ideal as a reference or starting point for any Angular project requiring powerful and flexible routing solutions.
