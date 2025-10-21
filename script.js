// Initialize date to today
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('quoteDate').value = today;

    // Add event listeners for all input fields
    setupEventListeners();

    // Initial calculation
    calculateQuote();
});

function setupEventListeners() {
    // Get all input elements
    const inputs = [
        'sealCoatPrice',
        'crackFillPrice',
        'sealCoatArea',
        'crackFillLength',
        'taxRate'
    ];

    // Add input event listeners
    inputs.forEach(id => {
        const element = document.getElementById(id);
        element.addEventListener('input', calculateQuote);
    });

    // Button event listeners
    document.getElementById('printQuote').addEventListener('click', printQuote);
    document.getElementById('resetQuote').addEventListener('click', resetQuote);
    document.getElementById('saveQuote').addEventListener('click', openSaveModal);
    document.getElementById('loadQuote').addEventListener('click', openLoadModal);
    document.getElementById('exportPDF').addEventListener('click', exportToPDF);
    document.getElementById('emailQuote').addEventListener('click', emailQuote);
    document.getElementById('smsQuote').addEventListener('click', smsQuote);

    // Modal event listeners
    document.querySelector('.close').addEventListener('click', closeLoadModal);
    document.querySelector('.close-save').addEventListener('click', closeSaveModal);
    document.getElementById('confirmSave').addEventListener('click', saveQuote);
    document.getElementById('cancelSave').addEventListener('click', closeSaveModal);

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const saveModal = document.getElementById('saveQuoteModal');
        const loadModal = document.getElementById('savedQuotesModal');
        if (event.target === saveModal) {
            closeSaveModal();
        }
        if (event.target === loadModal) {
            closeLoadModal();
        }
    });
}

