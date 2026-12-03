
const API = '/api/v1/hall-bookings';

let records = [];
let originalBooking = null;

const $ = id => document.getElementById(id);
const modal = new bootstrap.Modal($('bookingModal'));

const today = new Date();
today.setHours(0, 0, 0, 0);

const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

function dateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

$('eventDate').min = dateString(tomorrow);

// DISPLAY MESSAGE AT THE TOP
function toast(message, type = 'success') {
    const toastElement = $('appToast');
    $('toastText').textContent = message;

    toastElement.style.background =
        type === 'success' ? '#287a59' : '#b83240';

    bootstrap.Toast.getOrCreateInstance(toastElement, {
        delay: 3500
    }).show();
}

// API REQUEST
async function request(url, options = {}) {
    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json'
        },
        ...options
    });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || `Request failed: ${response.status}`);
    }

    return data;
}

// FORMAT MONEY
function money(value) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 2
    }).format(Number(value) || 0);
}

// PREVENT HTML INJECTION
function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[character]));
}

// FORMAT DATE
function dateFmt(value) {
    if (!value) return '';

    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

// NAME FORMATTING
function formatName(input) {
    let value = input.value
        .replace(/[^a-zA-Z ]/g, '')
        .replace(/\s+/g, ' ')
        .trimStart()
        .toLowerCase();

    if (value.length > 0) {
        value = value.charAt(0).toUpperCase() + value.slice(1);
    }

    input.value = value;
}

$('customerName').addEventListener('input', function () {
    formatName(this);
});

$('hallName').addEventListener('input', function () {
    formatName(this);
});

// UPDATE DASHBOARD CARDS
function updateStats(rows) {
    $('totalCount').textContent = rows.length;

    $('confirmedCount').textContent =
        rows.filter(b => b.bookingStatus === 'CONFIRMED').length;

    $('pendingCount').textContent =
        rows.filter(b => b.bookingStatus === 'PENDING').length;

    const revenue = rows
        .filter(b => b.bookingStatus !== 'CANCELLED')
        .reduce((sum, b) => sum + Number(b.rentAmount || 0), 0);

    $('revenueCount').textContent = money(revenue);
}

// DISPLAY BOOKING RECORDS
function render() {
    const search = $('searchInput').value.trim().toLowerCase();
    const status = $('quickStatus').value;

    const filtered = records.filter(booking => {
        const customer = String(booking.customerName || '').toLowerCase();
        const hall = String(booking.hallName || '').toLowerCase();

        return (!search ||
            customer.includes(search) ||
            hall.includes(search)) &&
            (!status || booking.bookingStatus === status);
    });

    $('tableInfo').textContent =
        `Showing ${filtered.length} of ${records.length} booking(s)`;

    if (filtered.length === 0) {
        $('bookingRows').innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-5">
                    No bookings found.
                </td>
            </tr>`;
        return;
    }

    $('bookingRows').innerHTML = filtered.map((booking, index) => {
        const bookingStatus = String(booking.bookingStatus || '').toUpperCase();

        const statusClass = {
            CONFIRMED: 'status-CONFIRMED',
            PENDING: 'status-PENDING',
            CANCELLED: 'status-CANCELLED'
        }[bookingStatus] || 'status-UNKNOWN';

        return `
            <tr>
                <td>
                    <span class="id-pill">${index + 1}</span>
                </td>

                <td>
                    <div class="customer">${esc(booking.customerName)}</div>
                    <div class="hall">${esc(booking.hallName)}</div>
                </td>

                <td>${dateFmt(booking.eventDate)}</td>

                <td>${Number(booking.hallCapacity || 0)} Guests</td>

                <td>
                    <strong class="rent-amount">${money(booking.rentAmount)}</strong>
                </td>

                <td>
                    <span class="status ${statusClass}">
                        ${esc(bookingStatus)}
                    </span>
                </td>

                <td class="text-end">
                    <button type="button"
                        class="action-btn action-btn-edit"
                        title="Edit"
                        onclick="editBooking(${Number(booking.bookingID)})">
                        Edit
                    </button>

                    <button type="button"
                        class="action-btn action-btn-delete"
                        title="Delete"
                        onclick="deleteBooking(${Number(booking.bookingID)}, ${index + 1})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// LOAD BOOKINGS
async function load() {
    try {
        const result = await request(API);

        records = Array.isArray(result) ? result : [];

        updateStats(records);
        render();

        $('reportMessage').classList.add('d-none');

    } catch (error) {
        $('bookingRows').innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger py-4">
                    ${esc(error.message)}
                </td>
            </tr>`;

        toast(error.message, 'error');
    }
}

// CLEAR BOOKING FORM
function clearForm() {
    $('bookingForm').reset();

    $('bookingID').value = '';
    $('bookingStatus').value = 'PENDING';

    $('modalTitle').textContent = 'Create Booking';
    $('saveBtn').textContent = 'Save Booking';

    $('eventDate').min = dateString(tomorrow);

    originalBooking = null;
}

// NEW BOOKING
$('newBooking').addEventListener('click', () => {
    clearForm();
    modal.show();
});

// SAVE OR UPDATE BOOKING
$('bookingForm').addEventListener('submit', async event => {
    event.preventDefault();

    const id = $('bookingID').value;

    const payload = {
        customerName: $('customerName').value.trim(),
        hallName: $('hallName').value.trim(),
        eventDate: $('eventDate').value,
        hallCapacity: Number($('hallCapacity').value),
        rentAmount: Number($('rentAmount').value),
        bookingStatus: $('bookingStatus').value
    };

    const namePattern = /^[A-Z][a-z]*(?: [a-z]+)*$/;

    if (!namePattern.test(payload.customerName) ||
        !namePattern.test(payload.hallName)) {
        toast('Please enter valid customer and hall names.', 'error');
        return;
    }

    if (!payload.eventDate) {
        toast('Please select the event date.', 'error');
        return;
    }

    if (payload.eventDate <= dateString(today)) {
        toast('Please select a future event date.', 'error');
        return;
    }

    if (payload.hallCapacity <= 50) {
        toast('Hall capacity must be greater than 50.', 'error');
        return;
    }

    if (payload.rentAmount <= 0) {
        toast('Rent amount must be greater than zero.', 'error');
        return;
    }

    if (id && originalBooking) {
        const unchanged =
            payload.customerName === originalBooking.customerName &&
            payload.hallName === originalBooking.hallName &&
            payload.eventDate === originalBooking.eventDate &&
            payload.hallCapacity === Number(originalBooking.hallCapacity) &&
            payload.rentAmount === Number(originalBooking.rentAmount) &&
            payload.bookingStatus === originalBooking.bookingStatus;

        if (unchanged) {
            toast('No changes detected.', 'error');
            return;
        }
    }

    try {
        await request(id ? `${API}/${id}` : API, {
            method: id ? 'PUT' : 'POST',
            body: JSON.stringify(payload)
        });

        modal.hide();

        toast(
            id
                ? 'Booking updated successfully.'
                : 'Booking created successfully.'
        );

        await load();

    } catch (error) {
        toast(error.message, 'error');
    }
});

// EDIT BOOKING
window.editBooking = id => {
    const booking = records.find(
        item => Number(item.bookingID) === Number(id)
    );

    if (!booking) {
        toast('Booking not found.', 'error');
        return;
    }

    clearForm();

    originalBooking = { ...booking };

    $('bookingID').value = booking.bookingID;
    $('customerName').value = booking.customerName;
    $('hallName').value = booking.hallName;
    $('eventDate').value = booking.eventDate;
    $('eventDate').min = '';
    $('hallCapacity').value = booking.hallCapacity;
    $('rentAmount').value = booking.rentAmount;
    $('bookingStatus').value = booking.bookingStatus;

    $('modalTitle').textContent =
        `Edit Booking #${booking.bookingID}`;

    $('saveBtn').textContent = 'Update Booking';

    modal.show();
};

// DELETE BOOKING
window.deleteBooking = async (bookingID, serialNumber) => {
    if (!confirm(`Delete booking #${serialNumber}?`)) {
        return;
    }

    try {
        await request(`${API}/${bookingID}`, {
            method: 'DELETE'
        });

        toast('Booking deleted successfully.');

        await load();

    } catch (error) {
        toast(error.message, 'error');
    }
};

// SEARCH AND FILTER
$('searchInput').addEventListener('input', render);

$('quickStatus').addEventListener('change', render);

$('refreshBtn').addEventListener('click', load);

$('clearFilters').addEventListener('click', () => {
    $('searchInput').value = '';
    $('quickStatus').value = '';

    load();
});

// REPORT FUNCTION
async function report(path, label) {
    try {
        const result = await request(`${API}/reports/${path}`);

        records = Array.isArray(result) ? result : [];

        updateStats(records);
        render();

        $('reportMessage').classList.remove('d-none');

        $('reportMessage').textContent =
            `${label}: ${records.length} record(s) found. Click Refresh to view all bookings.`;

        toast('Report generated successfully.');

    } catch (error) {
        toast(error.message, 'error');

        $('reportMessage').classList.remove('d-none');
        $('reportMessage').textContent = error.message;
    }
}

// DATE RANGE REPORT
$('dateReport').addEventListener('click', () => {
    const start = $('reportStart').value;
    const end = $('reportEnd').value;

    if (!start || !end) {
        toast('Select both start and end dates.', 'error');
        return;
    }

    if (start > end) {
        toast('Start date cannot be after end date.', 'error');
        return;
    }

    report(
        `dates?${new URLSearchParams({ start, end })}`,
        'Date Range Report'
    );
});

// CAPACITY REPORT
$('capacityReport').addEventListener('click', () => {
    const min = $('minCapacity').value;

    if (!min || Number(min) < 51) {
        toast('Enter a capacity greater than 50.', 'error');
        return;
    }

    report(
        `capacity?${new URLSearchParams({ minCapacity: min })}`,
        'Hall Capacity Report'
    );
});

// STATUS REPORT
$('statusReport').addEventListener('click', () => {
    const status = $('reportStatus').value;

    report(
        `status?${new URLSearchParams({ status })}`,
        'Status Report'
    );
});

// LOAD WHEN PAGE OPENS
load();
