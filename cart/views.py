from django.shortcuts import render
from django.http import JsonResponse
import json

def cart_view(request):
    return render(request, 'index.html')

def add_item(request):
    if request.method != 'POST':
        return JsonResponse({'status': 'error', 'message': 'Invalid request method.'}, status=405)
    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({'status': 'error', 'message': 'Invalid JSON body.'}, status=400)

    cart = request.session.get('cart', [])
    next_id = request.session.get('next_id', 1)

    new_item = {
        'id': next_id,
        'name': data.get('name'),
        'price': data.get('price'),
        'mfd': data.get('mfd'),
        'brand_name': data.get('brand_name')
    }

    cart.append(new_item)
    request.session['cart'] = cart
    request.session['next_id'] = next_id + 1

    return JsonResponse({'status': 'success', 'message': 'Item added successfully!', 'item': new_item})

def show_items(request):
    cart = request.session.get('cart', [])
    return JsonResponse({'cart': cart})

def search_item(request):
    name = request.GET.get('name', '').lower()
    cart = request.session.get('cart', [])
    found_items = [item for item in cart if name in (item.get('name') or '').lower()]
    return JsonResponse({'items': found_items})

def remove_item(request):
    if request.method != 'POST':
        return JsonResponse({'status': 'error', 'message': 'Invalid request method.'}, status=405)
    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({'status': 'error', 'message': 'Invalid JSON body.'}, status=400)
    try:
        item_id = int(data.get('id'))
    except (ValueError, TypeError):
        return JsonResponse({'status': 'error', 'message': 'Invalid ID provided.'}, status=400)

    cart = request.session.get('cart', [])
    original_length = len(cart)
    cart = [item for item in cart if item.get('id') != item_id]

    if len(cart) < original_length:
        message = f'Item with ID {item_id} removed.'
    else:
        message = f'Item with ID {item_id} not found.'

    request.session['cart'] = cart
    return JsonResponse({'status': 'success', 'message': message})

def clear_cart(request):
    if request.method != 'POST':
        return JsonResponse({'status': 'error', 'message': 'Invalid request method.'}, status=405)
    request.session.pop('cart', None)
    request.session.pop('next_id', None)
    request.session.modified = True
    return JsonResponse({'status': 'success', 'message': 'Cart cleared. Goodbye!'})
