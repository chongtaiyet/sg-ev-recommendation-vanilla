# Singapore EV Recommendation - Vanilla JavaScript Version

A comprehensive electric vehicle recommendation platform for the Singapore market, built with pure HTML, CSS, and JavaScript (no dependencies).

## Features

- **25+ EV Models**: Browse all latest and upcoming electric vehicles available in Singapore
- **Advanced Filtering**: Filter by vehicle type, availability, launch period, price range, and minimum range
- **Real-time Sorting**: Sort by price, range, name, or launch date
- **Detailed Specifications**: View comprehensive vehicle information including power, torque, charging times, and seating capacity
- **Interactive Modals**: Click any vehicle to see detailed specifications and highlights
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **No Dependencies**: Pure vanilla JavaScript, HTML, and CSS - no frameworks or libraries required

## Project Structure

```
sg-ev-recommendation-vanilla/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styling (vanilla CSS)
├── js/
│   ├── data.js         # EV data and constants
│   └── app.js          # Main application logic
└── README.md           # This file
```

## Getting Started

### Quick Start

1. **Extract the ZIP file** to your desired location
2. **Open `index.html`** in your web browser
3. Start browsing and filtering electric vehicles!

### Local Development

If you want to serve the files locally:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if installed)
npx http-server
```

Then open `http://localhost:8000` in your browser.

## How to Use

### Filtering Vehicles

1. **Vehicle Type**: Select from Sedan, SUV, Hatchback, Luxury, Performance, or MPV
2. **Availability**: Filter by Available or Coming Soon
3. **Launch Period**: Choose from Available, Q1 2026, Q2 2026, or Q3 2026
4. **Price Range**: Use the slider to set maximum price
5. **Minimum Range**: Set the minimum driving range required

### Sorting

Sort the results by:
- **Price** (Low to High)
- **Range** (High to Low)
- **Name** (A to Z)
- **Launch Date**

### Viewing Details

Click on any vehicle card to open a detailed modal with:
- Full vehicle description
- Pricing information
- Performance specifications (power, torque, range)
- Charging times
- Key highlights
- Launch date (for coming soon vehicles)

### Reset Filters

Click the reset button (↻) in the filter panel to clear all filters and return to the default view.

## File Descriptions

### index.html
Main HTML structure containing:
- Header with navigation
- Hero section
- Filter sidebar
- EV grid container
- Statistics section
- Footer
- Modal for detailed vehicle information

### css/styles.css
Complete styling with:
- CSS custom properties (variables) for colors and spacing
- Responsive grid layouts
- Smooth animations and transitions
- Mobile-first design approach
- Dark mode support ready

### js/data.js
Contains:
- `evModels` array with 21 vehicle objects
- Each vehicle includes: id, name, brand, category, price, range, power, torque, seating, launch date, status, and highlights
- `categories`, `statusOptions`, and `quarters` arrays for filter options

### js/app.js
Main application logic with:
- `EVApp` class managing all functionality
- Filter and sort logic
- Event listeners for user interactions
- Modal open/close functionality
- Dynamic HTML rendering

## Vehicle Categories

- **Sedan**: Traditional sedan body style
- **SUV**: Sport Utility Vehicle
- **Hatchback**: Compact hatchback style
- **Luxury**: Premium luxury vehicles
- **Performance**: High-performance sports vehicles
- **MPV**: Multi-Purpose Vehicle

## Vehicle Status

- **Available**: Currently available for purchase in Singapore
- **Coming Soon**: Expected to launch in Q1, Q2, or Q3 2026

## Browser Compatibility

Works on all modern browsers:
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Adding New Vehicles

Edit `js/data.js` and add a new object to the `evModels` array:

```javascript
{
  id: "unique-id",
  name: "Vehicle Name",
  brand: "Brand Name",
  category: "SUV",
  price: { min: 150000, max: 200000 },
  range: 450,
  chargingTime: { fast: 30, standard: 8 },
  power: 160,
  torque: 345,
  seating: 5,
  launchDate: "2026-01-15",
  status: "Available",
  quarter: "Q1 2026",
  highlights: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
  description: "Vehicle description here..."
}
```

### Changing Colors

Edit `css/styles.css` and modify the CSS custom properties in the `:root` selector:

```css
:root {
  --primary: #0052cc;        /* Primary blue */
  --accent: #00d084;         /* Accent green */
  --bg: #f8f9fa;             /* Background */
  --text: #1a1a1a;           /* Text color */
  /* ... other variables ... */
}
```

### Modifying Styling

All styles are in `css/styles.css`. The file is well-organized with comments for easy navigation:
- Typography
- Layout components
- Cards and modals
- Responsive breakpoints

## Performance

- **No external dependencies**: Faster loading
- **Minimal CSS**: Optimized file size
- **Vanilla JavaScript**: No framework overhead
- **Responsive design**: Optimized for all screen sizes

## License

This project is free to use and modify for personal and commercial purposes.

## Support

For issues or questions, refer to the code comments in:
- `js/app.js` - Main application logic
- `js/data.js` - Data structure
- `css/styles.css` - Styling reference

## Version

**Singapore EV Guide 2026 - Vanilla JavaScript Edition**
- Version: 1.0
- Last Updated: May 2026
- Data Accuracy: Q1 2026

---

Enjoy exploring Singapore's electric vehicle market! 🚗⚡
