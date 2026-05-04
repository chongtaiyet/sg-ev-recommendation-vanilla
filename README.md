# Singapore EV Recommendation - Vanilla JavaScript

A comprehensive electric vehicle recommendation platform for the Singapore market, built with pure HTML, CSS, and JavaScript (no dependencies).

## Quick Start

1. Navigate to the `app/` folder
2. Open `index.html` in your web browser
3. Start browsing and filtering electric vehicles!

## Features

- **25+ EV Models**: Browse all latest and upcoming electric vehicles available in Singapore
- **Advanced Filtering**: Filter by vehicle type, availability, launch period, price range, and minimum range
- **Real-time Sorting**: Sort by price, range, name, or launch date
- **Detailed Specifications**: View comprehensive vehicle information
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Zero Dependencies**: Pure vanilla JavaScript, HTML, and CSS

## Project Structure

```
app/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Vanilla CSS styling
├── js/
│   ├── data.js         # EV data (21 vehicles)
│   └── app.js          # Application logic
└── README.md           # Documentation
```

## Usage

### Filtering
- **Vehicle Type**: Sedan, SUV, Hatchback, Luxury, Performance, MPV
- **Availability**: Available or Coming Soon
- **Launch Period**: Q1 2026, Q2 2026, Q3 2026
- **Price Range**: Use slider to set maximum price
- **Minimum Range**: Set minimum driving range

### Sorting
Sort by: Price, Range, Name, or Launch Date

### View Details
Click any vehicle card to see detailed specifications including power, torque, charging times, and key highlights.

## Browser Compatibility

Works on all modern browsers:
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Adding Vehicles
Edit `app/js/data.js` and add to the `evModels` array.

### Changing Colors
Edit `app/css/styles.css` and modify CSS custom properties in `:root`.

## License

MIT License - Free to use and modify

## Version

Singapore EV Guide 2026 - Vanilla JavaScript Edition v1.0
