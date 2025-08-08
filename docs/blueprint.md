# **App Name**: Tasador CPCISJ

## Core Features:

- Password-Protected Access: Require login using Clerk before accessing the main panel.
- Interactive Property Map: Display a map with pins for each property, showing key details upon selection. Properties are stored in Firebase.
- Valuation Input Form: Provide a form for adding new property valuations, including geographic location (via map selection), property type, area, age, and estimated sale price.
- Real-time Data Update: Display newly added property data on the map and in a side panel list, both updating automatically.
- Property Filter: Allow users to filter properties by type and radius from a selected point on the map.
- AI-Driven Average Price Calculation: Calculate and display the average sale price per square meter (USD/m²) within the filter radius, including the highest and lowest values found; explain the calculation algorithm using a prompt and an AI tool.

## Style Guidelines:

- Soft blue (#64B5F6) to evoke trust and reliability in property valuation.
- Very light blue (#E3F2FD) for a clean, professional look.
- A complementary, vibrant orange (#FFB74D) for call-to-action buttons, providing a clear visual distinction.
- 'Inter' sans-serif font for clear and modern text.
- Use minimalist icons from a set like Font Awesome to represent property types and filter options.
- Implement a clean, panel-based layout using Shadcn UI components, with a map taking the main screen space and a side panel for property listings and filters.