# Application for tracking oversize/overweight permits

Mobile app prototype for the _Permit Elite_ product built with React Native (Expo) and TS.  
The project focuses on navigation flows (Stack + Tabs), parameter passing, and styled UI components.

## Navigation structure

- **Login (Stack)** – standalone authentication screen without bottom tabs - auth to be implemented
- **HomeTabs (Bottom Tabs)**:
  - `Home` – “Where to go?” screen with route inputs and recent locations.
  - `Trips` – trip history list with a “New trip” button.
  - `Regulations` – US map with states for overweight/oversize regulations.
  - `Account` – basic account information placeholder.
- Navigation is defined in `src/navigation/index.tsx` and screens in `src/navigation/screens`.

## Core UI components

- `LogoHeader` – app logo and title.
- `AuthInput` – reusable styled text input.
- `PrimaryButton` – primary action button used across screens.
- `TextLink` – inline text link for secondary actions.
- `OrDivider` – divider with centered label.
- `SocialButtonRow` – social login buttons (Google / Apple / Facebook).

## API integration

The **Trips** tab now loads trip data from a public REST API instead of local mock data.  
For this purpose the app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free fake online REST API suitable for demos and testing.

- Endpoint: `https://jsonplaceholder.typicode.com/posts?_limit=10`
- Library: `axios` (`src/api.ts`)
- Data flow:
  - `fetchTrips` in `src/api.ts` sends a GET request and returns an array of posts.
  - `TripsScreen` (`src/navigation/screens/Updates.tsx`) calls `fetchTrips` inside `useEffect`, stores the result in local state, and handles loading and error states.
  - The data is rendered with `FlatList` using a reusable `TripCard` component; each card navigates to `TripDetails` with the selected `itemId`.

This demonstrates basic REST API integration, state management after the request, list rendering with `FlatList`, and navigation to a details screen.

## Global state

### Theme – Context API

App theme (light / dark) is managed via React Context API.  
`ThemeProvider` wraps the root component and exposes `theme`, `toggleTheme` and `colors` (background, text, border, card).

The **Home** screen uses a `Switch` toggle to change the theme, and the same colors are applied to navigation, Home and Cart screens.

### Permits cart – Redux Toolkit

The permits cart is implemented with Redux Toolkit and `react-redux`.

- `cartSlice.ts` defines `addItem`, `removeItem`, `updateQuantity` and `clearCart`.
- `store/index.ts` configures the Redux store and is connected to the app via `<Provider>`.
- `CartScreen` uses `useSelector` / `useDispatch` (custom hooks) to:
  - add random permit items;
  - change quantity with `-` / `+`;
  - remove items from the cart;
  - calculate and display the total amount at the bottom of the screen.

## Screenshots

### Login screen

<img src="./screenshots/Login_Screen.png" alt="Login screen" width="300" />

### Home – Where to go - Theme toggle

<img src="./screenshots/Home_Screen.png" alt="Home theme toggle" width="300" />

### Cart – Permits cart (Redux)

<img src="./screenshots/Cart-Permits.png" alt="Cart permits screen" width="300" />

### Trips – History

<img src="./screenshots/Trips_Screen.png" alt="Trips screen" width="300" />

### Trip details

<img src="./screenshots/Trip_Details.png" alt="Trip details screen" width="300" />

### Regulations – Map

<img src="./screenshots/Regulations_Screen.png" alt="Regulations screen" width="300" />

### Account

<img src="./screenshots/Account_Screen.png" alt="Account screen" width="300" />
