# Paving Quote Calculator

A professional web application for generating quotes for paving services, including seal coating and crack filling.

## Features

- **Seal Coating Quotes**: Calculate costs based on square footage
- **Crack Filling Quotes**: Calculate costs based on linear footage
- **Flexible Pricing**: Easily adjust prices per unit
- **Tax Calculation**: Built-in tax rate configuration
- **Customer Information**: Track customer details and job addresses
- **Professional Output**: Print-friendly quote format
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Services Supported

### Seal Coating
- Measured in square feet
- Default price: $0.25 per sq ft (adjustable)
- Ideal for parking lots, driveways, and paved surfaces

### Crack Filling
- Measured in linear feet
- Default price: $1.50 per linear ft (adjustable)
- Essential for maintaining pavement integrity

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No installation or server required

2. **Enter Customer Information**
   - Customer name
   - Job address
   - Date (auto-populated with today's date)

3. **Configure Pricing** (Optional)
   - Adjust seal coating price per square foot
   - Adjust crack filling price per linear foot

4. **Enter Service Quantities**
   - Seal coating: Enter total area in square feet
   - Crack filling: Enter total length in linear feet

5. **Set Tax Rate** (Optional)
   - Enter applicable tax rate percentage
   - Tax will be automatically calculated

6. **Review and Print**
   - Review the calculated quote
   - Add any notes or special requirements
   - Click "Print Quote" to generate a printable version

## Keyboard Shortcuts

- `Ctrl/Cmd + P`: Print quote
- `Ctrl/Cmd + R`: Reset form (with confirmation)

## File Structure

```
paving-quote-app/
├── index.html      # Main application page
├── styles.css      # Styling and layout
├── script.js       # Quote calculation logic
└── README.md       # This file
```

## Technical Details

- **No Dependencies**: Pure HTML, CSS, and JavaScript
- **Client-Side Only**: All calculations happen in the browser
- **No Data Storage**: Data is not saved (for privacy)
- **Print Optimized**: Clean print layout for professional quotes

## Customization

### Changing Default Prices

Edit the default values in `index.html`:

```html
<input type="number" id="sealCoatPrice" value="0.25" step="0.01" min="0">
<input type="number" id="crackFillPrice" value="1.50" step="0.01" min="0">
```

### Adding More Services

1. Add a new service card in `index.html`
2. Create corresponding calculation logic in `script.js`
3. Update the `calculateQuote()` function

## Browser Compatibility

Works with all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Future Enhancements

Potential features for future versions:
- Save quotes to local storage
- Export quotes as PDF
- Multiple service variations (single coat, double coat, etc.)
- Labor cost calculations
- Material cost tracking
- Quote history and management
- Email quote functionality

## License

This project is open source and available for use in paving businesses.

## Support

For questions or issues, please contact your development team.
