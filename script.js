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

    // Ctrl/Cmd + R for reset (with confirmation)
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        resetQuote();
    }
});
