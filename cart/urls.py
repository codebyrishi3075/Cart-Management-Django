from django.urls import path
from . import views

urlpatterns = [
    path('', views.cart_view, name='cart_view'),
    path('api/add/', views.add_item, name='add_item'),
    path('api/show/', views.show_items, name='show_items'),
    path('api/search/', views.search_item, name='search_item'),
    path('api/remove/', views.remove_item, name='remove_item'),
    path('api/clear/', views.clear_cart, name='clear_cart'),
]
