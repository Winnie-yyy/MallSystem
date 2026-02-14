from django.contrib import admin
from .models import Cart

class CartAdmin(admin.ModelAdmin):
    list_display = ['user', 'product', 'quantity', 'created_at']
    search_fields = ['user__username', 'product__name']
    list_filter = ['created_at']

# 注册购物车模型到 Django Admin
admin.site.register(Cart, CartAdmin)