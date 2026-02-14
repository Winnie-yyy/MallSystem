from rest_framework import serializers
from .models import Cart
from products.serializers import ProductSerializer

class CartSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)  # 显示商品的详细信息

    class Meta:
        model = Cart
        fields = ['id', 'product', 'quantity', 'selected', 'created_at']