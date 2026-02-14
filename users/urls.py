from django.urls import path
from .views import RegisterView, LoginView, AddressListView, AddressCreateView, AddressUpdateView, AddressDeleteView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('addresses/', AddressListView.as_view(), name='address-list'),  # 获取地址列表
    path('addresses/create/', AddressCreateView.as_view(), name='address-create'),  # 添加地址
    path('addresses/<int:pk>/update/', AddressUpdateView.as_view(), name='address-update'),  # 更新地址
    path('addresses/<int:pk>/delete/', AddressDeleteView.as_view(), name='address-delete'),  # 删除地址
]