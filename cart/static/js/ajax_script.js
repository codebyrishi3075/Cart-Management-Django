$(document).ready(function () {
    console.log("DOM is ready!");

    // Get CSRF token from hidden input produced by {% csrf_token %}
    const csrfToken = $("input[name=csrfmiddlewaretoken]").val();

    // --- Helpers ---
    function postJson(url, payload, onSuccess, onError) {
        $.ajax({
            url: url,
            method: 'POST',
            contentType: 'application/json',
            dataType: 'json',
            data: JSON.stringify(payload),
            headers: { 'X-CSRFToken': csrfToken },
            success: function (response) {
                if (onSuccess) onSuccess(response);
            },
            error: function (xhr) {
                if (onError) onError(xhr);
            }
        });
    }

    function getJson(url, onSuccess, onError) {
        $.ajax({
            url: url,
            method: 'GET',
            dataType: 'json',
            success: function (response) {
                if (onSuccess) onSuccess(response);
            },
            error: function (xhr) {
                if (onError) onError(xhr);
            }
        });
    }

    function showMessage(message, isError = false) {
        const messageArea = $('#message-area');
        messageArea.text(message).css('color', isError ? 'red' : 'green');
        setTimeout(() => messageArea.text(''), 3000);
    }

    function renderItems(items) {
        const itemListDiv = $('#item-list');
        itemListDiv.empty();
        if (!items || items.length === 0) {
            itemListDiv.html('<p>No items found.</p>');
            return;
        }
        items.forEach(item => {
            const itemHtml = `
            <div class="item">
                <p><strong>Product ID:</strong> ${item.id}</p>
                <p><strong>Name:</strong> ${item.name}</p>
                <p><strong>Price:</strong> ${item.price}</p>
                <p><strong>MFD:</strong> ${item.mfd}</p>
                <p><strong>Brand:</strong> ${item.brand_name}</p>
            </div>`;
            itemListDiv.append(itemHtml);
        });
    }

    // --- Actions ---

    // Add item
    $('#product-form').on('submit', function (event) {
        event.preventDefault();
        const payload = {
            name: $('#name').val(),
            price: $('#price').val(),
            mfd: $('#mfd').val(),
            brand_name: $('#brand_name').val()
        };

        postJson('/api/add/', payload,
            function (response) {
                if (response.status === 'success') {
                    showMessage(response.message);
                    $('#product-form')[0].reset();
                    loadItems();
                } else {
                    showMessage(response.message || 'Add failed', true);
                }
            },
            function () {
                showMessage('An error occurred while adding the item.', true);
            }
        );
    });

    // Load/display items
    function loadItems() {
        getJson('/api/show/',
            function (response) {
                renderItems(response.cart);
            },
            function () {
                showMessage('Could not fetch cart items.', true);
            }
        );
    }

    $('#show-items').on('click', function (e) {
        e.preventDefault();
        loadItems();
    });

    // Search
    $('#search-btn').on('click', function (event) {
        event.preventDefault();
        const name = $('#search-name').val();
        if (!name) {
            showMessage('Please enter a name to search.', true);
            return;
        }
        getJson(`/api/search/?name=${encodeURIComponent(name)}`,
            function (response) {
                showMessage(`Found ${response.items.length} item(s).`);
                renderItems(response.items);
            },
            function () {
                showMessage('An error occurred during search.', true);
            }
        );
    });

    // Remove
    $('#remove-btn').on('click', function (event) {
        event.preventDefault();
        const idVal = $('#remove-id').val();
        if (!idVal) {
            showMessage('Please enter an ID to remove.', true);
            return;
        }
        const id = Number(idVal);
        if (Number.isNaN(id)) {
            showMessage('ID must be a number.', true);
            return;
        }

        postJson('/api/remove/', { id: id },
            function (response) {
                if (response.status === 'success') {
                    showMessage(response.message);
                    loadItems();
                } else {
                    showMessage(response.message || 'Remove failed', true);
                }
            },
            function () {
                showMessage('An error occurred while removing the item.', true);
            }
        );
    });

    // Clear cart
    $('#clear-cart').on('click', function (event) {
        event.preventDefault();
        if (!confirm('Are you sure you want to clear the entire cart?')) return;
        postJson('/api/clear/', {},
            function (response) {
                showMessage(response.message);
                loadItems();
            },
            function () {
                showMessage('An error occurred while clearing the cart.', true);
            }
        );
    });

    // Initial load
    loadItems();
});
