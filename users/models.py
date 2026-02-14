from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    phone = models.CharField(max_length=20, null=True, blank=True)  # 可选：手机号
    created_at = models.DateTimeField(auto_now_add=True)

class Address(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)  # 外键关联 User 模型
    receiver = models.CharField(max_length=100)  # 收货人姓名
    phone = models.CharField(max_length=20)  # 收货人电话
    province = models.CharField(max_length=50)  # 省
    city = models.CharField(max_length=50)  # 市
    district = models.CharField(max_length=50)  # 区
    detail = models.CharField(max_length=200)  # 详细地址
    is_default = models.BooleanField(default=False)  # 是否为默认地址
    created_at = models.DateTimeField(auto_now_add=True)  # 创建时间

    def __str__(self):
        return f"{self.receiver} - {self.phone}"