function calculateQuote() {
    // Get pricing values
    const sealCoatPrice = parseFloat(document.getElementById('sealCoatPrice').value) || 0;
    const crackFillPrice = parseFloat(document.getElementById('crackFillPrice').value) || 0;

    // Get service quantities
    const sealCoatArea = parseFloat(document.getElementById('sealCoatArea').value) || 0;
    const crackFillLength = parseFloat(document.getElementById('crackFillLength').value) || 0;

    // Calculate service totals
    const sealCoatTotal = sealCoatArea * sealCoatPrice;
    const crackFillTotal = crackFillLength * crackFillPrice;

    // Calculate subtotal
    const subtotal = sealCoatTotal + crackFillTotal;

    // Calculate tax
    const taxRate = parseFloat(document.getElementById('taxRate').value) || 0;
    const taxAmount = subtotal * (taxRate / 100);

    // Calculate grand total
    const grandTotal = subtotal + taxAmount;

    // Update display
    document.getElementById('sealCoatTotal').textContent = formatCurrency(sealCoatTotal);
    document.getElementById('crackFillTotal').textContent = formatCurrency(crackFillTotal);
    document.getElementById('subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('taxAmount').textContent = formatCurrency(taxAmount);
    document.getElementById('grandTotal').textContent = formatCurrency(grandTotal);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

function getCurrentQuoteData() {
    return {
        customerName: document.getElementById('customerName').value,
        customerEmail: document.getElementById('customerEmail').value,
        customerPhone: document.getElementById('customerPhone').value,
        customerAddress: document.getElementById('customerAddress').value,
        quoteDate: document.getElementById('quoteDate').value,
        sealCoatPrice: document.getElementById('sealCoatPrice').value,
        crackFillPrice: document.getElementById('crackFillPrice').value,
        sealCoatArea: document.getElementById('sealCoatArea').value,
        crackFillLength: document.getElementById('crackFillLength').value,
        taxRate: document.getElementById('taxRate').value,
        notes: document.getElementById('notes').value,
        sealCoatTotal: document.getElementById('sealCoatTotal').textContent,
        crackFillTotal: document.getElementById('crackFillTotal').textContent,
        subtotal: document.getElementById('subtotal').textContent,
        taxAmount: document.getElementById('taxAmount').textContent,
        grandTotal: document.getElementById('grandTotal').textContent
    };
}

function loadQuoteData(data) {
    document.getElementById('customerName').value = data.customerName || '';
    document.getElementById('customerEmail').value = data.customerEmail || '';
    document.getElementById('customerPhone').value = data.customerPhone || '';
    document.getElementById('customerAddress').value = data.customerAddress || '';
    document.getElementById('quoteDate').value = data.quoteDate || '';
    document.getElementById('sealCoatPrice').value = data.sealCoatPrice || '0.25';
    document.getElementById('crackFillPrice').value = data.crackFillPrice || '1.50';
    document.getElementById('sealCoatArea').value = data.sealCoatArea || '0';
    document.getElementById('crackFillLength').value = data.crackFillLength || '0';
    document.getElementById('taxRate').value = data.taxRate || '0';
    document.getElementById('notes').value = data.notes || '';

    // Recalculate
    calculateQuote();
}

// Save Quote Functions
function openSaveModal() {
    const customerName = document.getElementById('customerName').value.trim();
    if (!customerName) {
        alert('Please enter a customer name before saving the quote.');
        document.getElementById('customerName').focus();
        return;
    }

    // Pre-fill with customer name
    document.getElementById('quoteName').value = `Quote for ${customerName}`;
    document.getElementById('saveQuoteModal').style.display = 'block';
    document.getElementById('quoteName').focus();
    document.getElementById('quoteName').select();
}

function closeSaveModal() {
    document.getElementById('saveQuoteModal').style.display = 'none';
    document.getElementById('quoteName').value = '';
}

function saveQuote() {
    const quoteName = document.getElementById('quoteName').value.trim();
    if (!quoteName) {
        alert('Please enter a name for the quote.');
        return;
    }

    const quoteData = getCurrentQuoteData();
    const savedQuotes = JSON.parse(localStorage.getItem('pavingQuotes') || '[]');

    const quote = {
        id: Date.now(),
        name: quoteName,
        data: quoteData,
        savedDate: new Date().toISOString()
    };

    savedQuotes.push(quote);
    localStorage.setItem('pavingQuotes', JSON.stringify(savedQuotes));

    alert('Quote saved successfully!');
    closeSaveModal();
}

// Load Quote Functions
function openLoadModal() {
    const savedQuotes = JSON.parse(localStorage.getItem('pavingQuotes') || '[]');
    const listContainer = document.getElementById('savedQuotesList');

    if (savedQuotes.length === 0) {
        listContainer.innerHTML = '<div class="no-quotes">No saved quotes found.</div>';
    } else {
        listContainer.innerHTML = savedQuotes.map(quote => `
            <div class="saved-quote-item">
                <div class="saved-quote-header">
                    <span class="saved-quote-name">${escapeHtml(quote.name)}</span>
                    <div class="saved-quote-actions">
                        <button class="btn btn-success btn-small" onclick="loadSavedQuote(${quote.id})">Load</button>
                        <button class="btn btn-danger btn-small" onclick="deleteSavedQuote(${quote.id})">Delete</button>
                    </div>
                </div>
                <div class="saved-quote-info">Customer: ${escapeHtml(quote.data.customerName)}</div>
                <div class="saved-quote-info">Total: ${quote.data.grandTotal}</div>
                <div class="saved-quote-info">Saved: ${new Date(quote.savedDate).toLocaleString()}</div>
            </div>
        `).join('');
    }

    document.getElementById('savedQuotesModal').style.display = 'block';
}

function closeLoadModal() {
    document.getElementById('savedQuotesModal').style.display = 'none';
}

function loadSavedQuote(id) {
    const savedQuotes = JSON.parse(localStorage.getItem('pavingQuotes') || '[]');
    const quote = savedQuotes.find(q => q.id === id);

    if (quote) {
        loadQuoteData(quote.data);
        closeLoadModal();
    }
}

function deleteSavedQuote(id) {
    if (confirm('Are you sure you want to delete this saved quote?')) {
        let savedQuotes = JSON.parse(localStorage.getItem('pavingQuotes') || '[]');
        savedQuotes = savedQuotes.filter(q => q.id !== id);
        localStorage.setItem('pavingQuotes', JSON.stringify(savedQuotes));
        openLoadModal(); // Refresh the list
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// PDF Export Function
function exportToPDF() {
    const customerName = document.getElementById('customerName').value.trim();
    if (!customerName) {
        alert('Please enter a customer name before exporting to PDF.');
        document.getElementById('customerName').focus();
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Get quote data
    const data = getCurrentQuoteData();

    // Header
    doc.setFontSize(20);
    doc.setTextColor(44, 62, 80);
    doc.text('PAVING QUOTE', 105, 20, { align: 'center' });

    // Date
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Date: ${data.quoteDate}`, 20, 35);

    // Customer Information
    doc.setFontSize(14);
    doc.setTextColor(44, 62, 80);
    doc.text('Customer Information', 20, 50);

    doc.setFontSize(11);
    doc.setTextColor(60, 60, 60);
    let yPos = 60;
    doc.text(`Name: ${data.customerName}`, 20, yPos);
    if (data.customerEmail) {
        yPos += 7;
        doc.text(`Email: ${data.customerEmail}`, 20, yPos);
    }
    if (data.customerPhone) {
        yPos += 7;
        doc.text(`Phone: ${data.customerPhone}`, 20, yPos);
    }
    if (data.customerAddress) {
        yPos += 7;
        doc.text(`Address: ${data.customerAddress}`, 20, yPos);
    }

    // Services
    yPos += 15;
    doc.setFontSize(14);
    doc.setTextColor(44, 62, 80);
    doc.text('Services', 20, yPos);

    // Seal Coating
    const sealCoatArea = parseFloat(data.sealCoatArea) || 0;
    if (sealCoatArea > 0) {
        yPos += 10;
        doc.setFontSize(11);
        doc.setTextColor(60, 60, 60);
        doc.text('Seal Coating', 20, yPos);
        doc.text(`${sealCoatArea} sq ft @ ${formatCurrency(parseFloat(data.sealCoatPrice))}`, 70, yPos);
        doc.text(data.sealCoatTotal, 170, yPos, { align: 'right' });
    }

    // Crack Filling
    const crackFillLength = parseFloat(data.crackFillLength) || 0;
    if (crackFillLength > 0) {
        yPos += 7;
        doc.text('Crack Filling', 20, yPos);
        doc.text(`${crackFillLength} linear ft @ ${formatCurrency(parseFloat(data.crackFillPrice))}`, 70, yPos);
        doc.text(data.crackFillTotal, 170, yPos, { align: 'right' });
    }

    // Totals
    yPos += 15;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, yPos, 190, yPos);

    yPos += 8;
    doc.text('Subtotal:', 120, yPos);
    doc.text(data.subtotal, 170, yPos, { align: 'right' });

    const taxRate = parseFloat(data.taxRate) || 0;
    if (taxRate > 0) {
        yPos += 7;
        doc.text(`Tax (${taxRate}%):`, 120, yPos);
        doc.text(data.taxAmount, 170, yPos, { align: 'right' });
    }

    yPos += 10;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Grand Total:', 120, yPos);
    doc.text(data.grandTotal, 170, yPos, { align: 'right' });

    // Notes
    if (data.notes) {
        yPos += 15;
        doc.setFontSize(12);
        doc.setFont(undefined, 'normal');
        doc.text('Notes:', 20, yPos);
        yPos += 7;
        doc.setFontSize(10);
        const splitNotes = doc.splitTextToSize(data.notes, 170);
        doc.text(splitNotes, 20, yPos);
    }

    // Save the PDF
    const fileName = `Quote_${data.customerName.replace(/[^a-z0-9]/gi, '_')}_${data.quoteDate}.pdf`;
    doc.save(fileName);
}

// Email Quote Function
function emailQuote() {
    const data = getCurrentQuoteData();

    if (!data.customerName) {
        alert('Please enter customer name before emailing quote.');
        return;
    }

    const subject = `Paving Quote for ${data.customerName}`;
    const body = `
Dear ${data.customerName},

Thank you for considering our paving services. Please find your quote details below:

QUOTE DETAILS
Date: ${data.quoteDate}
${data.customerAddress ? `Address: ${data.customerAddress}` : ''}

SERVICES:
${parseFloat(data.sealCoatArea) > 0 ? `- Seal Coating: ${data.sealCoatArea} sq ft @ ${formatCurrency(parseFloat(data.sealCoatPrice))} = ${data.sealCoatTotal}` : ''}
${parseFloat(data.crackFillLength) > 0 ? `- Crack Filling: ${data.crackFillLength} linear ft @ ${formatCurrency(parseFloat(data.crackFillPrice))} = ${data.crackFillTotal}` : ''}

TOTAL BREAKDOWN:
Subtotal: ${data.subtotal}
${parseFloat(data.taxRate) > 0 ? `Tax (${data.taxRate}%): ${data.taxAmount}` : ''}
Grand Total: ${data.grandTotal}

${data.notes ? `\nNotes: ${data.notes}` : ''}

Please contact us if you have any questions or would like to proceed with this quote.

Best regards,
Your Paving Company
    `.trim();

    const mailtoLink = `mailto:${data.customerEmail || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
}

// SMS Quote Function
function smsQuote() {
    const data = getCurrentQuoteData();

    if (!data.customerName) {
        alert('Please enter customer name before sending SMS quote.');
        return;
    }

    if (!data.customerPhone) {
        alert('Please enter customer phone number to send SMS.');
        document.getElementById('customerPhone').focus();
        return;
    }

    const message = `Hi ${data.customerName}! Your paving quote: ${data.grandTotal}. ${parseFloat(data.sealCoatArea) > 0 ? `Seal Coating: ${data.sealCoatArea} sq ft` : ''}${parseFloat(data.crackFillLength) > 0 ? ` Crack Filling: ${data.crackFillLength} linear ft` : ''}. Contact us to proceed!`;

    // Remove non-numeric characters from phone
    const cleanPhone = data.customerPhone.replace(/\D/g, '');

    const smsLink = `sms:${cleanPhone}?body=${encodeURIComponent(message)}`;
    window.location.href = smsLink;
}

function printQuote() {
    // Validate that we have at least customer name
    const customerName = document.getElementById('customerName').value.trim();

    if (!customerName) {
        alert('Please enter a customer name before printing the quote.');
        document.getElementById('customerName').focus();
        return;
    }

    // Check if any services are selected
    const sealCoatArea = parseFloat(document.getElementById('sealCoatArea').value) || 0;
    const crackFillLength = parseFloat(document.getElementById('crackFillLength').value) || 0;

    if (sealCoatArea === 0 && crackFillLength === 0) {
        alert('Please enter at least one service quantity before printing the quote.');
        return;
    }

    window.print();
}

function resetQuote() {
    if (confirm('Are you sure you want to reset the quote? All data will be cleared.')) {
        // Reset customer information
        document.getElementById('customerName').value = '';
        document.getElementById('customerEmail').value = '';
        document.getElementById('customerPhone').value = '';
        document.getElementById('customerAddress').value = '';

        // Reset date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('quoteDate').value = today;

        // Reset pricing to defaults
        document.getElementById('sealCoatPrice').value = '0.25';
        document.getElementById('crackFillPrice').value = '1.50';

        // Reset service quantities
        document.getElementById('sealCoatArea').value = '0';
        document.getElementById('crackFillLength').value = '0';

        // Reset tax rate
        document.getElementById('taxRate').value = '0';

        // Reset notes
        document.getElementById('notes').value = '';

        // Recalculate
        calculateQuote();

        // Focus on customer name
        document.getElementById('customerName').focus();
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + P for print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printQuote();
    }

    // Ctrl/Cmd + S for save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        openSaveModal();
    }

    // Ctrl/Cmd + O for open/load
    if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
        e.preventDefault();
        openLoadModal();
    }

    // Ctrl/Cmd + E for export PDF
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        exportToPDF();
    }

    // Escape to close modals
    if (e.key === 'Escape') {
        closeSaveModal();
        closeLoadModal();
    }
});
