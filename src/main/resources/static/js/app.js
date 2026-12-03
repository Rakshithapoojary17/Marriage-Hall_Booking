const API = '/api/v1/hall-bookings';

let records = [];
let originalBooking = null;

const $ = id => document.getElementById(id);
const modal = new bootstrap.Modal($('bookingModal'));

const today = new Date();
today.setHours(0, 0, 0, 0);

const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

const todayString = date => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

$('eventDate').min = todayString(tomorrow);


// =====================================
// NAME FORMATTING
// =====================================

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


// =====================================
// MONEY FORMAT
// =====================================

function money(value) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 2
    }).format(Number(value) || 0);
}


// =====================================
// API REQUEST
// =====================================

async function request(url, options = {}) {
    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        ...options
    });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json().catch(() => ({
        message: 'Unexpected server response'
    }));

    if (!response.ok) {
        throw new Error(
            data.message || `Request failed (${response.status})`
        );
    }

    return data;
}


// =====================================
// TOAST MESSAGE
// =====================================

function toast(message) {
    const toastElement = $('appToast');
    const toastText = $('toastText');

    toastText.textContent = message;

    const isSuccess = /successfully/i.test(message);

    // Clear previous styling.
    toastElement.style.backgroundColor = '';
    toastElement.style.color = '';
    toastElement.style.border = 'none';
    toastElement.style.borderRadius = '12px';
    toastElement.style.minWidth = '320px';
    toastElement.style.maxWidth = '420px';
    toastElement.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.18)';

    // Green for success, red for errors and validation messages.
    toastElement.style.backgroundColor = isSuccess ? '#167a55' : '#b83240';

    // Make the message readable without making it too large.
    toastText.style.color = '#ffffff';
    toastText.style.fontSize = '16px';
    toastText.style.fontWeight = '600';
    toastText.style.lineHeight = '1.5';
    toastText.style.padding = '16px 20px';

    const closeButton = toastElement.querySelector('.btn-close');

    if (closeButton) {
        closeButton.style.filter = 'brightness(0) invert(1)';
        closeButton.style.opacity = '0.9';
    }

    bootstrap.Toast.getOrCreateInstance(
        toastElement,
        { delay: 3500 }
    ).show();
}


// =====================================
// ESCAPE HTML
// =====================================

function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[character]));
}


// =====================================
// FORMAT DATE
// =====================================

function dateFmt(value) {
    if (!value) return '';

    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}


// =====================================
// UPDATE DASHBOARD STATS
// =====================================

function updateStats(rows) {
    $('totalCount').textContent = rows.length;

    $('confirmedCount').textContent = rows.filter(
        booking => booking.bookingStatus === 'CONFIRMED'
    ).length;

    $('pendingCount').textContent = rows.filter(
        booking => booking.bookingStatus === 'PENDING'
    ).length;

    const revenue = rows
        .filter(booking => booking.bookingStatus !== 'CANCELLED')
        .reduce((sum, booking) => {
            return sum + Number(booking.rentAmount || 0);
        }, 0);

    $('revenueCount').textContent = money(revenue);
}


// =====================================
// DISPLAY BOOKINGS
// =====================================

function render() {
    const search = $('searchInput').value.trim().toLowerCase();
    const status = $('quickStatus').value;

    const filtered = records.filter(booking => {
        const customerName = String(
            booking.customerName || ''
        ).toLowerCase();

        const hallName = String(
            booking.hallName || ''
        ).toLowerCase();

        const matchesSearch =
            !search ||
            customerName.includes(search) ||
            hallName.includes(search);

        const matchesStatus =
            !status ||
            booking.bookingStatus === status;

        return matchesSearch && matchesStatus;
    });

    $('tableInfo').textContent =
        `Showing ${filtered.length} of ${records.length} booking(s)`;

    if (filtered.length === 0) {
        $('bookingRows').innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-5 empty">
                    No bookings found. Add a booking or change your filters.
                </td>
            </tr>
        `;
        return;
    }

    // Display serial numbers as 1, 2, 3...
    // Database booking IDs are used only for edit and delete.

    $('bookingRows').innerHTML = filtered.map((booking, index) => {
        const serialNumber = index + 1;

        return `
            <tr>
                <td>
                    <span class="id-pill">${serialNumber}</span>
                </td>

                <td>
                    <div class="customer">
                        ${esc(booking.customerName)}
                    </div>
                    <div class="hall">
                        ${esc(booking.hallName)}
                    </div>
                </td>

                <td>${dateFmt(booking.eventDate)}</td>

                <td>
                    ${Number(booking.hallCapacity || 0)
                        .toLocaleString('en-IN')}
                    <span class="hall">guests</span>
                </td>

                <td class="fw-semibold">
                    ${money(booking.rentAmount)}
                </td>

                <td>
                    <span class="status status-${esc(booking.bookingStatus)}">
                        ${esc(booking.bookingStatus)}
                    </span>
                </td>

				<td class="text-end">
				    <button
				        type="button"
				        class="action-btn"
				        title="Edit"
				        onclick="editBooking(${Number(booking.bookingID)})">
				        Edit
				    </button>

				    <button
				        type="button"
				        class="action-btn"
				        title="Delete"
				        onclick="deleteBooking(${Number(booking.bookingID)}, ${index + 1})">
				        Delete
				    </button>
				 
                </td>
            </tr>
        `;
    }).join('');
}


// =====================================
// LOAD BOOKINGS
// =====================================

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
                <td colspan="7" class="text-center py-5 text-danger">
                    ${esc(error.message)}.
                    Check that Spring Boot and MySQL are running.
                </td>
            </tr>
        `;

        toast(error.message);
    }
}


