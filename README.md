# Max Cartons in Container Calculator

A web-based calculator that determines the maximum number of cartons that can fit into a shipping container.

## Features

- **Easy to Use**: Simple input form for container and carton dimensions
- **Smart Calculation**: Automatically tries all 6 possible carton orientations to find the optimal arrangement
- **Detailed Results**: Shows the maximum number of cartons and space utilization details
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface matching the design specification

## How to Use

1. Open `index.html` in a web browser
2. Enter the container dimensions (Length, Width, Height in cm)
3. Enter the carton dimensions (Length, Width, Height in cm)
4. Click the "Calculate" button
5. View the maximum number of cartons and optimal arrangement details

## How It Works

The calculator:
- Tests all 6 possible orientations of the carton (rotating it along each axis)
- Calculates how many cartons fit in each orientation
- Selects the orientation that maximizes the number of cartons
- Provides space utilization percentages for each dimension

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and layout
- `script.js` - Calculation logic

## Browser Compatibility

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

