from django.urls import path
from .views import OrderCreateView, OrderListView, OrderStatusUpdateView

urlpatterns = [
    path('create/', OrderCreateView.as_view(), name='order-create'),  # 创建订单
    path('list/', OrderListView.as_view(), name='order-list'),  # 查看订单列表
    path('<int:pk>/status/', OrderStatusUpdateView.as_view(), name='order-status-update'),  # 更新订单状态
]