// =====================================
// CLEAR FORM
// =====================================

function clearForm() {
    $('bookingForm').reset();
    $('bookingID').value = '';

    $('bookingStatus').value = 'PENDING';
    $('modalTitle').textContent = 'Create booking';
    $('saveBtn').textContent = 'Save booking';

    $('eventDate').min = todayString(tomorrow);

    originalBooking = null;
}


// =====================================
// NEW BOOKING
// =====================================

$('newBooking').addEventListener('click', () => {
    clearForm();
    modal.show();
});


// =====================================
// SAVE OR UPDATE BOOKING
// =====================================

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

    // Only the first letter of the full name must be uppercase.
    // Example: Krishna mata, Rishika poojary, Kushi.
    const namePattern = /^[A-Z][a-z]*(?: [a-z]+)*$/;

    if (
        !namePattern.test(payload.customerName) ||
        !namePattern.test(payload.hallName)
    ) {
        toast(
            'Names must start with one capital letter. Use lowercase letters for the rest of the name.'
        );
        return;
    }

    if (!payload.eventDate) {
        toast('Please select the event date.');
        return;
    }

    if (payload.hallCapacity <= 50) {
        toast('Hall capacity must be greater than 50.');
        return;
    }

    if (payload.rentAmount <= 0) {
        toast('Rent amount must be greater than zero.');
        return;
    }

    if (payload.eventDate <= todayString(today)) {
        toast('Please select a future event date.');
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
            toast(
                'No changes detected. Please update at least one field.'
            );
            return;
        }
    }

    try {
        await request(
            id ? `${API}/${id}` : API,
            {
                method: id ? 'PUT' : 'POST',
                body: JSON.stringify(payload)
            }
        );

        modal.hide();

        toast(
            id
                ? 'Booking updated successfully.'
                : 'Booking created successfully.'
        );

        await load();
    } catch (error) {
        toast(error.message);
    }
});


// =====================================
// EDIT BOOKING
// =====================================

window.editBooking = id => {
    const booking = records.find(
        item => Number(item.bookingID) === Number(id)
    );

    if (!booking) {
        toast('Booking not found.');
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
        `Edit booking #${booking.bookingID}`;

    $('saveBtn').textContent = 'Update booking';

    modal.show();
};


// =====================================
// DELETE BOOKING
// =====================================

window.deleteBooking = async (bookingID, serialNumber) => {
    const confirmed = confirm(
        `Delete record #${serialNumber}? This cannot be undone.`
    );

    if (!confirmed) return;

    try {
        await request(`${API}/${bookingID}`, {
            method: 'DELETE'
        });

        toast(`Record #${serialNumber} deleted successfully.`);
        await load();
    } catch (error) {
        toast(error.message);
    }
};

// =====================================
// SEARCH AND FILTER
// =====================================

$('searchInput').addEventListener('input', render);
$('quickStatus').addEventListener('change', render);


// =====================================
// REFRESH
// =====================================

$('refreshBtn').addEventListener('click', load);


// =====================================
// CLEAR FILTERS
// =====================================

$('clearFilters').addEventListener('click', () => {
    $('searchInput').value = '';
    $('quickStatus').value = '';

    load();
});


// =====================================
// REPORT FUNCTION
// =====================================

async function report(path, label) {
    try {
        const result = await request(`${API}/reports/${path}`);

        records = Array.isArray(result) ? result : [];

        updateStats(records);
        render();

        $('reportMessage').classList.remove('d-none');

        $('reportMessage').textContent =
            `${label}: ${records.length} record(s) returned. ` +
            'Click Refresh to return to all bookings.';

        toast('Report generated successfully.');
    } catch (error) {
        toast(error.message);

        $('reportMessage').classList.remove('d-none');
        $('reportMessage').textContent = error.message;
    }
}


// =====================================
// DATE REPORT
// =====================================

$('dateReport').addEventListener('click', () => {
    const start = $('reportStart').value;
    const end = $('reportEnd').value;

    if (!start || !end) {
        toast('Select both start and end dates.');
        return;
    }

    if (start > end) {
        toast('Start date cannot be after end date.');
        return;
    }

    const params = new URLSearchParams({ start, end });

    report(`dates?${params.toString()}`, 'Date range report');
});


// =====================================
// CAPACITY REPORT
// =====================================

$('capacityReport').addEventListener('click', () => {
    const min = $('minCapacity').value;

    if (!min || Number(min) < 51) {
        toast('Enter a capacity greater than 50.');
        return;
    }

    const params = new URLSearchParams({
        minCapacity: min
    });

    report(`capacity?${params.toString()}`, 'Capacity report');
});


// =====================================
// STATUS REPORT
// =====================================

$('statusReport').addEventListener('click', () => {
    const params = new URLSearchParams({
        status: $('reportStatus').value
    });

    report(`status?${params.toString()}`, 'Status report');
});


// =====================================
// START APPLICATION
// =====================================

load();