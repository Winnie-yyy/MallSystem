from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Cart
from .serializers import CartSerializer
from products.models import Product

class CartAddView(APIView):
    def post(self, request):
        product_id = request.data['product_id']
        quantity = request.data['quantity']

        # 获取商品
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({"detail": "Product not found."}, status=status.HTTP_404_NOT_FOUND)

        # 如果购物车中已存在该商品，则更新数量，否则创建新记录
        cart_item, created = Cart.objects.get_or_create(user=request.user, product=product)

        if not created:
            cart_item.quantity += quantity  # 增加数量
            cart_item.save()

        return Response(CartSerializer(cart_item).data, status=status.HTTP_201_CREATED)

class CartListView(APIView):
    def get(self, request):
        cart_items = Cart.objects.filter(user=request.user)
        serializer = CartSerializer(cart_items, many=True)
        return Response(serializer.data)

class CartUpdateView(APIView):
    def put(self, request, pk):
        try:
            cart_item = Cart.objects.get(pk=pk, user=request.user)
        except Cart.DoesNotExist:
            return Response({"detail": "Cart item not found."}, status=status.HTTP_404_NOT_FOUND)

        # 更新数量
        quantity = request.data.get('quantity', cart_item.quantity)
        cart_item.quantity = quantity
        cart_item.save()

        return Response(CartSerializer(cart_item).data)

class CartDeleteView(APIView):
    def delete(self, request, pk):
        try:
            cart_item = Cart.objects.get(pk=pk, user=request.user)
        except Cart.DoesNotExist:
            return Response({"detail": "Cart item not found."}, status=status.HTTP_404_NOT_FOUND)

        cart_item.delete()
        return Response({"detail": "Item removed from cart."}, status=status.HTTP_204_NO_CONTENT)

class CartSelectView(APIView):
    def put(self, request, pk):
        try:
            cart_item = Cart.objects.get(pk=pk, user=request.user)
        except Cart.DoesNotExist:
            return Response({"detail": "Cart item not found."}, status=status.HTTP_404_NOT_FOUND)

        cart_item.selected = not cart_item.selected  # 切换选中状态
        cart_item.save()

        return Response(CartSerializer(cart_item).data)
