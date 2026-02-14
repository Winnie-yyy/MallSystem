from django.db import models
from django.conf import settings
from products.models import Product

class Cart(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)  # 用户
    product = models.ForeignKey(Product, on_delete=models.CASCADE)  # 商品
    quantity = models.PositiveIntegerField(default=1)  # 商品数量
    selected = models.BooleanField(default=False)  # 是否选中
    created_at = models.DateTimeField(auto_now_add=True)  # 添加时间

    def __str__(self):
        return f"{self.user} - {self.product.name} - {self.quantity} pcs"
