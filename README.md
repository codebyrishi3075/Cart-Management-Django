# Django Cart Management

This is a simple Django-based web application for managing a shopping cart. It allows users to view products, add them to the cart, and update cart quantities.

## Features

*   **Product Display:** View a list of available products.
*   **Add to Cart:** Add products to the shopping cart.
*   **Dynamic Updates:** Uses AJAX to update the cart without page reloads.
*   **Simple Interface:** A clean and straightforward user interface.

## Technologies Used

*   **Backend:** Python, Django
*   **Frontend:** HTML, CSS, JavaScript, jQuery (for AJAX)
*   **Database:** SQLite3

## Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repository-name.git
    cd your-repository-name
    ```

2.  **Create and activate a virtual environment:**
    ```bash
    python -m venv venv
    # On Windows
    venv\Scripts\activate
    # On macOS/Linux
    source venv/bin/activate
    ```

3.  **Install the dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
    *(Note: A `requirements.txt` file will need to be created using `pip freeze > requirements.txt`)*

4.  **Apply migrations:**
    ```bash
    python manage.py migrate
    ```

5.  **Create a superuser (for admin access):**
    ```bash
    python manage.py createsuperuser
    ```

6.  **Run the development server:**
    ```bash
    python manage.py runserver
    ```
    The application will be available at `http://127.0.0.1:8000/`.

## Usage

*   Navigate to the home page to see the list of products.
*   Click the "Add to Cart" button to add items to your cart.
*   The cart total will update automatically.

## Folder Structure

```
cartManagement/
├── db.sqlite3
├── manage.py
├── cart/
│   ├── migrations/
│   ├── static/
│   │   ├── css/
│   │   └── js/
│   ├── templates/
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── tests.py
│   ├── urls.py
│   └── views.py
└── cartManagement/
    ├── __init__.py
    ├── asgi.py
    ├── settings.py
    ├── urls.py
    └── wsgi.py
```
