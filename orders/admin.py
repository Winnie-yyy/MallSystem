from django.contrib import admin
from .models import Order, OrderItem

# 订单项管理界面
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ['order', 'product', 'quantity', 'price']
    search_fields = ['product__name', 'order__id']

# 订单管理界面
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'status', 'total_amount', 'created_at', 'updated_at']
    search_fields = ['user__username', 'id']
    list_filter = ['status', 'created_at']
    ordering = ['-created_at']  # 按照创建时间倒序排序

# 注册模型到 Django Admin
admin.site.register(Order, OrderAdmin)
admin.site.register(OrderItem, OrderItemAdmin)