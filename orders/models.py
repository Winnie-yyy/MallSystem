from django.db import models
from django.conf import settings
from cart.models import Cart  # 引入购物车模型
from products.models import Product


from django.db import models
from django.conf import settings

class Order(models.Model):
    PENDING = 'PENDING'
    PAID = 'PAID'
    SHIPPED = 'SHIPPED'
    COMPLETED = 'COMPLETED'
    CANCELLED = 'CANCELLED'

    ORDER_STATUS_CHOICES = [
        (PENDING, 'Pending'),
        (PAID, 'Paid'),
        (SHIPPED, 'Shipped'),
        (COMPLETED, 'Completed'),
        (CANCELLED, 'Cancelled'),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)  # 用户
    status = models.CharField(
        max_length=20,
        choices=ORDER_STATUS_CHOICES,
        default=PENDING  # 默认状态为待支付
    )
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)  # 总金额
    created_at = models.DateTimeField(auto_now_add=True)  # 订单创建时间
    updated_at = models.DateTimeField(auto_now=True)  # 订单更新时间
    remark = models.TextField(null=True, blank=True)  # 备注信息（例如特殊要求）

    def __str__(self):
        return f"Order {self.id} - {self.status}"

class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)  # 关联订单
    product = models.ForeignKey(Product, on_delete=models.CASCADE)  # 关联商品
    quantity = models.PositiveIntegerField(default=1)  # 商品数量
    price = models.DecimalField(max_digits=10, decimal_places=2)  # 商品价格（记录下单时的价格）

    def __str__(self):
        return f"{self.product.name} x {self.quantity}"
