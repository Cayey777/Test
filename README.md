# Paving Quote Calculator

A professional web application for generating quotes for paving services, including seal coating and crack filling. Now with save/load functionality, PDF export, and email/SMS sharing capabilities.

## Features

- **Seal Coating Quotes**: Calculate costs based on square footage
- **Crack Filling Quotes**: Calculate costs based on linear footage
- **Flexible Pricing**: Easily adjust prices per unit
- **Tax Calculation**: Built-in tax rate configuration
- **Customer Information**: Track customer details, email, phone, and job addresses
- **Save & Load Quotes**: Save quotes to browser storage and load them later
- **PDF Export**: Generate professional PDF quotes
- **Email Integration**: Send quotes via email with pre-formatted content
- **SMS Integration**: Send quote summaries via SMS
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

### Basic Usage

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No installation or server required

2. **Enter Customer Information**
   - Customer name (required)
   - Email address (for email quotes)
   - Phone number (for SMS quotes)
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

6. **Add Notes** (Optional)
   - Enter any additional notes or special requirements

### Advanced Features

#### Save Quotes
1. Click "Save Quote" button
2. Enter a name for the quote (auto-filled with customer name)
3. Click "Save" to store the quote in browser local storage
4. Quotes persist between browser sessions

#### Load Saved Quotes
1. Click "Load Saved" button
2. Browse your saved quotes
3. Click "Load" to restore a quote
4. Click "Delete" to remove a saved quote

#### Export to PDF
1. Complete the quote information
2. Click "Export PDF" button
3. A professionally formatted PDF will be downloaded
4. PDF filename includes customer name and date

#### Email Quote
1. Enter customer email address
2. Click "Email Quote" button
3. Your default email client opens with pre-formatted quote
4. Review and send the email

#### SMS Quote
1. Enter customer phone number
2. Click "SMS Quote" button
3. Your SMS app opens with a brief quote summary
4. Review and send the message

## Keyboard Shortcuts

- `Ctrl/Cmd + P`: Print quote
- `Ctrl/Cmd + S`: Save quote
- `Ctrl/Cmd + O`: Open/Load saved quotes
- `Ctrl/Cmd + E`: Export to PDF
- `Escape`: Close modal dialogs

## File Structure

```
paving-quote-app/
├── index.html      # Main application page
├── styles.css      # Styling and layout
├── script.js       # Quote calculation and features logic
└── README.md       # This file
```

## Technical Details

- **Dependencies**: jsPDF library (loaded via CDN)
- **Client-Side Only**: All calculations happen in the browser
- **Local Storage**: Quotes saved in browser localStorage
- **Print Optimized**: Clean print layout for professional quotes
- **Email/SMS**: Uses mailto: and sms: protocols for integration

## Data Storage

- Quotes are saved in browser's localStorage
- Data persists between sessions
- No server or cloud storage required
- Data remains on your device only
- Clear browser data will remove saved quotes

## Browser Compatibility

Works with all modern browsers:
- Chrome/Edge (latest) - Full support
- Firefox (latest) - Full support
- Safari (latest) - Full support (SMS may work differently on desktop)
- Opera (latest) - Full support

**Note**: Email and SMS features use system protocols:
- Email opens default mail client (Outlook, Mail, Gmail, etc.)
- SMS works best on mobile devices or computers with messaging apps

## Customization

### Changing Default Prices

Edit the default values in `index.html`:

```html
<input type="number" id="sealCoatPrice" value="0.25" step="0.01" min="0">
<input type="number" id="crackFillPrice" value="1.50" step="0.01" min="0">
```

### Customizing PDF Output

Edit the `exportToPDF()` function in `script.js` to modify:
- Header text and styling
- Company information
- Layout and formatting
- Colors and fonts

### Customizing Email Template

Edit the `emailQuote()` function in `script.js` to modify:
- Email subject line
- Message body content
- Company signature

### Customizing SMS Template

Edit the `smsQuote()` function in `script.js` to modify:
- Message content
- Character length (keep under 160 for single SMS)

### Adding More Services

1. Add a new service card in `index.html`
2. Create corresponding calculation logic in `script.js`
3. Update the `calculateQuote()` function
4. Update the `getCurrentQuoteData()` and `loadQuoteData()` functions
5. Update PDF and email templates to include new service

## Security Notes

- All data is stored locally in the browser
- No data is transmitted to external servers (except via email/SMS when initiated)
- Email and SMS use standard system protocols
- Recommended for internal use or trusted networks
- Consider adding authentication for production use

## Troubleshooting

### PDF Export Not Working
- Ensure you're using a modern browser
- Check browser console for errors
- Verify jsPDF library is loading from CDN
- Check internet connection (required for CDN)

### Email/SMS Not Opening
- Ensure default email client is configured
- On mobile, ensure messaging app permissions are granted
- Some browsers may block mailto: and sms: links - check browser settings

### Quotes Not Saving
- Check if localStorage is enabled in browser
- Check available storage space
- Try clearing browser cache and cookies
- Private/Incognito mode may not persist localStorage

### Saved Quotes Disappeared
- localStorage is browser-specific - quotes won't transfer between browsers
- Clearing browser data removes saved quotes
- Consider exporting important quotes to PDF for backup

## Future Enhancements

Potential features for future versions:
- Cloud backup for quotes
- Multiple service variations (single coat, double coat, etc.)
- Labor cost calculations
- Material cost tracking
- Quote templates
- Company branding customization
- Quote expiration dates
- Customer database
- Quote comparison tools
- Analytics and reporting

## License

This project is open source and available for use in paving businesses.

## Support

For questions or issues, please contact your development team.

---

**Version**: 2.0
**Last Updated**: 2025-10-21
**Features Added**: Save/Load, PDF Export, Email/SMS Integration
