from django.urls import path
from .views import ProductListView, ProductDetailView, ProductReviewCreateView, ProductImageCreateView

urlpatterns = [
    path('products/', ProductListView.as_view(), name='product-list'),  # 获取商品列表
    path('products/<int:pk>/', ProductDetailView.as_view(), name='product-detail'),  # 获取商品详情
    path('reviews/create/', ProductReviewCreateView.as_view(), name='product-review-create'),  # 创建商品评价
    path('images/create/', ProductImageCreateView.as_view(), name='product-image-create'),  # 创建商品图片
]