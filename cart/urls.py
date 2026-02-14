from django.urls import path
from .views import CartAddView, CartListView, CartUpdateView, CartDeleteView, CartSelectView

urlpatterns = [
    path('add/', CartAddView.as_view(), name='cart-add'),  # 添加商品到购物车
    path('list/', CartListView.as_view(), name='cart-list'),  # 查看购物车内容
    path('update/<int:pk>/', CartUpdateView.as_view(), name='cart-update'),  # 修改商品数量
    path('delete/<int:pk>/', CartDeleteView.as_view(), name='cart-delete'),  # 删除购物车商品
    path('select/<int:pk>/', CartSelectView.as_view(), name='cart-select'),  # 多选结算
]