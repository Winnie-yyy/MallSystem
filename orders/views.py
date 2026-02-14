from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from cart.models import Cart
from products.models import Product
from .models import Order, OrderItem
from .serializers import OrderSerializer


class OrderCreateView(APIView):
    def post(self, request):
        # 获取购物车商品
        cart_items = Cart.objects.filter(user=request.user)

        # 计算订单总金额和库存检查
        total_amount = 0
        for item in cart_items:
            # 检查商品库存
            product = item.product
            if product.stock < item.quantity:
                return Response({'detail': f'Insufficient stock for {product.name}.'}, status=status.HTTP_400_BAD_REQUEST)
            total_amount += product.price * item.quantity

        # 创建订单
        order = Order.objects.create(user=request.user, total_amount=total_amount, status=Order.PENDING)

        # 创建订单项并减少库存
        for item in cart_items:
            # 创建订单项
            OrderItem.objects.create(
                order=order,
                product=item.product,
                quantity=item.quantity,
                price=item.product.price
            )
            # 扣减库存
            product = item.product
            product.stock -= item.quantity
            product.save()

        # 删除购物车中的商品
        cart_items.delete()

        # 序列化并返回订单数据
        serializer = OrderSerializer(order)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class OrderListView(APIView):
    def get(self, request):
        orders = Order.objects.filter(user=request.user)
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)


class OrderStatusUpdateView(APIView):
    def put(self, request, pk):
        # 获取 status 参数
        status_value = request.data.get('status', None)

        # 确保 status 参数存在
        if not status_value:
            return Response({"detail": "Status parameter is required."}, status=status.HTTP_400_BAD_REQUEST)

        # 确保 status 是有效值
        valid_statuses = [choice[0] for choice in Order.ORDER_STATUS_CHOICES]
        if status_value not in valid_statuses:
            return Response({"detail": "Invalid status."}, status=status.HTTP_400_BAD_REQUEST)

        # 获取订单对象
        try:
            order = Order.objects.get(pk=pk, user=request.user)
        except Order.DoesNotExist:
            return Response({"detail": "Order not found."}, status=status.HTTP_404_NOT_FOUND)

        # 更新订单状态
        order.status = status_value
        order.save()

        # 返回更新后的订单信息
        return Response(OrderSerializer(order).data)